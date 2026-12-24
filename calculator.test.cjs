const {test}=require('node:test');const assert=require('node:assert/strict');const {calculate,recipes}=require('./app.js');
test('twenty-seven unique recipes and empty selection',()=>{assert.equal(recipes.length,27);assert.equal(new Set(recipes.map(r=>r.id)).size,27);assert.ok(recipes.every(r=>r.time>=22&&r.time<=43));assert.deepEqual(calculate({}).totals,{});});
test('rounds perfume to full batches',()=>{const r=calculate({perfume:8});assert.equal(r.units,14);assert.equal(r.totals.Rosa,10);assert.equal(r.totals['Frasco Vazio'],4);});
test('fertilizer yields fifty units',()=>{const r=calculate({fertilizante:51});assert.equal(r.units,100);assert.equal(r.totals['Húmus'],30);assert.equal(r.totals['Saca Vazia'],2);});
test('shared ingredients aggregate',()=>{const r=calculate({perfume:5,buque:5,oleo:5});assert.equal(r.totals.Rosa,15);assert.equal(r.totals.Girassol,20);assert.equal(r.totals['Frasco Vazio'],7);});
test('combo lists purchased intermediates by default',()=>{assert.deepEqual(calculate({combo:5}).totals,{'Perfume':2,'Buquê de Flores':2,'Óleo de Girassol':2,'Caixa de Madeira':1});});
test('expanded combo rounds intermediate batches and aggregates',()=>{const r=calculate({combo:5},true);assert.equal(r.batches,4);assert.equal(r.totals.Rosa,15);assert.equal(r.totals.Girassol,20);assert.equal(r.totals.Perfume,undefined);assert.equal(r.totals['Caixa de Madeira'],1);});

const {estimateCosts}=require('./app.js');
test('combo prices all purchased intermediates with a precise midpoint',()=>{
 const cost=estimateCosts(calculate({combo:5}).totals);
 // L: Perfume 2 × 13–18, Buquê de Flores 2 × 11–17, Óleo de Girassol 2 × 11–17, Caixa de Madeira 12–15 cents.
 assert.equal(cost.min,0.82);assert.equal(cost.median,1.005);assert.equal(cost.max,1.19);
 assert.equal(cost.priced,4);assert.deepEqual(cost.missing,[]);
});
test('expanded combo charges raw ingredients without double counting intermediates',()=>{
 const cost=estimateCosts(calculate({combo:5},true).totals);
 // Raw inputs: Rosa 15, Girassol 20, Papoula-da-pradaria 10 (Fazenda Venda, L: 0.67–0.79 cent),
 // Garrafa 2 × 4–6, Frasco 7 × 2–3, Cera 2 × 13–17, Linha 5 × 4–6, Mel 5 × 4–5, Caixa de Madeira 12–15.
 // Minimum 30.15 + 8 + 14 + 26 + 20 + 20 + 12 = 130.15 cents; maximum 35.55 + 12 + 21 + 34 + 30 + 25 + 15 = 172.55.
 assert.equal(cost.min,1.3015);assert.equal(cost.median,1.5135);assert.equal(cost.max,1.7255);
 assert.deepEqual(cost.missing,[]);
});
test('unknown prices stay missing and a midpoint is not rounded per unit',()=>{
 assert.deepEqual(estimateCosts({'Item sem cotação':10}),{min:0,median:0,max:0,priced:0,missing:['Item sem cotação']});
 assert.deepEqual(estimateCosts({'Rosa':1000}),{min:6.7,median:7.3,max:7.9,priced:1,missing:[]});
 assert.equal(estimateCosts({'Frasco Vazio':100}).median,2.5);
 assert.deepEqual(estimateCosts({}),{min:0,median:0,max:0,priced:0,missing:[]});
});

const {estimateProfit}=require('./app.js');
test('profit includes the full rounded output',()=>{
 const r=estimateProfit(calculate({combo:1}));
 // The Botânica always sells Combo Botânicos at 20 cents (the Gazeta L quotes 16–20), 8 per batch; its purchased
 // inputs cost 82–119 cents, so even one ordered combo brings the whole batch's $1,60.
 assert.equal(r.revenue.min,1.6);assert.equal(r.revenue.max,1.6);
 assert.ok(Math.abs(r.profit.min-0.41)<1e-10);
 assert.ok(Math.abs(r.profit.median-0.595)<1e-10);
 assert.ok(Math.abs(r.profit.max-0.78)<1e-10);
 assert.deepEqual(r.missing,[]);
});
test('expanded intermediates generate no extra sales and flag missing costs',()=>{
 const r=estimateProfit(calculate({combo:5},true));
 assert.equal(r.revenue.min,1.6);assert.equal(r.revenue.max,1.6);
 // One batch leaves 5 perfumes, 5 bouquets and 4 oils unsold: a loss in the worst case (160 − 172.55 cents).
 assert.ok(Math.abs(r.profit.min-(-0.1255))<1e-10);
 assert.deepEqual(r.missing,[]);
 // Tomilho is quoted in Coleta since Gazeta XLII, so aromatic herbs are fully priced.
 assert.deepEqual(estimateProfit(calculate({aromaticas:5})).missing,[]);
 assert.equal(estimateProfit(calculate({})).profit.min,0);
});

test('aromatic and incense herbs aggregate hummingbird sage',()=>{
 assert.deepEqual(calculate({aromaticas:5}).totals,{
  'Orégano':5,'Sálvia-beija-flor':5,'Tomilho':5,'Embalagem de Papel':2,'Pilão':1
 });
 const combined=calculate({aromaticas:8,defumacao:8});
 assert.equal(combined.totals['Sálvia-beija-flor'],15);
 assert.equal(combined.totals['Sálvia-do-deserto'],undefined);
});

test('incense recipe matches supplied card and rounds full batches',()=>{
 assert.equal(recipes.find(r=>r.id==='defumacao').yield,8);
 const expected={'Tabaco':5,'Sálvia-beija-flor':5,'Hortelã-brava':5,'Embalagem de Papel':2};
 assert.deepEqual(calculate({defumacao:5}).totals,expected);
 const r=calculate({defumacao:9});
 assert.equal(r.units,16);assert.equal(r.batches,2);
 assert.deepEqual(r.totals,Object.fromEntries(Object.entries(expected).map(([k,v])=>[k,v*2])));
});

test('fertilizer and incense use new official costs without per-unit rounding',()=>{
 const fertilizer=estimateCosts(calculate({fertilizante:50}).totals);
 // 15 Húmus (Coleta, 0.24–0.28) + 15 Esterco (Fazenda Coleta, 0.25–0.28) + Saca Vazia (4–6), in cents.
 assert.deepEqual(fertilizer,{min:0.1135,median:0.12875,max:0.144,priced:3,missing:[]});
 const incense=estimateCosts(calculate({defumacao:5}).totals);
 // 15 plants at 0.67–0.79 cent (Fazenda Venda, L) + 2 Embalagem de Papel at 6–9 cents.
 assert.deepEqual(incense,{min:0.2205,median:0.2595,max:0.2985,priced:4,missing:[]});
});

test('Botica recipes follow the book: two bouquets per batch, three Perfume de Lavanda, one Minhocário',()=>{
 const r=calculate({perfumeLavanda:2,buqueRosas:1,buqueLavanda:1,buqueGirassois:1,minhocario:3});
 assert.deepEqual(r.totals,{'Lavanda':50,'Garrafa de Álcool':2,'Frasco Vazio':2,'Cera de Abelha':2,'Rosa':30,'Linha de Algodão':9,'Girassol':30,'Madeira Beneficiada':12,'Fibra Vegetal':12,'Pregos':9});
 assert.equal(r.units,12);assert.equal(r.batches,7);
 // Perfume 22 s, the three bouquets 25 s each, plus three 38-second Minhocário batches.
 assert.equal(r.seconds,22+3*25+3*38);
 assert.equal(calculate({perfume:5,fertilizante:1}).seconds,22+25);
});
test('Botica recipes are fully priced from the Gazeta and origin tables',()=>{
 const cost=estimateCosts(calculate({minhocario:1}).totals);
 // 4 × Madeira Beneficiada (15–18) + 4 × Fibra Vegetal (0.24–0.28) + 3 × Pregos (3–5), in cents.
 assert.deepEqual([cost.min,cost.max,cost.missing],[0.6996,0.8812,[]]);
 const profit=estimateProfit(calculate({buqueLavanda:1}));
 // Sale 2 × 34–46; cost 30 × Lavanda (Fazenda Venda 0.67–0.79) + 3 × Linha de Algodão (4–6) = 32.1–41.7.
 assert.deepEqual([profit.revenue.min,profit.revenue.max],[0.68,0.92]);
 assert.ok(Math.abs(profit.profit.min-(0.68-0.417))<1e-10);
 assert.deepEqual(profit.missing,[]);
});
test('Perfume Silvestre and Ramalhete Silvestre follow the book',()=>{
 const s=calculate({perfumeSilvestre:4});
 assert.deepEqual([s.units,s.batches,s.seconds],[6,2,44]);
 assert.deepEqual(s.totals,{'Papoula-da-pradaria':20,'Milefólio':20,'Garrafa de Álcool':4,'Frasco Vazio':4,'Cera de Abelha':4});
 const r=calculate({ramalhete:11});
 assert.deepEqual([r.units,r.batches,r.seconds],[20,2,50]);
 assert.deepEqual(r.totals,{'Rosa':2,'Girassol':2,'Fibra Vegetal':2});
 assert.deepEqual(estimateProfit(calculate({perfumeSilvestre:1})).missing,[]);
});
test('improved seeds share one recipe yielding one hundred per batch',()=>{
 const r=calculate({sementeMelhorada:150});
 assert.deepEqual([r.units,r.batches,r.seconds],[200,2,50]);
 assert.deepEqual(r.totals,{'Semente Selecionada':200,'Embalagem de Papel':4,'Húmus':20});
 const p=estimateProfit(calculate({sementeMelhorada:100}));
 // Sale 100 × $0.004–$0.006 (lot of 100 at $0.40–$0.60);
 // cost 100 × $0.001 (lot of 1,000 at $1.00) + 2 × $0.06–$0.09 + 10 × $0.0024–$0.0028.
 assert.deepEqual([p.revenue.min,p.revenue.median,p.revenue.max],[0.4,0.5,0.6]);
 assert.deepEqual([p.profit.min,p.profit.median,p.profit.max],[0.092,0.224,0.356]);
 assert.deepEqual(p.missing,[]);
});
test('negative amounts put the sign before the currency symbol',()=>{
 const {formatCost}=require('./app.js');
 assert.equal(formatCost(-119.17),'-$119,17');
 assert.equal(formatCost(0.32),'$0,32');
 assert.equal(formatCost(-0.001),'$0,00');
});
test('expanded intermediates share batches with the same product ordered directly',()=>{
 const r=calculate({perfume:3,combo:5},true);
 // 3 Perfumes ordered + 2 inside the combo fit in one batch of 7.
 assert.equal(r.production.filter(p=>p.name==='Perfume').reduce((n,p)=>n+p.batches,0),1);
 assert.deepEqual([r.batches,r.seconds,r.units],[4,94,13]);
 const p=estimateProfit(r);
 // Revenue sells the 8 combos and the 5 remaining perfumes; the combo's 2 are consumed.
 // 8 × 20 (house price) + 5 × 13–18 cents.
 assert.deepEqual([p.revenue.min,p.revenue.max],[2.25,2.5]);
});
test('profits subtract exact amounts and half cents round up when formatted',()=>{
 const {formatCost}=require('./app.js');
 assert.equal(formatCost(-0.005),'-$0,01');
 assert.equal(formatCost(1.665),'$1,67');
 // Median: 15 × 45.5 − 5 batches × 59.6 = 384.5 cents, exact, and charged half up.
 const median=estimateProfit(calculate({perfumeLavanda:15})).profit.median;
 assert.equal(median,3.845);
 assert.equal(formatCost(median),'$3,85');
});
test('profit matrix crosses every sale scenario with every cost scenario',()=>{
 const r=calculate({combo:1});
 const p=estimateProfit(r), cost=estimateCosts(r.totals);
 for(const s of ['min','median','max'])for(const c of ['min','median','max'])
  assert.ok(Math.abs(p.matrix[s][c]-(p.revenue[s]-cost[c]))<1e-12,`${s}/${c}`);
 // The page's scenarios stay on the anti-diagonal: worst, middle and best case.
 assert.deepEqual(p.profit,{min:p.matrix.min.max,median:p.matrix.median.median,max:p.matrix.max.min});
 assert.ok(p.matrix.max.min>p.matrix.median.median&&p.matrix.median.median>p.matrix.min.max);
});

test('Combo Botânicos sells at the house price of $0,20 in every scenario',()=>{
 const {saleRange,salePrices}=require('./app.js');
 assert.deepEqual(saleRange('combo'),[20,20]);
 // The Gazeta quote stays available; other products keep their Gazeta range.
 assert.deepEqual(salePrices.combo,[16,20]);
 assert.deepEqual(saleRange('perfume'),salePrices.perfume);
 // 400 Combos = 50 batches: $80,00 of sales in every scenario.
 const r=estimateProfit(calculate({combo:400}));
 assert.deepEqual([r.revenue.min,r.revenue.median,r.revenue.max],[80,80,80]);
});

test('the arrangements of Gazeta LI follow the book cards',()=>{
 const {salePrices}=require('./app.js');
 const base={'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5};
 const cards={
  rosasVinho:{'Rosa':150,'Gaulteria':100,'Polpa de Cereja':3,...base}, rosasDamasco:{'Rosa':150,'Agarita':100,'Polpa de Pêssego':3,...base},
  rosasAmarelas:{'Rosa':150,'Agarita':100,'Girassol':40,...base}, rosasLilas:{'Rosa':150,'Gaulteria':100,'Lavanda':40,...base},
  margaridasCoral:{'Tanaceto':120,'Agarita':100,'Polpa de Morango':3,...base}, margaridasVioleta:{'Tanaceto':120,'Gaulteria':100,'Polpa de Amora':3,...base},
  campestreAzul:{'Milefólio':100,'Lavanda':60,'Gaulteria':100,...base}, campestreAmarelo:{'Milefólio':100,'Girassol':60,'Agarita':100,...base},
  buqueNoiva:{'Rosa':150,'Gaulteria':60,'Agarita':60,...base,'Tecido':12,'Perfume':1}};
 for(const [id,expected] of Object.entries(cards)){
  const r=calculate({[id]:5});
  assert.deepEqual(r.totals,expected,id);assert.deepEqual([r.units,r.batches,r.seconds],[5,1,25],id);
  assert.deepEqual(salePrices[id],[450,550],id);assert.deepEqual(estimateProfit(r).missing,[],id);
 }
 const basket=calculate({cestaPetalas:11});
 assert.deepEqual([basket.units,basket.batches,basket.seconds],[20,2,44]);
 assert.deepEqual(basket.totals,{'Rosa':400,'Papoula-da-pradaria':100,'Fibra Vegetal':100,'Linha de Algodão':10});
});
test('Arco de Flores follows the book card',()=>{
 const r=calculate({arcoFlores:2});
 assert.deepEqual(r.totals,{'Madeira Beneficiada':16,'Rosa':500,'Gaulteria':200,'Agarita':200,'Tecido':24,'Pregos':20});
 assert.deepEqual([r.units,r.batches,r.seconds],[2,2,86]);
 // One arch, in cents: 8 Madeira at 15–18 + 450 plants at 0.67–0.79 + 12 Tecido at 5–8 + 10 Pregos at 3–5:
 // 120 + 301.5 + 60 + 30 = 511.5 and 144 + 355.5 + 96 + 50 = 645.5; sale 1800–2200.
 const p=estimateProfit(calculate({arcoFlores:1}));
 assert.deepEqual([p.profit.min,p.profit.median,p.profit.max],[11.545,14.215,16.885]);
 assert.deepEqual(p.missing,[]);
});
test('Rosas Vinho and Buquê de Noiva cost what a hand calculation gives',()=>{
 // 250 plants at 0.67–0.79 + 3 Polpa at 5–8 + 10 Embalagem at 6–9 + 8 Tecido at 5–8 + 5 Linha at 4–6, in cents:
 // 167.5 + 15 + 60 + 40 + 20 = 302.5 and 197.5 + 24 + 90 + 64 + 30 = 405.5; sale 5 × 450–550.
 const p=estimateProfit(calculate({rosasVinho:5}));
 assert.deepEqual([p.revenue.min,p.revenue.max],[22.5,27.5]);
 assert.deepEqual([p.profit.min,p.profit.max],[18.445,24.475]);
 // The bride's Perfume is bought by default and produced when compound ingredients are expanded.
 const expanded=calculate({buqueNoiva:5},true);
 assert.equal(expanded.totals.Perfume,undefined);
 assert.equal(expanded.totals.Rosa,155);assert.equal(expanded.batches,2);assert.equal(expanded.units,5);
});
test('yields follow what the chest log shows per batch',()=>{
 const measured={perfume:7,oleo:6,combo:8,defumacao:8,aromaticas:7,medicinais:9,buque:7,buqueRosas:2,buqueLavanda:2,buqueGirassois:2,
  fertilizante:50,ramalhete:10,sementeMelhorada:100};
 for(const [id,units] of Object.entries(measured)){
  assert.equal(recipes.find(r=>r.id===id).yield,units,id);
  assert.deepEqual([calculate({[id]:units}).batches,calculate({[id]:units+1}).batches],[1,2],id);
 }
 // Perfume: 7 × 13–18 cents of sales; 10 plants at 0.67–0.79 + 2 Garrafa 4–6 + 2 Frasco 2–3 + 2 Cera 13–17 = 44.7–59.9.
 const p=estimateProfit(calculate({perfume:7}));
 assert.deepEqual([p.revenue.min,p.revenue.max],[0.91,1.26]);
 assert.deepEqual([p.profit.min,p.profit.median,p.profit.max],[0.311,0.562,0.813]);
});
