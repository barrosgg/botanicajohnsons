const BotanicaData = (() => {
const county = typeof module !== 'undefined' ? require('./county-prices.js') : CountyPrices;
const recipes = [
 // Yields of Perfume, Óleo, Combo, the three Ervas and Buquê de Flores were measured on the shop's own chest log
 // (26 November to 23 December 2026) and confirmed by the in-game book on 24 December; they used to be 5.
 // `time` is the book's seconds per batch. Ramalhete Silvestre and Semente Melhorada still use the old default of 30,
 // because their page of the book has not been seen yet.
 {id:'perfume',name:'Perfume',yield:7,time:22,ingredients:{'Rosa':5,'Garrafa de Álcool':2,'Frasco Vazio':2,'Cera de Abelha':2,'Girassol':5}},
 {id:'oleo',name:'Óleo de Girassol',yield:6,time:22,ingredients:{'Mel':5,'Frasco Vazio':5,'Girassol':5}},
 {id:'fertilizante',name:'Fertilizante',yield:50,time:25,ingredients:{'Húmus':15,'Esterco':15,'Saca Vazia':1}},
 {id:'combo',name:'Combo Botânicos',yield:8,time:25,ingredients:{'Perfume':2,'Buquê de Flores':2,'Óleo de Girassol':2,'Caixa de Madeira':1}},
 {id:'defumacao',name:'Ervas para Defumação',yield:8,time:22,ingredients:{'Tabaco':5,'Sálvia-beija-flor':5,'Hortelã-brava':5,'Embalagem de Papel':2}},
 {id:'aromaticas',name:'Ervas Aromáticas',yield:7,time:22,ingredients:{'Orégano':5,'Sálvia-beija-flor':5,'Tomilho':5,'Embalagem de Papel':2,'Pilão':1}},
 {id:'medicinais',name:'Ervas Medicinais',yield:9,time:22,ingredients:{'Milefólio':5,'Ginseng do Alasca':5,'Tanaceto':5,'Pilão':1,'Embalagem de Papel':1}},
 {id:'buque',name:'Buquê de Flores',yield:7,time:25,ingredients:{'Rosa':10,'Papoula-da-pradaria':10,'Girassol':10,'Linha de Algodão':5}},
 // Botica recipes from the in-game book. The book's "Perfume Floral (Silvestre)" is
 // the Gazeta's "Perfume Silvestre", so it uses the Gazeta name to share its price.
 // Both perfumes make three per batch (corrected on 24 December 2026; they used to be 1, with half the ingredients).
 {id:'perfumeSilvestre',name:'Perfume Silvestre',yield:3,time:22,ingredients:{'Papoula-da-pradaria':10,'Milefólio':10,'Garrafa de Álcool':2,'Frasco Vazio':2,'Cera de Abelha':2}},
 {id:'perfumeLavanda',name:'Perfume de Lavanda',yield:3,time:22,ingredients:{'Lavanda':20,'Garrafa de Álcool':2,'Frasco Vazio':2,'Cera de Abelha':2}},
 // The book makes two of each of these three bouquets per batch (corrected on 24 December 2026).
 {id:'buqueRosas',name:'Buquê de Rosas',yield:2,time:25,ingredients:{'Rosa':30,'Linha de Algodão':3}},
 {id:'buqueLavanda',name:'Buquê de Lavanda',yield:2,time:25,ingredients:{'Lavanda':30,'Linha de Algodão':3}},
 {id:'buqueGirassois',name:'Buquê de Girassóis',yield:2,time:25,ingredients:{'Girassol':30,'Linha de Algodão':3}},
 {id:'minhocario',name:'Minhocário',yield:1,time:38,ingredients:{'Madeira Beneficiada':4,'Fibra Vegetal':4,'Pregos':3}},
 {id:'ramalhete',name:'Ramalhete Silvestre',yield:10,ingredients:{'Rosa':1,'Girassol':1,'Fibra Vegetal':1}},
 // Every improved seed variety (de Milho, de Cana, de Pimenta...) shares this recipe.
 {id:'sementeMelhorada',name:'Semente Melhorada',yield:100,ingredients:{'Semente Selecionada':100,'Embalagem de Papel':2,'Húmus':10}},
 // Arrangements that came with Gazeta LI (24 December 1899), from the in-game book.
 {id:'rosasVinho',name:'Rosas Vinho',yield:5,time:25,ingredients:{'Rosa':150,'Gaulteria':100,'Polpa de Cereja':3,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'rosasDamasco',name:'Rosas Damasco',yield:5,time:25,ingredients:{'Rosa':150,'Agarita':100,'Polpa de Pêssego':3,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'rosasAmarelas',name:'Rosas Amarelas',yield:5,time:25,ingredients:{'Rosa':150,'Agarita':100,'Girassol':40,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'rosasLilas',name:'Rosas Lilás',yield:5,time:25,ingredients:{'Rosa':150,'Gaulteria':100,'Lavanda':40,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'margaridasCoral',name:'Margaridas Coral',yield:5,time:25,ingredients:{'Tanaceto':120,'Agarita':100,'Polpa de Morango':3,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'margaridasVioleta',name:'Margaridas Violeta',yield:5,time:25,ingredients:{'Tanaceto':120,'Gaulteria':100,'Polpa de Amora':3,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'campestreAzul',name:'Campestre Azul',yield:5,time:25,ingredients:{'Milefólio':100,'Lavanda':60,'Gaulteria':100,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'campestreAmarelo',name:'Campestre Amarelo',yield:5,time:25,ingredients:{'Milefólio':100,'Girassol':60,'Agarita':100,'Embalagem de Papel':10,'Tecido':8,'Linha de Algodão':5}},
 {id:'buqueNoiva',name:'Buquê de Noiva',yield:5,time:25,ingredients:{'Rosa':150,'Gaulteria':60,'Agarita':60,'Embalagem de Papel':10,'Tecido':12,'Linha de Algodão':5,'Perfume':1}},
 {id:'cestaPetalas',name:'Cesta de Pétalas',yield:10,time:22,ingredients:{'Rosa':200,'Papoula-da-pradaria':50,'Fibra Vegetal':50,'Linha de Algodão':5}},
 {id:'arcoFlores',name:'Arco de Flores',yield:1,time:43,ingredients:{'Madeira Beneficiada':8,'Rosa':250,'Gaulteria':100,'Agarita':100,'Tecido':12,'Pregos':10}}
].map(recipe => ({time:30, ...recipe}));
// Botica products quoted by the Gazeta whose recipe has not been transcribed yet: the shop sells them,
// but the Planejamento cannot plan them. Empty since Arco de Flores was transcribed (24 December 2026).
const productsWithoutRecipe = [];
// Unit prices in cents, transcribed from the supplied Gazeta Comercial tables (edition L; Botânicos, LI).
const ingredientPrices = {
 'Perfume':[13,18], 'Buquê de Flores':[11,17], 'Óleo de Girassol':[11,17],
 'Cera de Abelha':[13,17], 'Garrafa de Álcool':[4,6], 'Embalagem de Papel':[6,9],
 'Frasco Vazio':[2,3], 'Pilão':[2,3], 'Caixa de Madeira':[12,15], 'Saca Vazia':[4,6], 'Linha de Algodão':[4,6],
 'Mel':[4,5], 'Madeira Beneficiada':[15,18], 'Pregos':[3,5], 'Semente Selecionada':[0.1,0.1],
 'Tecido':[5,8], 'Polpa de Cereja':[5,8], 'Polpa de Pêssego':[5,8], 'Polpa de Morango':[5,8], 'Polpa de Amora':[5,8]
};
// Selling prices per finished unit, in cents (Gazeta Comercial, Botânicos).
// Semente Melhorada is quoted per lot of 100, so one seed sells for 0.4–0.6 cent.
const salePrices = {
 perfume:[13,18], oleo:[11,17], fertilizante:[1,2], combo:[16,20],
 defumacao:[5,8], aromaticas:[6,9], medicinais:[4,6], buque:[11,17],
 perfumeSilvestre:[40,51], perfumeLavanda:[40,51], buqueRosas:[34,46], buqueLavanda:[34,46], buqueGirassois:[34,46], minhocario:[132,155], ramalhete:[1,2], sementeMelhorada:[0.4,0.6],
 rosasVinho:[450,550], rosasDamasco:[450,550], rosasAmarelas:[450,550], rosasLilas:[450,550],
 margaridasCoral:[450,550], margaridasVioleta:[450,550], campestreAzul:[450,550], campestreAmarelo:[450,550],
 buqueNoiva:[450,550], cestaPetalas:[80,120], arcoFlores:[1800,2200]
};
// Procurement uses Fazenda Venda when available, as selected by the user.
// Collection references apply to inputs without a separate sale row.
const ingredientPriceSources = {};
for (const name of new Set(recipes.flatMap(recipe => Object.keys(recipe.ingredients)))) {
 const updated = county.find(name, true);
 if (!updated) continue;
 ingredientPrices[name] = [updated.min, updated.max];
 ingredientPriceSources[name] = {name: updated.name, origin: updated.origin};
}
// The Botânica's own selling price, in cents per unit, for every scenario of the Planejamento and the PDV.
// Combo Botânicos is always sold at $0,20, whatever the Gazeta range (salePrices keeps the Gazeta quote).
const housePrices = {combo: 20};
// Both pages read the same recipe and price source; suggestions stay separate.
return {recipes, productsWithoutRecipe, ingredientPrices, salePrices, housePrices, ingredientPriceSources};
})();
if (typeof module !== 'undefined') module.exports = BotanicaData;
