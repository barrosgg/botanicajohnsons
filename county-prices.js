// Latest county input supplied by the user. Monetary values are in cents.
// The original TSV is retained under data/; two identical duplicate rows are consolidated.
const CountyPrices = (() => {
const spreadsheetRows = [
  {"name":"Esterco","origin":"Fazenda Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Lã","origin":"Fazenda Coleta","min":0.9,"max":1.2,"lotSize":100,"sourceMin":90.0,"sourceMax":120.0},
  {"name":"Leite","origin":"Fazenda Coleta","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Mocotó","origin":"Fazenda Coleta","min":0.5,"max":1.0,"lotSize":20,"sourceMin":10.0,"sourceMax":20.0},
  {"name":"Ovo","origin":"Fazenda Coleta","min":0.5,"max":1.0,"lotSize":20,"sourceMin":10.0,"sourceMax":20.0},
  {"name":"Abóbora","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Agarita","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Alface","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Algodão","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Alho","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Alho-bravo","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Alho-poró","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Ameixa","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Amora","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Arroz","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Asclépia","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Babosa","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Batata","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Berinjela","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cacau","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Café","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cana","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cannabis","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cebola Branca","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cebola Roxa","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cenoura","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cereja","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cevada","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Coca","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Cogumelo-guarda-sol","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Erva-salgada","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Feno","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Framboesa","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Gaulteria","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Ginseng do Alasca","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Girassol","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Groselha Dourada","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Hortelã-brava","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Laranja","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Lavanda","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Limão","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Lúpulo","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Maçã","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Melancia","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Milefólio","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Milho","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Mirtilo-silvestre","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Morango","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Orégano","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Papoula-da-pradaria","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Papoula-do-ópio","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Pepino","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Pera","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Pimenta","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Repolho","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Rosa","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Ruibarbo","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Sálvia-beija-flor","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Sálvia-vermelha","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Tabaco","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Tanaceto","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Tomate","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Trigo","origin":"Fazenda Plantação","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Abóbora (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Agarita (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Alface (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Algodão (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Alho (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Alho-bravo (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Alho-poró (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Ameixa (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Amora (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Arroz (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Asclépia (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Babosa (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Batata (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Berinjela (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cacau (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Café (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cana (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cannabis (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cebola Branca (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cebola Roxa (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cenoura (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cereja (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cevada (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Coca (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Cogumelo-guarda-sol (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Erva-salgada (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Feno (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Framboesa (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Gaulteria (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Ginseng do Alasca (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Girassol (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Groselha Dourada (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Hortelã-brava (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Laranja (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Lavanda (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Limão (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Lúpulo (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Maçã (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Melancia (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Milefólio (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Milho (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Mirtilo-silvestre (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Morango (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Orégano (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Papoula-da-pradaria (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Papoula-do-ópio (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Pepino (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Pera (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Pimenta (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Repolho (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Rosa (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Ruibarbo (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Sálvia-beija-flor (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Sálvia-vermelha (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Tabaco (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Tanaceto (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Tomate (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Trigo (v)","origin":"Fazenda Venda","min":0.3,"max":0.35,"lotSize":100,"sourceMin":30.0,"sourceMax":35.0},
  {"name":"Fibra Vegetal","origin":"Lenhador","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Resina","origin":"Lenhador","min":0.5,"max":0.7,"lotSize":100,"sourceMin":50.0,"sourceMax":70.0},
  {"name":"Tronco de Madeira","origin":"Lenhador","min":0.18,"max":0.26,"lotSize":100,"sourceMin":18.0,"sourceMax":26.0},
  {"name":"Carvão Bruto","origin":"Mineração","min":0.13,"max":0.15,"lotSize":100,"sourceMin":13.0,"sourceMax":15.0},
  {"name":"Cobre","origin":"Mineração","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Ferro","origin":"Mineração","min":0.29,"max":0.34,"lotSize":100,"sourceMin":29.0,"sourceMax":34.0},
  {"name":"Ouro","origin":"Mineração","min":2.0,"max":3.0,"lotSize":10,"sourceMin":20.0,"sourceMax":30.0},
  {"name":"Pedra","origin":"Mineração","min":0.09,"max":0.12,"lotSize":100,"sourceMin":9.0,"sourceMax":12.0},
  {"name":"Prata","origin":"Mineração","min":0.8,"max":1.0,"lotSize":20,"sourceMin":16.0,"sourceMax":20.0},
  {"name":"Quartzo","origin":"Mineração","min":0.3,"max":0.5,"lotSize":100,"sourceMin":30.0,"sourceMax":50.0},
  {"name":"Salitre","origin":"Mineração","min":0.45,"max":0.65,"lotSize":100,"sourceMin":45.0,"sourceMax":65.0},
  {"name":"Ayuhasca","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Banha","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Carne de Peixe","origin":"Coleta","min":0.2,"max":0.5,"lotSize":100,"sourceMin":20.0,"sourceMax":50.0},
  {"name":"Chifre de Cariacu","origin":"Coleta","min":10.0,"max":15.0,"lotSize":100,"sourceMin":1000.0,"sourceMax":1500.0},
  {"name":"Couro de Animal","origin":"Coleta","min":0.2,"max":5.0,"lotSize":100,"sourceMin":20.0,"sourceMax":500.0},
  {"name":"Garrafa de Água","origin":"Coleta","min":2.0,"max":4.0,"lotSize":100,"sourceMin":200.0,"sourceMax":400.0},
  {"name":"Graveto","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Húmus","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0,"originalName":"Humus"},
  {"name":"Peyote","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Rosa (coleta)","origin":"Coleta","min":0.15,"max":0.2,"lotSize":100,"sourceMin":15.0,"sourceMax":20.0,"originalName":"Rosa"},
  {"name":"Seiva","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Semente de Agarita","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Semente de Gaulteria","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Semente de Groselha Dourada","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Semente de Mirtilo-Silvestre","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0},
  {"name":"Semente de Orégano","origin":"Coleta","min":0.22,"max":0.25,"lotSize":100,"sourceMin":22.0,"sourceMax":25.0}
];
// Gazeta Comercial XLII (25/10/1899) republishes these origin tables on pages 20–29.
// Prices are per lot in cents, as printed; unit prices are derived like the spreadsheet rows.
const gazetteXLIIChanges = {'Tronco de Madeira': [70, 82]};
const seeds = ['Trigo', 'Milho', 'Cana', 'Algodão', 'Batata', 'Tomate', 'Girassol', 'Rosa'];
const gazetteXLIIAdditions = [
  ['Tora Ruim', 'Lenhador', 100, 18, 26], ['Tora Boa', 'Lenhador', 100, 35, 50],
  ['Enxofre', 'Mineração', 100, 40, 60],
  ...['Diamante', 'Esmeralda', 'Rubi', 'Safira'].map(name => [name, 'Mineração', 1, 250, 350]),
  ['Tomilho', 'Coleta', 100, 22, 25], ['Minhoca Viva', 'Coleta', 100, 150, 200],
  ...seeds.map(seed => [`Semente de ${seed}`, 'Coleta', 100, 22, 25]),
  ...['Café (grão)', 'Ameixa-do-riacho'].flatMap(name => [[name, 'Fazenda Plantação', 100, 22, 25], [`${name} (v)`, 'Fazenda Venda', 100, 30, 35]])
];
// XLII is the complete official table, so spreadsheet rows missing from it are removed.
const absentFromXLII = new Set(['Leite', 'Ayuhasca', 'Carne de Peixe', 'Peyote']);
const lotMoney = cents => '$' + (cents / 100).toLocaleString('pt-BR', {minimumFractionDigits: 2});
const quote = (name, origin, lotSize, sourceMin, sourceMax) => ({name, origin, min: sourceMin / lotSize, max: sourceMax / lotSize, lotSize, sourceMin, sourceMax});
const xliiRows = [
  ...spreadsheetRows.filter(row => !absentFromXLII.has(row.name)).map(row => {
    const change = gazetteXLIIChanges[row.name];
    if (change) return {...row, ...quote(row.name, row.origin, row.lotSize, ...change), source: 'Gazeta Comercial XLII'};
    return row;
  }),
  ...gazetteXLIIAdditions.map(args => ({...quote(...args), source: 'Gazeta Comercial XLII'}))
];
// Gazeta Comercial XLIV (06/11/1899), pages 21–29, is the current complete table. It raises the
// farm plant lots (Cannabis, Coca and Papoula-do-ópio keep theirs), sells Ovo by the lot of 50
// and adds Semente de Tabaco. It lists only Café (grão), so the spreadsheet's plain Café leaves.
const keepPlantLots = new Set(['Cannabis', 'Coca', 'Papoula-do-ópio']);
const xlivLot = row => {
  if (row.name === 'Ovo') return [50, 50, 80];
  if (keepPlantLots.has(row.name.replace(/ \(v\)$/, ''))) return null;
  if (row.origin === 'Fazenda Plantação') return [100, 45, 50];
  if (row.origin === 'Fazenda Venda') return [100, 60, 70];
  return null;
};
const absentFromXLIV = new Set(['Café', 'Café (v)']);
const gazetteXLIVAdditions = [['Semente de Tabaco', 'Coleta', 100, 22, 25]];
const xlivRows = [
  ...xliiRows.filter(row => !absentFromXLIV.has(row.name)).map(row => {
    const lot = xlivLot(row);
    if (!lot) return {...row, note: 'Faixa confirmada na Gazeta Comercial XLIV.'};
    return {...row, ...quote(row.name, row.origin, ...lot), source: 'Gazeta Comercial XLIV',
      note: `Na edição XLII: ${lotMoney(row.sourceMin)} a ${lotMoney(row.sourceMax)} o lote de ${row.lotSize}.`};
  }),
  ...gazetteXLIVAdditions.map(args => ({...quote(...args), source: 'Gazeta Comercial XLIV', isNew: true, note: 'Novo na Gazeta Comercial XLIV.'}))
];
// Gazeta Comercial XLIX (11/12/1899), pages 23–31. Lot prices in cents, as printed.
const xlixPlantLot = row => {
  const base = row.name.replace(/ \(v\)$/, '');
  const kept = keepPlantLots.has(base);
  if (row.origin === 'Fazenda Plantação') return kept ? [100, 23, 27] : [100, 47, 53];
  if (row.origin === 'Fazenda Venda') return kept ? [100, 34, 39] : [100, 67, 79];
  return null;
};
const xlixSeeds = ['Agarita', 'Gaulteria', 'Groselha Dourada', 'Mirtilo-Silvestre', 'Orégano', 'Tabaco', ...seeds];
const gazetteXLIXChanges = {
  'Carvão Bruto': [100, 13, 15], 'Cobre': [100, 24, 28], 'Ferro': [100, 33, 39], 'Ouro': [10, 22, 33],
  'Pedra': [100, 10, 13], 'Prata': [20, 18, 22], 'Quartzo': [100, 33, 55], 'Salitre': [100, 45, 65], 'Enxofre': [100, 44, 66],
  ...Object.fromEntries(['Diamante', 'Esmeralda', 'Rubi', 'Safira'].map(name => [name, [1, 275, 385]])),
  'Banha': [10, 20, 30], 'Chifre de Cariacu': [100, 1500, 1800], 'Couro de Animal': [100, 22, 550], 'Garrafa de Água': [100, 210, 420],
  'Graveto': [100, 24, 28], 'Tomilho': [100, 24, 28], 'Húmus': [100, 24, 28], 'Rosa (coleta)': [100, 16, 22], 'Seiva': [100, 22, 25],
  'Minhoca Viva': [100, 165, 220], ...Object.fromEntries(xlixSeeds.map(seed => [`Semente de ${seed}`, [100, 25, 28]])),
  'Esterco': [100, 25, 28], 'Lã': [100, 101, 134], 'Mocotó': [20, 11, 23], 'Ovo': [50, 56, 90],
  'Fibra Vegetal': [100, 24, 28], 'Resina': [100, 55, 77], 'Tora Ruim': [100, 20, 28], 'Tora Boa': [100, 38, 55]
};
// Leite and Mel also have a Gazeta quote (Fazendas); like Rosa (coleta), the origin row gets its own name so both stay.
// XLIX lists Tronco de Madeira in Fábricas (gazette.js), not in Lenhador.
const absentFromXLIX = new Set(['Tronco de Madeira']);
const gazetteXLIXAdditions = [
  ['Erva-amarga', 'Coleta', 100, 24, 28], ['Boleto', 'Coleta', 100, 24, 28], ['Ginseng Americano', 'Coleta', 100, 47, 53],
  ['Leite (fazenda)', 'Fazenda Coleta', 10, 44, 66, 'Leite'], ['Mel (fazenda)', 'Fazenda Coleta', 10, 44, 55, 'Mel'],
  ['Oleandro', 'Fazenda Plantação', 100, 47, 53], ['Oleandro (v)', 'Fazenda Venda', 100, 67, 79]
];
const xlixRows = [
  ...xlivRows.filter(row => !absentFromXLIX.has(row.name)).map(row => {
    const lot = gazetteXLIXChanges[row.name] || xlixPlantLot(row);
    const {isNew, ...rest} = row;
    if (!lot || (lot[0] === row.lotSize && lot[1] === row.sourceMin && lot[2] === row.sourceMax)) return {...rest, note: 'Faixa confirmada na Gazeta Comercial XLIX.'};
    return {...rest, ...quote(row.name, row.origin, ...lot), source: 'Gazeta Comercial XLIX',
      note: `Na edição XLIV: ${lotMoney(row.sourceMin)} a ${lotMoney(row.sourceMax)} o lote de ${row.lotSize}.`};
  }),
  ...gazetteXLIXAdditions.map(([name, origin, lotSize, min, max, originalName]) => ({...quote(name, origin, lotSize, min, max), ...(originalName && {originalName}), source: 'Gazeta Comercial XLIX', isNew: true, note: 'Novo na Gazeta Comercial XLIX.'}))
];
// Gazeta Comercial LI (24/12/1899), pages 25–33, is the current complete table. L had repeated every origin table
// of XLIX; LI changes only the four gems and adds Âmbar. Each row keeps the edition its price came from.
const gazetteLIChanges = {'Diamante': [1, 3000, 6900], 'Esmeralda': [1, 2400, 5600], 'Rubi': [1, 2200, 5100], 'Safira': [1, 2000, 4600]};
const gazetteLIAdditions = [['Âmbar', 'Mineração', 1, 1500, 3500]];
const rows = [
  ...xlixRows.map(({isNew, ...row}) => {
    const lot = gazetteLIChanges[row.name];
    if (!lot) return {...row, note: 'Faixa confirmada na Gazeta Comercial LI.'};
    return {...row, ...quote(row.name, row.origin, ...lot), source: 'Gazeta Comercial LI', note: `Na edição L: ${lotMoney(row.sourceMin)} a ${lotMoney(row.sourceMax)} por unidade.`};
  }),
  ...gazetteLIAdditions.map(args => ({...quote(...args), source: 'Gazeta Comercial LI', isNew: true, note: 'Novo na Gazeta Comercial LI.'}))
];
const aliases = {'Carvão':'Carvão Bruto', 'Cobre bruto':'Cobre', 'Ferro bruto':'Ferro', 'Ouro bruto':'Ouro', 'Prata bruta':'Prata'};
const canonicalName = name => aliases[name] || name;
function find(name, preferSale = false) {
  const canonical = canonicalName(name);
  return (preferSale && rows.find(row => row.name === canonical + ' (v)' && row.origin === 'Fazenda Venda')) || rows.find(row => row.name === canonical);
}
return {rows, spreadsheetRows, absentFromXLII, absentFromXLIV, absentFromXLIX, aliases, canonicalName, find};
})();
if (typeof module !== 'undefined') module.exports = CountyPrices;
