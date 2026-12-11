// Cents per unit, transcribed from the Gazeta Comercial screenshots supplied
// in this conversation (edition XLIX, 11 December 1899, pages 1–23; pages 23–31 are in county-prices.js).
// XLIX is the complete official table: entries absent from it are removed.
// Truncated labels stay explicit; recipe names are kept where the edition spells them differently.
const gazetteEdition = 'XLIX';
const gazetteSections = {
  "Fazendas": [
    ["Amido de Milho", 4, 6], ["Açúcar Refinado", 5, 8], ["Caixa de Agarita", 25, 30], ["Caixa de Gaulteria", 25, 30],
    ["Caixa de Groselha Dourada", 25, 30], ["Caixa de Mirtilo-silvestre", 25, 30], ["Caixa de Orégano", 25, 30], ["Capicola Mista", 29, 31],
    ["Carne Bovina", 27, 38], ["Carne Exótica", 21, 26], ["Carne Madura", 15, 19], ["Carne Ovina", 20, 28],
    ["Carne Salgada", 32, 35], ["Carne Suculenta", 13, 16], ["Carne de Ave", 10, 13, "Chamada de “Carne de Galinha” na edição XLII."], ["Carne de Caça", 13, 16],
    ["Carne de Peixe", 9, 12], ["Carne de Porco", 9, 12], ["Carne de Primeira", 15, 19], ["Carne de Réptil", 13, 16],
    ["Carne de Veado", 15, 19], ["Cera de Abelha", 13, 17], ["Chocolate", 5, 8], ["Copa-Lombo", 22, 25],
    ["Copa-Lombo Gourmet", 20, 22], ["Creme de Leite", 10, 12], ["Farinha", 5, 8], ["Garrafa de Álcool", 4, 6, "Grafado “Garrafa de Alcool” na edição XLIX."],
    ["Geleia Real", 101, 134], ["Geléia de Frutas Amarelas", 9, 11], ["Geléia de Frutas Cítricas", 9, 11], ["Geléia de Frutas Vermelhas", 9, 11],
    ["Geléia de Morango", 9, 11], ["Geléia de Pimenta", 5, 8], ["Iogurte", 10, 12], ["Leite", 4, 6],
    ["Levedura", 9, 11], ["Manteiga", 11, 14], ["Mel", 4, 5], ["Melado de Cana", 5, 8],
    ["Molho de Pimenta", 9, 11], ["Polpa de Amora", 5, 8], ["Polpa de Banana", 5, 7], ["Polpa de Cereja", 5, 8],
    ["Polpa de Framboesa", 5, 8], ["Polpa de Groselha", 5, 7], ["Polpa de Laranja", 5, 8], ["Polpa de Limão", 5, 8],
    ["Polpa de Maçã", 5, 8], ["Polpa de Morango", 5, 8], ["Polpa de Pera", 5, 8], ["Polpa de Pimenta", 4, 5],
    ["Polpa de Pêssego", 5, 8], ["Polpa de Uva", 5, 8], ["Própolis", 20, 26], ["Pó de Café", 6, 9],
    ["Queijo", 11, 13], ["Ração", 2, 3], ["Sal", 9, 11], ["Salame Bovino", 48, 52],
    ["Salame Italiano", 22, 25], ["Salame Italiano Gourmet", 20, 22], ["Salame Misto", 24, 28], ["Salame Suíno", 22, 25],
    ["Salame de Javali", 21, 23], ["Óleo de Milho", 5, 8, "Grafado “Oleo de Milho” na edição XLIX."]
  ],
  "Botânicos": [
    ["Buquê de Flores", 11, 17], ["Buquê de Girassóis", 34, 46], ["Buquê de Lavanda", 34, 46], ["Buquê de Rosas", 34, 46],
    ["Combo Botânicos", 11, 15], ["Ervas Aromáticas", 6, 9], ["Ervas Medicinais", 4, 6], ["Ervas para Defumação", 5, 8],
    ["Fertilizante", 1, 2], ["Minhocário", 132, 155], ["Perfume", 13, 18], ["Perfume Silvestre", 40, 51],
    ["Perfume de Lavanda", 40, 51], ["Rainha Mansa", 2, 3], ["Rainha Selvagem", 4, 6], ["Ramalhete Silvestre", 1, 2],
    ["Óleo de Girassol", 11, 17, "Grafado “Oleo de Girassol” na edição XLIX."], ["Semente Melhorada", 40, 60, "A Gazeta mostra “Semente Melhorada…”, cortado. No livro da Botica todas as variedades (de Milho, de Cana, de Pimenta etc.) têm a mesma receita; esta faixa é usada para todas. O preço é por lote de 100, conforme confirmação do usuário.", 100], ["Semente Selecionada", 100, 100, "A Gazeta mostra “Semente Selecionada…”, cortado; o nome completo vem do livro da Botica. O preço de $1,00 é por lote de 1.000 unidades, conforme confirmação do usuário.", 1000]
  ],
  "Ateliês": [
    ["Bolsa de Caça", 1265, 1495], ["Bolsa de Ervas", 1265, 1495], ["Bolsa de Recursos", 1265, 1495], ["Bolsa de Roupas", 1450, 1550],
    ["Cera de Cabelo", 19, 21], ["Combo Ateliê", 14, 17], ["Figurino Sob Medida", 64, 82], ["Linha de Algodão", 4, 6],
    ["Tecido", 5, 8]
  ],
  "Estábulos": [
    ["Combo Estábulo", 64, 117], ["Escova Equina", 5, 6, "Na edição XLI a faixa estava invertida ($0,06 a $0,05); corrigida desde a XLII."], ["Estimulante Equino", 16, 20], ["Estimulante de Cruza", 5175, 6325],
    ["Ração de Cavalo", 13, 16], ["Seringa de Reanimação…", 34, 92, "Nome truncado na imagem; complemento a confirmar."], ["Tônico de Cura Equino", 23, 34], ["Treinamento de Cavalo (por treino)", 500, 1000],
    ["Cruza de Cavalos (por cruza)", 2000, 3000]
  ],
  "Hospital": [
    ["Adrenalina", 20, 26], ["Antibiótico Potente", 20, 25], ["Antídoto Cobras", 16, 22], ["Bandagem", 5, 8],
    ["Kit Cirúrgico", 46, 59], ["Kit de Primeiros Socorros", 17, 22], ["Tônico de Ervas", 11, 16]
  ],
  "Tabacarias": [
    ["Bala de Mel", 8, 10], ["Caixa de Cigarros", 78, 101], ["Charuto", 25, 32], ["Combo Tabacaria", 20, 26],
    ["Fumo de Mascar", 180, 220], ["Fósforo", 11, 14], ["Goma de Tabaco", 10, 13], ["Isqueiro", 29, 39],
    ["Tabaco Curado", 6, 9]
  ],
  "Tipografias": [
    ["Cartão de Visita", 5, 8], ["Combo Tipografia", 16, 21], ["Diagrama de Escopeta", 73, 77], ["Diagrama de Munição", 22, 25],
    ["Diagrama de Pistola", 49, 55], ["Diagrama de Repetidora", 89, 98], ["Diagrama de Revólver", 41, 49], ["Diagrama de Rifle", 70, 76],
    ["Embalagem de Papel", 6, 9], ["Folheto", 10, 12], ["Jornal", 130, 150], ["Manual de Cruza", 1094, 1640],
    ["Mapa", 11, 17], ["Papel de Imprensa", 12, 14], ["Papel de Projeto de Arma", 131, 196], ["Papel de Rolo", 6, 10],
    ["Seda", 22, 26]
  ],
  "Fábricas": [
    ["Carvão Mineral", 4, 6], ["Celulose", 2, 4], ["Combo Fábrica", 19, 27], ["Couro Curtido", 12, 14],
    ["Cápsula de Munição", 2, 4], ["Defumador", 17, 22], ["Ferradura", 8, 11], ["Frasco Vazio", 2, 3],
    ["Garrafa de Vidro", 2, 4], ["Lingote de Aço", 10, 12], ["Lingote de Cobre", 5, 9], ["Lingote de Ferro", 8, 11],
    ["Lingote de Ouro", 10, 13], ["Lingote de Prata", 10, 13], ["Madeira Beneficiada", 15, 18], ["Moedor", 5, 8],
    ["Moedor Fixo", 664, 930], ["Parafusos", 3, 5], ["Pilão", 2, 3], ["Pregos", 3, 5],
    ["Pólvora", 3, 5], ["Seringa de Vidro", 3, 4], ["Tinta de Imprensa", 8, 10], ["Tábua", 1, 2],
    ["Varal de Secar", 21, 24], ["Tronco de Madeira", 77, 90, undefined, 100]
  ],
  "Armazém": [
    ["Balde Vazio", 22, 25], ["Bolsa Térmica", 27, 31], ["Caixa de Colmeia", 5, 9], ["Caixa de Madeira", 12, 15],
    ["Cantil Vazio", 77, 99], ["Combo Armazém", 34, 45], ["Corda", 11, 16], ["Cutelo", 28, 33],
    ["Câmera", 550, 770], ["Faca de Caça", 22, 28], ["Facas de Arremesso", 33, 39], ["Machado", 16, 18],
    ["Machado Reforçado", 30, 33], ["Martelo de Reparo", 18, 22], ["Mochila de Couro", 22, 24], ["Peneira", 5, 8],
    ["Peneira Avançada", 15, 18], ["Picareta", 25, 27], ["Picareta Reforçada", 28, 30], ["Pomada de Picada", 2, 3],
    ["Rastelo", 17, 19], ["Rede de Pesca", 13, 17], ["Rede de Pesca Grande", 44, 55], ["Saca Vazia", 4, 6, "Chamado de “Saca” na edição XLIX."],
    ["Vara de Pesca", 33, 38], ["Vela", 24, 31], ["Verniz", 11, 13], ["Véu de Apicultor", 3, 5],
    ["Xarope de Açúcar", 1, 2]
  ],
  "Armarias": [
    ["Cabo de Escopeta", 75, 97], ["Cabo de Pistola", 50, 65], ["Cabo de Repetidora", 42, 55], ["Cabo de Revólver", 50, 65],
    ["Cabo de Rifle", 59, 78], ["Caixa de Munição Espingarda (N)", 68, 74], ["Caixa de Munição Pistola (E)", 71, 77], ["Caixa de Munição Pistola (N)", 42, 48],
    ["Caixa de Munição Repetidora (E)", 103, 108], ["Caixa de Munição Repetidora (N)", 71, 77], ["Caixa de Munição Revólver (E)", 66, 72], ["Caixa de Munição Revólver (N)", 45, 51],
    ["Caixa de Munição Rifle (E)", 87, 93], ["Caixa de Munição Rifle (N)", 50, 56], ["Caixa de Munição Rifle de Caça…", 70, 76, "Nome truncado na imagem; complemento a confirmar."], ["Caixa de Munição Rifle de Elefante…", 154, 165, "Nome truncado na imagem; complemento a confirmar."],
    ["Cano de Escopeta", 33, 44], ["Cano de Pistola", 33, 44], ["Cano de Repetidora", 68, 87], ["Cano de Revólver", 33, 44],
    ["Cano de Rifle", 31, 42], ["Carabina Repetidora", 5042, 5567], ["Cilindro de Revólver", 22, 30], ["Combo Armaria", 70, 80],
    ["Corpo de Escopeta", 38, 50], ["Corpo de Pistola", 42, 55], ["Corpo de Repetidora", 48, 63], ["Corpo de Revólver", 24, 32],
    ["Corpo de Rifle", 61, 81], ["Espingarda Cano Duplo", 5777, 6303], ["Evans Repetidora", 5252, 5777], ["Henry Repetidora", 5777, 6303],
    ["Kit de Reparo de Arma", 21, 26], ["Lanterna", 840, 998], ["Pano de Limpeza de Arma", 26, 32], ["Peças Importadas", 800, 800],
    ["Pistola M1899", 5777, 6303], ["Pistola Mauser", 5042, 5567], ["Pistola Volcanic", 4727, 5252], ["Revólver Ação Dupla", 3676, 4202],
    ["Revólver Cattleman", 1891, 2101], ["Revólver LeMat", 4727, 5777], ["Revólver Schofield", 4201, 4727], ["Rifle Springfield", 6302, 6828],
    ["Rifle de Ferrolho", 7280, 7800], ["Tambor de Repetidora", 30, 41], ["Winchester Repetidora", 5987, 6513]
  ],
  "Nativos": [
    ["Arco Melhorado", 1955, 2300], ["Arco Padrão", 1150, 1725], ["Chifre de Antílope", 13, 16], ["Erva de Cura", 6, 8],
    ["Flecha (Fogo)", 25, 32], ["Flecha (N)", 57, 86], ["Flecha (P)", 11, 14], ["Flecha (Veneno)", 25, 32],
    ["Flecha Farpada", 17, 21], ["Flecha de Exaustão", 22, 28], ["Flecha de Fumaça Sagrada", 22, 28], ["Flecha de Ocre", 17, 21],
    ["Flecha de Sílex", 17, 21], ["Flecha de Trovão", 22, 28], ["Garra Pequena", 7, 9], ["Gordura Animal", 7, 9],
    ["Laço Reforçado", 54, 64], ["Pele de Cobra", 10, 13], ["Pena de Ave Grande", 13, 16], ["Pena de Ave Pequena", 10, 13, "Saiu na atualização de 27/10/2026 e volta na edição XLIX."],
    ["Tocha", 230, 460], ["Veneno de Cobra", 13, 16], ["Ave · Pombo", 30000, 30000], ["Ave · Corrupião", 30000, 30000],
    ["Ave · Tordo", 30000, 30000], ["Ave · Canário", 30000, 30000], ["Ave · Cardeal", 32500, 32500], ["Ave · Gaio-azul", 35000, 35000],
    ["Ave · Pato", 30000, 30000], ["Ave · Ganso-do-Canadá", 30000, 30000], ["Ave · Gaivota", 30000, 30000], ["Ave · Mergulhão", 37500, 37500],
    ["Ave · Biguá", 37500, 37500], ["Ave · Colhereiro", 32500, 32500], ["Ave · Corvo", 55000, 55000], ["Ave · Arara", 55000, 55000],
    ["Ave · Pica-pau", 55000, 55000], ["Ave · Condor", 55000, 55000], ["Ave · Falcão", 92500, 92500], ["Ave · Coruja", 82500, 82500],
    ["Ave · Águia", 150000, 150000], ["Lendário · Bluegill", 500, 500], ["Lendário · Perca", 500, 500], ["Lendário · Achigã-de-Pedra", 500, 500],
    ["Lendário · Bagre Cabeça-de-Touro", 500, 500], ["Lendário · Lúcio Chain", 500, 500], ["Lendário · Lúcio Barbatana-…", 500, 500, "Nome truncado na imagem; complemento a confirmar."], ["Lendário · Achigã Boca-Pequena", 700, 700],
    ["Lendário · Achigã Boca-Grande", 700, 700], ["Lendário · Truta Arco-Íris", 700, 700], ["Lendário · Muskie", 1000, 1000], ["Lendário · Lúcio do Norte", 1000, 1000],
    ["Lendário · Peixe-Jacaré", 1000, 1000], ["Lendário · Esturjão do Lago", 1000, 1000], ["Lendário · Salmão Sockeye", 1000, 1000]
  ],
  "Salões": [
    ["Absinto", 34, 40], ["Almôndegas com Purê de Batatas", 34, 40], ["Aquavit", 34, 40], ["Bacalhau ao Forno", 34, 40],
    ["Batido de Amora", 34, 40], ["Batido de Pera", 34, 40], ["Batido de Pêssego", 34, 40], ["Bife com Fritas", 34, 40],
    ["Biscoito de Chocolate", 34, 40], ["Bolo Três Leches", 34, 40], ["Bolo de Chocolate", 34, 40], ["Bombom de Laranja", 34, 40],
    ["Broa de Milho com Geléia", 34, 40], ["Burrito de Frango", 34, 40], ["Cachaça", 34, 40], ["Café Espresso", 34, 40],
    ["Café Preto", 34, 40], ["Café au Lait", 34, 40], ["Capuccino", 34, 40], ["Carne de Porco com Molho", 34, 40],
    ["Cassoulet", 34, 40], ["Cerveja", 34, 40, "Aparece duas vezes na página 18, com a mesma faixa; consolidado em uma referência."], ["Chilli com Carne", 34, 40], ["Chocolate Quente", 34, 40],
    ["Churros", 34, 40], ["Chá de Amora", 34, 40], ["Chá de Ervas", 34, 40], ["Chá de Frutas", 34, 40],
    ["Chá de Menta", 34, 40], ["Chá de Pêssego", 34, 40], ["Conhaque", 34, 40], ["Costelinha de Porco", 34, 40],
    ["Cozido de Carne", 34, 40], ["Doce de Leite com Chocolate", 34, 40], ["Ensopado de Carne", 34, 40], ["Escondidinho", 34, 40],
    ["Fajitas Chaparras", 34, 40], ["Feijão Tropeiro", 34, 40], ["Flan de Chocolate", 34, 40], ["Frango com Legumes", 34, 40],
    ["Frango com Polenta", 34, 40], ["Frutas com Mel", 34, 40], ["Galinhada", 34, 40], ["Gim", 34, 40],
    ["Hidromel", 34, 40], ["Jacaré Braseado", 34, 40], ["Jacaré Ensopado", 34, 40], ["Kallops", 34, 40],
    ["Leite com Mel", 34, 40], ["Limonada Francesa", 34, 40], ["Macarrão a Bolognesa", 34, 40], ["Mezcal", 34, 40],
    ["Mousse de Chocolate", 34, 40], ["Mousse de Limão", 34, 40], ["Mustikkapiirakka", 34, 40], ["Paleta de Chocolate", 34, 40],
    ["Parfait de Morango", 34, 40], ["Pato ao Vinho", 34, 40], ["Pavê de Chocolate", 34, 40], ["Peixe Empanado", 34, 40],
    ["Peru Recheado", 34, 40], ["Picolé de Limão", 34, 40], ["Pudim de Leite", 34, 40], ["Pão de Mel", 34, 40],
    ["Quesadilla", 34, 40], ["Quibebe", 34, 40], ["Quiche Lorraine", 34, 40], ["Rabanada", 34, 40],
    ["Rocambole de Carne", 34, 40], ["Rosbife com Batatas", 34, 40], ["Rum", 34, 40], ["Salmão com Manteiga de Sálvia", 34, 40],
    ["Skause", 34, 40], ["Sopa de Legumes", 34, 40], ["Sorvete de Amora", 34, 40], ["Sorvete de Framboesa", 34, 40],
    ["Sorvete de Uva", 34, 40], ["Suco de Amora", 34, 40], ["Suco de Framboesa", 34, 40], ["Suco de Frutas Vermelhas", 34, 40],
    ["Suco de Groselha", 34, 40], ["Suco de Laranja", 34, 40], ["Suco de Limão", 34, 40], ["Suco de Maçã", 34, 40],
    ["Suco de Morango", 34, 40], ["Suco de Pera", 34, 40], ["Suco de Pêssego", 34, 40], ["Sundae de Morango", 34, 40],
    ["Taco com Machaca", 34, 40], ["Tacos de Frango", 34, 40], ["Tequila", 34, 40], ["Torta de Frango", 34, 40],
    ["Torta de Maçã", 34, 40], ["Torta de Morango", 34, 40], ["Tábua de Frios", 34, 40], ["Vaca Atolada", 34, 40],
    ["Veado Assado", 34, 40], ["Veado Braseado", 34, 40], ["Vinho", 34, 40], ["Vitamina de Banana", 34, 40],
    ["Vitamina de Frutas", 34, 40], ["Vodka", 34, 40], ["Whiskey", 34, 40], ["Água Fresca de Limão", 34, 40],
    ["Água Fresca de Morango", 34, 40]
  ],
  "Minérios": [
    ["Diamante", 275, 385], ["Esmeralda", 275, 385], ["Rubi", 275, 385], ["Safira", 275, 385],
    ["Carvão", 13, 15, undefined, 100], ["Cobre bruto", 24, 28, undefined, 100], ["Ferro bruto", 33, 39, undefined, 100], ["Ouro bruto", 22, 33, undefined, 10],
    ["Pedra", 10, 13, undefined, 100], ["Prata bruta", 18, 22, undefined, 20], ["Quartzo", 33, 55, undefined, 100], ["Salitre", 45, 65, undefined, 100],
    ["Enxofre", 44, 66, undefined, 100]
  ]
};
// Ranges that edition XLIX changed, as they were in edition XLIV (cents per unit, or per printed lot), shown in each item note.
const previousRanges = {
  "Açúcar Refinado":[5, 7], "Caixa de Agarita":[18, 22], "Caixa de Gaulteria":[18, 22], "Caixa de Groselha Dourada":[18, 22], "Caixa de Mirtilo-silvestre":[18, 22],
  "Caixa de Orégano":[18, 22], "Carne Bovina":[22, 34], "Carne Ovina":[16, 25], "Carne de Ave":[4, 6], "Carne de Peixe":[7, 11],
  "Carne de Porco":[7, 11], "Cera de Abelha":[12, 15], "Chocolate":[5, 7], "Creme de Leite":[9, 11], "Farinha":[5, 7],
  "Geleia Real":[90, 120], "Geléia de Frutas Amarelas":[8, 10], "Geléia de Frutas Cítricas":[8, 10], "Geléia de Frutas Vermelhas":[8, 10], "Geléia de Morango":[8, 10],
  "Geléia de Pimenta":[5, 7], "Iogurte":[9, 11], "Levedura":[8, 10], "Manteiga":[10, 13], "Melado de Cana":[5, 7],
  "Molho de Pimenta":[8, 10], "Polpa de Amora":[5, 7], "Polpa de Cereja":[5, 7], "Polpa de Framboesa":[5, 7], "Polpa de Laranja":[5, 7],
  "Polpa de Limão":[5, 7], "Polpa de Maçã":[5, 7], "Polpa de Morango":[5, 7], "Polpa de Pera":[5, 7], "Polpa de Pêssego":[5, 7],
  "Polpa de Uva":[5, 7], "Própolis":[18, 23], "Pó de Café":[6, 8], "Queijo":[10, 12], "Sal":[8, 10],
  "Óleo de Milho":[5, 7], "Buquê de Flores":[10, 15], "Buquê de Girassóis":[30, 40], "Buquê de Lavanda":[30, 40], "Buquê de Rosas":[30, 40],
  "Combo Botânicos":[18, 23], "Ervas Aromáticas":[6, 8], "Ervas para Defumação":[5, 7], "Minhocário":[115, 135], "Perfume":[12, 16],
  "Perfume Silvestre":[35, 45], "Perfume de Lavanda":[35, 45], "Óleo de Girassol":[10, 15], "Cera de Cabelo":[17, 19], "Combo Ateliê":[18, 22],
  "Figurino Sob Medida":[56, 72], "Tecido":[5, 7], "Combo Estábulo":[16, 22], "Estimulante Equino":[9, 11], "Estimulante de Cruza":[4500, 5500],
  "Ração de Cavalo":[12, 14], "Seringa de Reanimação…":[8, 10], "Tônico de Cura Equino":[15, 17], "Antibiótico Potente":[18, 23], "Antídoto Cobras":[15, 20],
  "Bandagem":[5, 7], "Kit Cirúrgico":[42, 54], "Kit de Primeiros Socorros":[15, 20], "Tônico de Ervas":[10, 15], "Bala de Mel":[7, 9],
  "Caixa de Cigarros":[68, 88], "Charuto":[22, 28], "Combo Tabacaria":[39, 50], "Fósforo":[10, 13], "Goma de Tabaco":[9, 12],
  "Isqueiro":[26, 34], "Tabaco Curado":[6, 8], "Cartão de Visita":[5, 7], "Combo Tipografia":[18, 25], "Diagrama de Escopeta":[67, 71],
  "Diagrama de Munição":[20, 23], "Diagrama de Pistola":[45, 50], "Diagrama de Repetidora":[82, 90], "Diagrama de Revólver":[38, 45], "Diagrama de Rifle":[64, 70],
  "Embalagem de Papel":[6, 8], "Manual de Cruza":[1000, 1500], "Mapa":[10, 15], "Papel de Imprensa":[11, 13], "Papel de Projeto de Arma":[120, 180],
  "Papel de Rolo":[6, 9], "Seda":[21, 24], "Combo Fábrica":[21, 27], "Couro Curtido":[11, 13], "Defumador":[15, 20],
  "Ferradura":[7, 10], "Lingote de Aço":[9, 11], "Lingote de Cobre":[5, 8], "Lingote de Ferro":[7, 10], "Lingote de Ouro":[9, 12],
  "Lingote de Prata":[9, 12], "Madeira Beneficiada":[14, 16], "Moedor":[5, 7], "Moedor Fixo":[600, 840], "Tinta de Imprensa":[7, 9],
  "Varal de Secar":[19, 22], "Balde Vazio":[20, 22], "Bolsa Térmica":[25, 28], "Caixa de Colmeia":[5, 8], "Caixa de Madeira":[11, 14],
  "Cantil Vazio":[70, 90], "Combo Armazém":[48, 62], "Corda":[10, 15], "Cutelo":[25, 30], "Câmera":[500, 700],
  "Faca de Caça":[20, 25], "Facas de Arremesso":[30, 35], "Machado":[14, 16], "Machado Reforçado":[27, 30], "Martelo de Reparo":[16, 20],
  "Mochila de Couro":[20, 22], "Peneira":[5, 7], "Peneira Avançada":[14, 16], "Picareta":[22, 24], "Picareta Reforçada":[25, 27],
  "Rastelo":[15, 17], "Rede de Pesca":[12, 15], "Rede de Pesca Grande":[40, 50], "Vara de Pesca":[30, 35], "Vela":[22, 28],
  "Verniz":[10, 12], "Cabo de Escopeta":[71, 92], "Cabo de Pistola":[48, 62], "Cabo de Repetidora":[40, 52], "Cabo de Revólver":[48, 62],
  "Cabo de Rifle":[57, 74], "Caixa de Munição Espingarda (N)":[65, 70], "Caixa de Munição Pistola (E)":[68, 73], "Caixa de Munição Pistola (N)":[40, 45], "Caixa de Munição Repetidora (E)":[98, 103],
  "Caixa de Munição Repetidora (N)":[68, 73], "Caixa de Munição Revólver (E)":[63, 68], "Caixa de Munição Revólver (N)":[43, 48], "Caixa de Munição Rifle (E)":[83, 88], "Caixa de Munição Rifle (N)":[48, 53],
  "Caixa de Munição Rifle de Caça…":[67, 72], "Caixa de Munição Rifle de Elefante…":[147, 157], "Cano de Escopeta":[32, 41], "Cano de Pistola":[32, 41], "Cano de Repetidora":[64, 83],
  "Cano de Revólver":[32, 41], "Cano de Rifle":[30, 39], "Carabina Repetidora":[4800, 5300], "Cilindro de Revólver":[21, 28], "Combo Armaria":[107, 125],
  "Corpo de Escopeta":[37, 47], "Corpo de Pistola":[40, 52], "Corpo de Repetidora":[46, 60], "Corpo de Revólver":[23, 30], "Corpo de Rifle":[59, 77],
  "Espingarda Cano Duplo":[5500, 6000], "Evans Repetidora":[5000, 5500], "Henry Repetidora":[5500, 6000], "Kit de Reparo de Arma":[20, 25], "Lanterna":[800, 950],
  "Pano de Limpeza de Arma":[25, 30], "Pistola M1899":[5500, 6000], "Pistola Mauser":[4800, 5300], "Pistola Volcanic":[4500, 5000], "Revólver Ação Dupla":[3500, 4000],
  "Revólver Cattleman":[1800, 2000], "Revólver LeMat":[4500, 5500], "Revólver Schofield":[4000, 4500], "Rifle Springfield":[6000, 6500], "Rifle de Ferrolho":[7000, 7500],
  "Tambor de Repetidora":[29, 38], "Winchester Repetidora":[5700, 6200], "Arco Melhorado":[1700, 2000], "Arco Padrão":[1000, 1500], "Flecha (Fogo)":[22, 28],
  "Flecha (N)":[50, 75], "Flecha (Veneno)":[22, 28], "Laço Reforçado":[47, 56], "Tocha":[200, 400], "Diamante":[250, 350],
  "Esmeralda":[250, 350], "Rubi":[250, 350], "Safira":[250, 350], "Cobre bruto":[22, 25], "Ferro bruto":[29, 34],
  "Ouro bruto":[20, 30], "Pedra":[9, 12], "Prata bruta":[16, 20], "Quartzo":[30, 50], "Enxofre":[40, 60],
  "Absinto":[30, 35], "Almôndegas com Purê de Batatas":[30, 35], "Aquavit":[30, 35], "Bacalhau ao Forno":[30, 35], "Batido de Amora":[30, 35],
  "Batido de Pera":[30, 35], "Batido de Pêssego":[30, 35], "Bife com Fritas":[30, 35], "Biscoito de Chocolate":[30, 35], "Bolo Três Leches":[30, 35],
  "Bolo de Chocolate":[30, 35], "Bombom de Laranja":[30, 35], "Broa de Milho com Geléia":[30, 35], "Burrito de Frango":[30, 35], "Cachaça":[30, 35],
  "Café Espresso":[30, 35], "Café Preto":[30, 35], "Café au Lait":[30, 35], "Capuccino":[30, 35], "Carne de Porco com Molho":[30, 35],
  "Cassoulet":[30, 35], "Cerveja":[30, 35], "Chilli com Carne":[30, 35], "Chocolate Quente":[30, 35], "Churros":[30, 35],
  "Chá de Amora":[30, 35], "Chá de Ervas":[30, 35], "Chá de Frutas":[30, 35], "Chá de Menta":[30, 35], "Chá de Pêssego":[30, 35],
  "Conhaque":[30, 35], "Costelinha de Porco":[30, 35], "Cozido de Carne":[30, 35], "Doce de Leite com Chocolate":[30, 35], "Ensopado de Carne":[30, 35],
  "Escondidinho":[30, 35], "Fajitas Chaparras":[30, 35], "Feijão Tropeiro":[30, 35], "Flan de Chocolate":[30, 35], "Frango com Legumes":[30, 35],
  "Frango com Polenta":[30, 35], "Frutas com Mel":[30, 35], "Galinhada":[30, 35], "Gim":[30, 35], "Hidromel":[30, 35],
  "Jacaré Braseado":[30, 35], "Jacaré Ensopado":[30, 35], "Kallops":[30, 35], "Leite com Mel":[30, 35], "Limonada Francesa":[30, 35],
  "Macarrão a Bolognesa":[30, 35], "Mezcal":[30, 35], "Mousse de Chocolate":[30, 35], "Mousse de Limão":[30, 35], "Mustikkapiirakka":[30, 35],
  "Paleta de Chocolate":[30, 35], "Parfait de Morango":[30, 35], "Pato ao Vinho":[30, 35], "Pavê de Chocolate":[30, 35], "Peixe Empanado":[30, 35],
  "Peru Recheado":[30, 35], "Picolé de Limão":[30, 35], "Pudim de Leite":[30, 35], "Pão de Mel":[30, 35], "Quesadilla":[30, 35],
  "Quibebe":[30, 35], "Quiche Lorraine":[30, 35], "Rabanada":[30, 35], "Rocambole de Carne":[30, 35], "Rosbife com Batatas":[30, 35],
  "Rum":[30, 35], "Salmão com Manteiga de Sálvia":[30, 35], "Skause":[30, 35], "Sopa de Legumes":[30, 35], "Sorvete de Amora":[30, 35],
  "Sorvete de Framboesa":[30, 35], "Sorvete de Uva":[30, 35], "Suco de Amora":[30, 35], "Suco de Framboesa":[30, 35], "Suco de Frutas Vermelhas":[30, 35],
  "Suco de Groselha":[30, 35], "Suco de Laranja":[30, 35], "Suco de Limão":[30, 35], "Suco de Maçã":[30, 35], "Suco de Morango":[30, 35],
  "Suco de Pera":[30, 35], "Suco de Pêssego":[30, 35], "Sundae de Morango":[30, 35], "Taco com Machaca":[30, 35], "Tacos de Frango":[30, 35],
  "Tequila":[30, 35], "Torta de Frango":[30, 35], "Torta de Maçã":[30, 35], "Torta de Morango":[30, 35], "Tábua de Frios":[30, 35],
  "Vaca Atolada":[30, 35], "Veado Assado":[30, 35], "Veado Braseado":[30, 35], "Vinho":[30, 35], "Vitamina de Banana":[30, 35],
  "Vitamina de Frutas":[30, 35], "Vodka":[30, 35], "Whiskey":[30, 35], "Água Fresca de Limão":[30, 35], "Água Fresca de Morango":[30, 35]
};
// Entries XLIX moved to another section: Tronco de Madeira was a Lenhador lot in county-prices.js.
const previousSections = {"Tronco de Madeira":"Lenhador"};
// Entries new in XLIX. Tronco de Madeira is not new: it left Lenhador for Fábricas (lot of 100 at $0,70–$0,82 in XLIV).
const newInEdition = new Set(["Capicola Mista","Carne Exótica","Carne Madura","Carne Salgada","Carne Suculenta","Carne de Caça","Carne de Primeira","Carne de Réptil","Carne de Veado","Copa-Lombo","Copa-Lombo Gourmet","Salame Bovino","Salame Italiano","Salame Italiano Gourmet","Salame Misto","Salame Suíno","Salame de Javali","Bolsa de Caça","Bolsa de Ervas","Bolsa de Recursos","Bolsa de Roupas","Adrenalina","Fumo de Mascar","Chifre de Antílope","Erva de Cura","Garra Pequena","Gordura Animal","Pele de Cobra","Pena de Ave Grande","Pena de Ave Pequena","Veneno de Cobra"]);
const tronco = {"Tronco de Madeira":[70, 82]};
// Searchable names: the edition spelling, an earlier name of a renamed entry, or an update message spelling.
const gazetteAliases = {"Óleo de Girassol":["Oleo de Girassol"], "Óleo de Milho":["Oleo de Milho"], "Carne de Ave":["Carne de Galinha"], "Combo Tabacaria":["Combo de Tabacaria"], "Semente Melhorada":["Semente Melhorada…", "Semente Melhorada de Milho", "Semente Melhorada de Cana", "Semente Melhorada de Milefólio", "Semente Melhorada de Mirtilo-silvestre", "Semente Melhorada de Pera", "Semente Melhorada de Pimenta", "Semente Melhorada de Repolho", "Semente Melhorada de Tanaceto", "Semente Melhorada de Gaulteria"], "Semente Selecionada":["Semente Selecionada…"], "Garrafa de Álcool":["Garrafa de Alcool"], "Saca Vazia":["Saca"], "Tônico de Cura Equino":["Tônico Cura Equino"], "Lendário · Truta Arco-Íris":["Lendário · Truta Arco-íris"]};
const gazetteMoney = cents => '$' + (cents / 100).toFixed(2).replace('.', ',');
const gazetteNote = (name, sourceNote, lotSize = 1) => {
  const before = previousRanges[name] || tronco[name];
  return [sourceNote,
    newInEdition.has(name) && 'Novo na edição XLIX.',
    before && `Na edição XLIV: ${gazetteMoney(before[0])} a ${gazetteMoney(before[1])}${lotSize > 1 ? ` o lote de ${lotSize}` : ''}${previousSections[name] ? `, em ${previousSections[name]}` : ''}.`
  ].filter(Boolean).join(' ') || undefined;
};
// The user confirmed mineral prices apply to the displayed lot, not each unit.
const gazetteItems = [
  ...Object.entries(gazetteSections).flatMap(([section, rows]) => rows.map(([name, sourceMin, sourceMax, sourceNote, lotSize = 1]) => ({name, min: sourceMin / lotSize, max: sourceMax / lotSize, section, lotSize, sourceMin, sourceMax, edition: gazetteEdition, isNew: newInEdition.has(name), aliases: gazetteAliases[name] || [],
    sourceNote: gazetteNote(name, [sourceNote, lotSize > 1 && `Lote de ${lotSize} un.: ${gazetteMoney(sourceMin)} a ${gazetteMoney(sourceMax)} na Gazeta. Valores da tabela divididos por ${lotSize}, conforme confirmação de que a faixa é por lote.`].filter(Boolean).join(' '), lotSize)})))
];
if (typeof module !== 'undefined') module.exports = {gazetteItems};
