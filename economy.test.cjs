const {test} = require('node:test');
const assert = require('node:assert/strict');
const {recipes, ingredientPrices, salePrices, ingredientPriceSources} = require('./data.js');
const county = require('./county-prices.js');
const {readFileSync}=require('node:fs');
const {gazetteItems} = require('./gazette.js');
const {buildPriceCatalog, buildEconomyCatalog, simulateTrade} = require('./price-catalog.js');
const {estimateCosts} = require('./app.js');
const catalog = buildPriceCatalog();
const item = name => catalog.find(row => row.name === name);
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`);

test('gazette entries match the supplied pages (Botânicos from LI, the rest from L) and absent entries are removed', () => {
  const sections = rows => rows.reduce((totals, row) => (totals[row.section] = (totals[row.section] || 0) + 1, totals), {});
  assert.equal(gazetteItems.length, 422);
  assert.equal(new Set(gazetteItems.map(row => row.name)).size, 422);
  assert.ok(gazetteItems.every(row => row.edition === (row.section === 'Botânicos' ? 'LI' : 'L')));
  // Sidebar card counts of the edition; Salões prints Cerveja twice (106 cards).
  assert.deepEqual(sections(gazetteItems), {'Fazendas':66,'Botânicos':30,'Ateliês':9,'Estábulos':9,'Hospital':7,'Tabacarias':9,'Tipografias':17,'Fábricas':26,'Armazém':29,'Armarias':47,'Nativos':55,'Salões':105,'Minérios':13});
  for (const name of ['Polpa de Manga','Pacote de Semente de Agarita','Essência de Fertilidade','Tomahawk','Flecha de Rastreio','Carne de Galinha']) assert.equal(gazetteItems.some(row => row.name === name), false, name);
  // LI adds eleven entries, all in Botânicos; L had changed one range: Combo Botânicos.
  assert.equal(gazetteItems.filter(row => row.isNew).length, 11);
  assert.ok(gazetteItems.filter(row => row.isNew).every(row => row.section === 'Botânicos' && row.sourceNote === 'Novo na edição LI.'));
  assert.equal(gazetteItems.filter(row => /Na edição XLIX: \$/.test(row.sourceNote || '')).length, 1);
  assert.equal(gazetteItems.filter(row => /Na edição XLIV/.test(row.sourceNote || '')).length, 0);
  assert.ok(gazetteItems.filter(row => row.section === 'Salões').every(row => row.min === 34 && row.max === 40));
  const gazette = name => gazetteItems.find(row => row.name === name);
  assert.deepEqual([gazette('Mel').min, gazette('Mel').max], [4, 5]);
  assert.deepEqual([gazette('Carne Bovina').min, gazette('Carne Bovina').max], [27, 38]);
  assert.deepEqual([gazette('Minhocário').min, gazette('Minhocário').max], [132, 155]);
  assert.ok(gazette('Semente Melhorada').aliases.includes('Semente Melhorada de Milho'));
  assert.deepEqual([gazette('Semente Melhorada').min, gazette('Semente Melhorada').max, gazette('Semente Melhorada').lotSize], [0.4, 0.6, 100]);
  // $1,00 is the price of a lot of 1,000, as confirmed by the user.
  assert.deepEqual([gazette('Semente Selecionada').min, gazette('Semente Selecionada').lotSize, gazette('Semente Selecionada').sourceMin], [0.1, 1000, 100]);
  assert.equal(gazette('Rainha Mansa').section, 'Botânicos');
  assert.deepEqual(gazette('Saca Vazia').aliases, ['Saca']);
  assert.ok(gazette('Cerveja').sourceNote.includes('página 18'));
  assert.deepEqual([gazette('Enxofre').min, gazette('Enxofre').lotSize], [0.44, 100]);
  assert.deepEqual([gazette('Diamante').min, gazette('Diamante').max], [275, 385]);
});

test('edition L changes only Combo Botânicos and keeps the XLIX ranges, additions and Tronco de Madeira in Fábricas', () => {
  const gazette = name => gazetteItems.find(row => row.name === name);
  // A sample per section, as printed in XLIX and repeated in L (cents per unit); L raises only Combo Botânicos.
  const changed = {'Carne Bovina':[27, 38], 'Cera de Abelha':[13, 17], 'Combo Botânicos':[16, 20], 'Perfume':[13, 18], 'Buquê de Rosas':[34, 46],
    'Óleo de Girassol':[11, 17], 'Figurino Sob Medida':[64, 82], 'Estimulante de Cruza':[5175, 6325], 'Kit Cirúrgico':[46, 59], 'Combo Tabacaria':[20, 26],
    'Manual de Cruza':[1094, 1640], 'Madeira Beneficiada':[15, 18], 'Caixa de Madeira':[12, 15], 'Combo Armaria':[70, 80], 'Lanterna':[840, 998],
    'Flecha (N)':[57, 86], 'Tocha':[230, 460], 'Absinto':[34, 40]};
  for (const [name, [min, max]] of Object.entries(changed)) assert.deepEqual([gazette(name).min, gazette(name).max, gazette(name).isNew], [min, max, false], name);
  // The note gives the XLIX range of what L changed.
  assert.equal(gazette('Combo Botânicos').sourceNote, 'Na edição XLIX: $0,11 a $0,15.');
  assert.ok(!gazette('Ouro bruto').sourceNote.includes('Na edição'));
  // Unchanged ranges carry no note.
  for (const name of ['Mel', 'Jornal', 'Pilão', 'Frasco Vazio', 'Ave · Águia', 'Fósforo']) assert.equal(gazette(name).sourceNote, undefined, name);
  const added = {'Capicola Mista':['Fazendas', 29, 31], 'Salame Bovino':['Fazendas', 48, 52], 'Bolsa de Roupas':['Ateliês', 1450, 1550],
    'Adrenalina':['Hospital', 20, 26], 'Fumo de Mascar':['Tabacarias', 180, 220], 'Pena de Ave Pequena':['Nativos', 10, 13], 'Veneno de Cobra':['Nativos', 13, 16]};
  // XLIX added these; L keeps them without the “Novo” flag.
  for (const [name, [section, min, max]] of Object.entries(added)) assert.deepEqual([gazette(name).section, gazette(name).min, gazette(name).max, gazette(name).isNew], [section, min, max, false], name);
  // Tronco de Madeira leaves Lenhador: one catalog entry, in Fábricas, by the lot of 100.
  const tronco = gazette('Tronco de Madeira');
  assert.deepEqual([tronco.section, tronco.lotSize, tronco.sourceMin, tronco.sourceMax, tronco.min, tronco.isNew], ['Fábricas', 100, 77, 90, 0.77, false]);
  assert.ok(tronco.sourceNote.startsWith('Lote de 100 un.: $0,77 a $0,90 na Gazeta.'));
  assert.equal(county.rows.some(row => row.name === 'Tronco de Madeira'), false);
  assert.deepEqual([gazette('Carne de Ave').min, gazette('Carne de Ave').max, gazette('Carne de Ave').aliases], [10, 13, ['Carne de Galinha']]);
  assert.equal(item('Carne de Galinha'), undefined);
  assert.deepEqual(gazette('Combo Tabacaria').aliases, ['Combo de Tabacaria']);
  assert.deepEqual(gazette('Óleo de Girassol').aliases, ['Oleo de Girassol']);
  assert.deepEqual([item('Lanterna').median, item('Vela').median], [919, 27.5]);
});

test('L confirms the XLIX origin tables: raised lots, Oleandro, three Coleta items and Banha by 10', () => {
  assert.equal(county.spreadsheetRows.length, 148);
  assert.equal(county.rows.length, 170);
  const row = name => county.rows.find(entry => entry.name === name);
  const origins = county.rows.reduce((totals, entry) => (totals[entry.origin] = (totals[entry.origin] || 0) + 1, totals), {});
  assert.deepEqual(origins, {'Fazenda Coleta':6, 'Fazenda Plantação':60, 'Fazenda Venda':60, 'Lenhador':4, 'Mineração':13, 'Coleta':27});
  const kept = new Set(['Cannabis', 'Coca', 'Papoula-do-ópio']);
  for (const entry of county.rows.filter(entry => entry.origin === 'Fazenda Plantação')) assert.deepEqual([entry.lotSize, entry.sourceMin, entry.sourceMax], kept.has(entry.name) ? [100, 23, 27] : [100, 47, 53], entry.name);
  for (const entry of county.rows.filter(entry => entry.origin === 'Fazenda Venda')) assert.deepEqual([entry.lotSize, entry.sourceMin, entry.sourceMax], kept.has(entry.name.replace(' (v)', '')) ? [100, 34, 39] : [100, 67, 79], entry.name);
  assert.deepEqual([row('Rosa (v)').min, row('Rosa (v)').max, row('Rosa (v)').note], [0.67, 0.79, 'Faixa confirmada na Gazeta Comercial L.']);
  assert.deepEqual([row('Ovo').lotSize, row('Ovo').sourceMin, row('Ovo').sourceMax], [50, 56, 90]);
  assert.deepEqual([row('Mocotó').lotSize, row('Mocotó').sourceMin, row('Mocotó').sourceMax], [20, 11, 23]);
  assert.deepEqual([row('Banha').lotSize, row('Banha').sourceMin, row('Banha').sourceMax, row('Banha').min], [10, 20, 30, 2]);
  assert.deepEqual([row('Tora Ruim').min, row('Tora Boa').max], [0.2, 0.55]);
  assert.deepEqual([row('Tomilho').origin, row('Tomilho').min, row('Tomilho').max], ['Coleta', 0.24, 0.28]);
  assert.deepEqual([row('Minhoca Viva').min, row('Minhoca Viva').sourceMax], [1.65, 220]);
  assert.deepEqual([row('Ouro').sourceMin, row('Ouro').sourceMax, row('Prata').sourceMax, row('Diamante').min], [22, 33, 22, 275]);
  for (const entry of county.rows.filter(entry => entry.name.startsWith('Semente de'))) assert.deepEqual([entry.sourceMin, entry.sourceMax], [25, 28], entry.name);
  assert.equal(county.rows.filter(entry => entry.name.startsWith('Semente de')).length, 14);
  // L repeats every origin table: each row keeps the edition its price came from, confirmed by L.
  for (const name of ['Seiva', 'Carvão Bruto', 'Salitre']) assert.equal(row(name).note, 'Faixa confirmada na Gazeta Comercial L.', name);
  assert.ok(county.rows.every(entry => entry.note === 'Faixa confirmada na Gazeta Comercial L.'));
  // XLIX added these rows; L keeps them without the “Novo” flag.
  assert.equal(county.rows.filter(entry => entry.isNew).length, 0);
  const xlixAdditions = ['Erva-amarga', 'Boleto', 'Ginseng Americano', 'Leite (fazenda)', 'Mel (fazenda)', 'Oleandro', 'Oleandro (v)'];
  assert.deepEqual(xlixAdditions.map(name => [name, row(name).origin, row(name).lotSize, row(name).sourceMin, row(name).sourceMax, row(name).source]), [
    ['Erva-amarga', 'Coleta', 100, 24, 28, 'Gazeta Comercial XLIX'], ['Boleto', 'Coleta', 100, 24, 28, 'Gazeta Comercial XLIX'], ['Ginseng Americano', 'Coleta', 100, 47, 53, 'Gazeta Comercial XLIX'],
    ['Leite (fazenda)', 'Fazenda Coleta', 10, 44, 66, 'Gazeta Comercial XLIX'], ['Mel (fazenda)', 'Fazenda Coleta', 10, 44, 55, 'Gazeta Comercial XLIX'],
    ['Oleandro', 'Fazenda Plantação', 100, 47, 53, 'Gazeta Comercial XLIX'], ['Oleandro (v)', 'Fazenda Venda', 100, 67, 79, 'Gazeta Comercial XLIX']]);
  for (const name of [...county.absentFromXLII, ...county.absentFromXLIV, ...county.absentFromXLIX]) assert.equal(county.rows.some(entry => entry.name === name), false, name);
  assert.ok(row('Café (grão)') && row('Café (grão) (v)'));
  assert.ok(county.rows.every(entry => entry.note));
  // Leite and Mel keep the Gazeta quote; the farm lots of 10 have their own names, like Rosa (coleta).
  assert.deepEqual([item('Leite').origin, item('Leite').min], ['Gazeta Comercial', 4]);
  assert.deepEqual([item('Mel (fazenda)').origin, item('Mel (fazenda)').min, item('Mel (fazenda)').originalName], ['Fazenda Coleta', 4.4, 'Mel']);
  assert.deepEqual([item('Carne de Peixe').origin, item('Carne de Peixe').min], ['Gazeta Comercial', 9]);
  for (const name of ['Ayuhasca', 'Peyote', 'Café', 'Café (v)']) assert.equal(item(name), undefined, name);
  assert.equal(ingredientPriceSources.Tomilho.origin, 'Coleta');
  assert.equal(ingredientPriceSources.Mel, undefined);
});

test('catalog covers every gazette entry, product and ingredient exactly once', () => {
  const expected = new Set([...gazetteItems.map(row => county.canonicalName(row.name)), ...county.rows.map(row => row.name), ...recipes.map(r => r.name), ...recipes.flatMap(r => Object.keys(r.ingredients))]);
  assert.equal(catalog.length, 579);
  assert.deepEqual(new Set(catalog.map(row => row.name)), expected);
  assert.equal(catalog.filter(row => row.status === 'suggested').length, 0);
  for (const row of catalog) assert.ok((row.suggested ?? row.median) > 0);
});

test('original calculator price ranges and precise midpoints stay intact', () => {
  for (const [name, [min, max]] of Object.entries(ingredientPrices)) {
    const quote=item(ingredientPriceSources[name]?.name || name);
    assert.equal(quote.status, 'listed');
    assert.equal(quote.min,min);assert.equal(quote.max,max);close(quote.median,(min+max)/2);
  }
  for (const recipe of recipes) assert.deepEqual([item(recipe.name).min, item(recipe.name).max], salePrices[recipe.id]);
});

test('Mel and Tomilho are quoted since Gazeta XLII, so no suggestion remains', () => {
  assert.deepEqual([item('Mel').status, item('Mel').min, item('Mel').max], ['listed', 4, 5]);
  assert.deepEqual([item('Tomilho').status, item('Tomilho').min, item('Tomilho').max], ['listed', 0.24, 0.28]);
  assert.deepEqual(estimateCosts({'Mel':10,'Tomilho':10}).missing,[]);
});

test('official update replaces twelve prior suggestions and preserves separate plant origins', () => {
  for(const name of ['Esterco','Húmus','Ginseng do Alasca','Girassol','Hortelã-brava','Milefólio','Orégano','Papoula-da-pradaria','Rosa','Sálvia-beija-flor','Tabaco','Tanaceto']) {
    assert.equal(item(name).status,'listed');
    // XLIX re-prices the farm plants, Esterco and Húmus.
    assert.equal(item(name).source,'Gazeta Comercial XLIX');
  }
  assert.equal(item('Rosa').min,0.47);
  assert.equal(item('Rosa (v)').min,0.67);
  assert.equal(item('Rosa (coleta)').min,0.16);
  assert.deepEqual(ingredientPrices.Rosa,[0.67,0.79]);
  assert.equal(ingredientPriceSources.Rosa.origin,'Fazenda Venda');
  assert.equal(ingredientPriceSources['Húmus'].origin,'Coleta');
  assert.equal(item('Rosa (coleta)').previousPrice,undefined);
});

test('all supplied unit and lot prices match the catalog and identical duplicates occur once', () => {
  let sourceRows=0;
  // The spreadsheets are the original county source; XLII changes are checked separately.
  const sheet=name=>county.spreadsheetRows.find(row=>row.name===name);
  for(const file of ['data/atualizacao-condado.tsv','data/atualizacao-coleta.tsv']) {
    const lines=readFileSync(file,'utf8').trim().split(/\r?\n/).slice(1);
    const currency=text=>Number(text.replace('$','').replace(',','.'))*100;
    for(const line of lines){
      sourceRows++;
      const [original,,origin,min,max,lotMin,lotMax,lot]=line.split('\t');
      const name=original==='Humus'?'Húmus':original==='Rosa'&&origin==='Coleta'?'Rosa (coleta)':original;
      const quote=sheet(name);
      assert.equal(quote.origin,origin);
      close(quote.min,currency(min));close(quote.max,currency(max));
      close(quote.sourceMin,currency(lotMin));close(quote.sourceMax,currency(lotMax));
      assert.equal(quote.lotSize,Number(lot));
      close(quote.min*quote.lotSize,quote.sourceMin);close(quote.max*quote.lotSize,quote.sourceMax);
    }
  }
  assert.equal(sourceRows,150);
  assert.equal(county.spreadsheetRows.length,148);
  assert.equal(catalog.filter(row=>row.name==='Papoula-da-pradaria').length,1);
  assert.equal(catalog.filter(row=>row.name==='Papoula-da-pradaria (v)').length,1);
  assert.equal(county.spreadsheetRows.find(row=>row.name==='Semente de Agarita').min,0.22);
  assert.equal(item('Semente de Agarita').min,0.25);
});

test('anomalies and fixed prices are preserved', () => {
  const escova = item('Escova Equina');
  assert.deepEqual([escova.min, escova.max], [5, 6]);
  assert.ok(escova.sourceNote.includes('invertida'));
  assert.equal(item('Ave · Águia').median, 150000);
  assert.deepEqual([item('Peças Importadas').min, item('Peças Importadas').max], [800,800]);

});

test('mineral lot prices are normalized per unit while source lots remain available', () => {
  assert.equal(item('Carvão Bruto').lotSize, 100);
  assert.equal(item('Carvão Bruto').min, 0.13);
  assert.equal(item('Carvão Bruto').sourceMin, 13);
  assert.equal(item('Ouro').min, 2.2);
  assert.equal(item('Prata').max, 1.1);
  assert.equal(simulateTrade(item('Carvão Bruto'),100,0.14).minTotal,13);
});

test('trade simulation handles profit, loss, missing costs, free sales and invalid input', () => {
  const trade = simulateTrade(item('Perfume'), 100, 15, 1000);
  assert.equal(trade.revenue, 1500); assert.equal(trade.profit, 500);
  close(trade.margin, 100/3); close(trade.deviation, (15/15.5-1)*100);
  assert.equal(trade.minTotal, 1300); assert.equal(trade.maxTotal, 1800);
  const suggestion = {status:'suggested', suggested:0.325};
  assert.equal(simulateTrade(suggestion, 10, 5).profit, null);
  assert.equal(simulateTrade(suggestion, 10, 5).minTotal, null);
  assert.equal(simulateTrade(item('Perfume'), 2, 0, 10).margin, null);
  assert.equal(simulateTrade(item('Perfume'), 2, 0, 10).profit, -10);
  assert.equal(simulateTrade({status:'listed', min:6, max:5, median:5.5}, 2, 5).minTotal, null);
  for (const quantity of [-1, 0, 1.5, Infinity, NaN]) assert.throws(() => simulateTrade(item('Perfume'), quantity, 10));
  assert.throws(() => simulateTrade(item('Perfume'), 2, -1));
  assert.throws(() => simulateTrade(item('Perfume'), 2, 1, -1));
});

test('Economia hides only the two requested farm origins and preserves all other channels', () => {
  const visible=buildEconomyCatalog();
  assert.equal(visible.length,513);
  assert.equal(new Set(visible.map(row=>row.name)).size,513);
  // LI brings eleven Botânicos; what XLIX added stays, without the “Novo” flag. The farm lots stay hidden.
  assert.equal(visible.filter(row=>row.isNew).length,11);
  for(const name of ['Boleto','Erva-amarga','Ginseng Americano','Oleandro','Capicola Mista']) assert.ok(visible.find(row=>row.name===name),name);
  for(const name of ['Mel (fazenda)','Leite (fazenda)']) assert.equal(visible.some(row=>row.name===name),false,name);
  assert.ok(visible.every(row=>!['Fazenda Coleta','Fazenda Plantação'].includes(row.origin)));
  for(const origin of ['Coleta','Lenhador','Mineração','Fazenda Venda','Gazeta Comercial']) assert.ok(visible.some(row=>row.origin===origin));
  for(const row of county.rows.filter(row=>!['Fazenda Coleta','Fazenda Plantação'].includes(row.origin))) {
    const name=row.name.replace(/ \(v\)$/, '');
    const shown=visible.find(item=>item.name===name);
    assert.equal(shown.origin,row.origin);assert.equal(shown.min,row.min);assert.equal(shown.max,row.max);
  }
  assert.equal(visible.find(row=>row.name==='Rosa').min,0.67);
  assert.equal(visible.find(row=>row.name==='Rosa (coleta)').min,0.16);
  assert.equal(visible.find(row=>row.name==='Leite').origin,'Gazeta Comercial');
  assert.equal(visible.find(row=>row.name==='Leite').min,4);
  assert.equal(visible.some(row=>row.name==='Esterco'),false);
  assert.deepEqual(ingredientPrices.Esterco,[0.25,0.28]);
  assert.deepEqual(ingredientPrices.Rosa,[0.67,0.79]);
});

test('edition LI adds eleven Botânicos and keeps the other nineteen ranges', () => {
  const added = {'Arco de Flores':[1800, 2200], 'Cesta de Pétalas':[80, 120], ...Object.fromEntries(['Buquê de Noiva', 'Campestre Amarelo', 'Campestre Azul',
    'Margaridas Coral', 'Margaridas Violeta', 'Rosas Amarelas', 'Rosas Damasco', 'Rosas Lilás', 'Rosas Vinho'].map(name => [name, [450, 550]]))};
  assert.deepEqual(new Set(gazetteItems.filter(row => row.isNew).map(row => row.name)), new Set(Object.keys(added)));
  for (const [name, [min, max]] of Object.entries(added)) assert.deepEqual([item(name).min, item(name).max, item(name).category], [min, max, 'Produto'], name);
  const kept = {'Buquê de Flores':[11, 17], 'Buquê de Girassóis':[34, 46], 'Buquê de Lavanda':[34, 46], 'Buquê de Rosas':[34, 46], 'Combo Botânicos':[16, 20],
    'Ervas Aromáticas':[6, 9], 'Ervas Medicinais':[4, 6], 'Ervas para Defumação':[5, 8], 'Fertilizante':[1, 2], 'Minhocário':[132, 155], 'Perfume':[13, 18],
    'Perfume Silvestre':[40, 51], 'Perfume de Lavanda':[40, 51], 'Rainha Mansa':[2, 3], 'Rainha Selvagem':[4, 6], 'Ramalhete Silvestre':[1, 2], 'Óleo de Girassol':[11, 17],
    'Semente Melhorada':[0.4, 0.6], 'Semente Selecionada':[0.1, 0.1]};
  for (const [name, [min, max]] of Object.entries(kept)) assert.deepEqual([item(name).min, item(name).max], [min, max], name);
  // Arco de Flores has a price but no transcribed recipe: sold in the PDV, absent from the Planejamento.
  assert.deepEqual(require('./data.js').productsWithoutRecipe, ['Arco de Flores']);
  assert.equal(recipes.some(recipe => recipe.name === 'Arco de Flores'), false);
});
