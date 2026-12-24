const {test}=require('node:test');
const assert=require('node:assert/strict');
const P=require('./pdv/pdv-core.js');
const {buildEconomyCatalog}=require('./price-catalog.js');
const catalog=buildEconomyCatalog().filter(item=>item.status==='listed');
const item=name=>catalog.find(entry=>entry.name===name);

test('entries accept quantity shortcuts like a supermarket till',()=>{
 assert.deepEqual(P.parseEntry('10*rosa'),{quantity:10,term:'rosa'});
 assert.deepEqual(P.parseEntry('10 x Buquê de Rosas'),{quantity:10,term:'Buquê de Rosas'});
 assert.deepEqual(P.parseEntry('3 rosa'),{quantity:3,term:'rosa'});
 assert.deepEqual(P.parseEntry('rosa'),{quantity:1,term:'rosa'});
 assert.deepEqual(P.parseEntry('99999999*rosa'),{quantity:1,term:'99999999*rosa'});
});
test('search puts the exact product first',()=>{
 assert.equal(P.rankMatches(catalog,'rosa')[0].name,'Rosa');
 assert.equal(P.rankMatches(catalog,'mel')[0].name,'Mel');
 assert.equal(P.rankMatches(catalog,'saca')[0].name,'Saca Vazia');
 assert.equal(P.rankMatches(catalog,'semente melhorada de milho')[0].name,'Semente Melhorada');
});
test('the same product adds to one line and totals stay exact',()=>{
 const lines=[];
 P.addLine(lines,item('Perfume'),1,'median');P.addLine(lines,item('Perfume'),1,'median');
 P.addLine(lines,item('Buquê de Rosas'),10,'median');P.addLine(lines,item('Rosa'),10,'median');P.addLine(lines,item('Minhocário'),2,'median');
 assert.deepEqual(lines.map(line=>[line.name,line.quantity,line.price]),[['Perfume',2,'0.15500'],['Buquê de Rosas',10,'0.40000'],['Rosa',10,'0.00730'],['Minhocário',2,'1.43500']]);
 const totals=P.saleTotals(lines);
 // 0.31 + 4.00 + 0.073 + 2.87 = 7.253; the charge rounds to $7.25.
 assert.deepEqual([totals.exact,totals.charge,totals.items],[725300n,725000n,24]);
 assert.equal(P.formatAmount(totals.exact,5),'$7,253');
 assert.equal(P.formatAmount(P.changeDue(totals.charge,'10')),'$2,75');
 assert.equal(P.formatAmount(P.changeDue(totals.charge,'5,00')),'-$2,25');
 assert.equal(P.changeDue(totals.charge,'abc'),null);
});
test('quantities are capped at one million per line',()=>{
 const lines=[];P.addLine(lines,item('Rosa'),999999,'min');P.addLine(lines,item('Rosa'),10,'min');
 assert.equal(lines[0].quantity,1000000);
});
test('every sellable item gets a drawn icon',()=>{
 const I=require('./pdv/icons.js');
 for(const entry of catalog){const icon=I.iconFor(entry);assert.ok(I.shapes[icon.shape],entry.name);assert.match(icon.tint,/^#/);}
 assert.equal(I.iconFor(item('Perfume de Lavanda')).shape,'perfume');
 assert.equal(I.iconFor(item('Semente de Trigo')).shape,'seed');
 assert.equal(I.iconFor(item('Anel de Rubi')).shape,'ring');
 // The arrangements of Gazeta LI have their own drawings.
 for(const [name,shape] of Object.entries({'Rosas Vinho':'roses','Margaridas Coral':'daisies','Campestre Azul':'meadow','Buquê de Noiva':'bridal','Cesta de Pétalas':'petals','Arco de Flores':'arch'})) assert.equal(I.iconFor(item(name)).shape,shape,name);
 assert.match(I.svg(item('Rosa')),/^<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"/);
});
test('lines say when the quantity makes whole lots',()=>{
 assert.equal(P.lotLabel(99,100),'');
 assert.equal(P.lotLabel(100,100),'1 lote de 100');
 assert.equal(P.lotLabel(230,100),'2 lotes de 100 + 30 un.');
 assert.equal(P.lotLabel(1000,1000),'1 lote de 1.000');
 assert.equal(P.lotLabel(25,10),'2 lotes de 10 + 5 un.');
 assert.equal(P.lotLabel(5,1),'');
});
test('a sale saved before a price update follows the new prices, except typed ones',()=>{
 const byName=new Map(catalog.map(entry=>[entry.name,entry]));
 // Saved with the XLII ranges: Vela $0.19–0.21 (median $0.20).
 const lines=[{name:'Vela',quantity:2,price:'0.20000',custom:false},{name:'Isqueiro',quantity:1,price:'0.40000',custom:true}];
 P.repriceLines(lines,byName,'median');
 // L: Vela $0.24–0.31.
 assert.deepEqual(lines.map(line=>line.price),['0.27500','0.40000']);
 P.repriceLines(lines,byName,'max');
 assert.deepEqual(lines.map(line=>line.price),['0.31000','0.40000']);
});
test('a sale saved under a renamed item follows the new name',()=>{
 const lines=P.renameLines([{name:'Carne de Galinha',quantity:3,price:'0.05000',custom:false},{name:'Rosa',quantity:2,price:'0.00650',custom:false},{name:'Flecha de Rastreio',quantity:1,price:'0.19000',custom:false}],catalog);
 assert.deepEqual(lines.map(line=>[line.name,line.quantity]),[['Carne de Ave',3],['Rosa',2],['Flecha de Rastreio',1]]);
 // An item removed from the edition has no new name; the page drops that line.
 assert.equal(item('Flecha de Rastreio'),undefined);
});

test('the PDV charges Combo Botânicos at the house price in every scenario', () => {
  const combo = buildEconomyCatalog().find(item => item.name === 'Combo Botânicos');
  // The catalog keeps the Gazeta L range and carries the house price.
  assert.deepEqual([combo.min, combo.max, combo.housePrice], [16, 20, 20]);
  for (const scenario of ['min', 'median', 'max']) assert.equal(P.unitPrice(combo, scenario), '0.20000', scenario);
  const perfume = buildEconomyCatalog().find(item => item.name === 'Perfume');
  assert.equal(perfume.housePrice, undefined);
  assert.equal(P.unitPrice(perfume, 'min'), '0.13000');
});
