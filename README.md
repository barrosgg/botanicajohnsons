# Botânica Johnsons

Calculadora web de produção com 27 receitas do livro da Botica. Sem dependências de instalação.

## Executar

Na raiz do repositório:

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

Abra a aplicação pela porta 3000. Informe unidades desejadas: cada receita é arredondada para lotes completos, conforme o rendimento mostrado no livro da Botica: 7 unidades em Perfume, Buquê de Flores e Ervas Aromáticas, 6 no Óleo de Girassol, 8 no Combo Botânicos e nas Ervas para Defumação, 9 nas Ervas Medicinais, 50 no Fertilizante, 10 no Ramalhete Silvestre, 100 na Semente Melhorada, 2 nos Buquês de Rosas, de Lavanda e de Girassóis, 5 nos nove arranjos da Gazeta LI, 10 na Cesta de Pétalas, 3 nos perfumes de Lavanda e Silvestre e 1 no Minhocário e no Arco de Flores. A lista soma ingredientes compartilhados. A opção de produzir ingredientes compostos calcula lotes adicionais de perfume, buquê e óleo e apresenta eventuais excedentes; quando o mesmo produto também é pedido diretamente, os dois usos dividem os mesmos lotes (Perfume 3 + Combo 5 = 1 lote de Perfume), e só o que sobra do consumo do Combo entra como venda. Pilão é contabilizado conforme a quantidade exibida nas receitas; não é presumido reutilizável. O tempo estimado soma o tempo de cada lote (pelo livro: 22 segundos nos perfumes, no Óleo, nas três Ervas e na Cesta de Pétalas; 25 no Fertilizante, no Combo, nos quatro buquês e nos nove arranjos da Gazeta LI; 38 no Minhocário; 43 no Arco de Flores; 30, valor antigo, no Ramalhete Silvestre e na Semente Melhorada, até a página do livro ser vista), incluindo ingredientes compostos quando habilitados.

Fontes externas são opcionais; há fontes locais de fallback.

## Validar cálculos

```sh
node --test *.test.cjs
```

## GitHub Pages

Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**. O workflow `.github/workflows/pages.yml` valida os cálculos e publica os arquivos estáticos a cada push em `main`; também pode ser executado manualmente pela aba Actions.

Após a publicação, o endereço esperado é https://barrosgg.github.io/botanicajohnsons/. Os caminhos dos recursos são relativos, compatíveis com a subpasta do GitHub Pages.

## Preenchimento e acompanhamento

- Ao entrar em uma quantidade, o valor é selecionado para facilitar a substituição. `Tab` ou `Enter` avança diretamente à quantidade seguinte; `Shift + Tab` volta. Ao terminar, o foco segue para a opção de ingredientes compostos. Os botões de ajuste continuam disponíveis.
- Produtos preenchidos mostram os lotes, a produção real e os excedentes. O campo em foco ganha destaque.
- Marque os ingredientes conforme forem separados. Uma marcação é removida automaticamente se a quantidade necessária daquele ingrediente mudar.
- Quantidades, opção de ingredientes compostos e marcações são salvas no armazenamento local do navegador. `Limpar` zera o preenchimento e as marcações. Não há sincronização entre dispositivos.

## Custos estimados das encomendas

A lista mostra mínimo, mediano estimado (ponto médio da faixa) e máximo em $, com base nos preços unitários da Gazeta Comercial e da atualização do condado enviada. Os preços estão em `ingredientPrices` no `data.js`, em centavos. O ponto médio mantém a precisão e apenas os totais exibidos são arredondados para duas casas.

Além dos preços originais dos produtos e insumos, a atualização do condado informa preços de compra das plantas e referências para Esterco e Húmus. Ingredientes sem preço são identificados e excluídos do subtotal, que aparece como **parcial**; eles nunca são considerados gratuitos. A opção de produzir ingredientes compostos recalcula os custos pela lista expandida, sem somar também os intermediários. Marcar um ingrediente como separado não desconta seu custo. A lista copiada inclui a estimativa e os preços pendentes.

A memória de cálculo fica abaixo dos custos, recolhida por padrão, e detalha preço unitário × quantidade = subtotal para cada cenário e ingrediente. Também acompanha a lista copiada.

Na coluna de produção, cada produto mostra os preços de **venda por unidade** (mínimo, ponto médio estimado e máximo) da Gazeta Comercial, separados dos custos da encomenda. Os valores unitários mantêm até três casas decimais.

O quadro de lucro bruto na coluna de produção simula a venda de todas as unidades produzidas, incluindo excedentes, sem receita para intermediários consumidos. O cenário mínimo usa venda mínima menos custo máximo; o mediano usa os pontos médios; o máximo usa venda máxima menos custo mínimo. Quando faltam preços, o resultado é parcial e superestimado, com os custos pendentes identificados. Não inclui outras despesas.

Cada produto também exibe o lucro bruto da sua produção individual, abaixo dos preços unitários de venda, conforme a quantidade e a opção de produzir compostos. Os custos desconhecidos são identificados junto do produto. O quadro geral continua calculando os lotes compartilhados em conjunto; ao produzir compostos, ele pode diferir da soma de simulações individuais devido ao arredondamento de lotes.

O faturamento da produção aparece junto ao lucro bruto em cada produto e no quadro geral, com cenários mínimo, mediano e máximo. Faturamento representa a venda de todas as unidades produzidas antes de descontar ingredientes.

## Organização da tela

A tela de desktop reúne produção, encomenda e resultado em três painéis. O seletor Mínimo / Mediano / Máximo muda as colunas de venda unitária, faturamento e lucro por produto; o resultado geral mantém os três cenários para comparação. Ingredientes e totais ficam visíveis sem abrir os detalhes. A memória, os lotes/tempo e as regras de cálculo abrem em janelas acessíveis por teclado (Escape fecha). Em telas estreitas, abas alternam os três painéis.

Layout validado com 16 receitas (hoje são 27), sem rolagem da página em 1280×720, 1366×768, 1920×1080 e nas abas em 375×812: a lista de produtos rola dentro do próprio painel. Zoom, tamanhos menores e textos maiores podem exigir rolagem; o conteúdo permanece acessível. Não há bloqueio artificial de rolagem.


## Economia geral

`/economia/` é uma consulta compacta, com filtros, ordenação e paginação que adapta o número de linhas à altura disponível. A tela principal reúne a tabela, contagens e ações; fontes, notas das sugestões, detalhes de cada item e calculadora de compras e vendas abrem em janelas. Os estudos de preços médios por setor foram removidos. O layout procura caber na altura da tela sem rolagem da página; em telas muito baixas ou com zoom, o conteúdo continua acessível.

Por orientação do usuário, a consulta, a calculadora e o CSV ocultam **somente Fazenda Coleta e Fazenda Plantação**. As demais origens permanecem: Coleta, Lenhador, Mineração, Fazenda Venda e Gazeta Comercial. `buildEconomyCatalog` tem 554 referências, todas com cotação da Gazeta LI (diretamente ou pela planilha do condado). Os 52 itens que a LI trouxe aparecem com o selo “Novo”. Plantas de Fazenda Venda aparecem sem `(v)`. A exportação inclui todos os resultados dos filtros, não apenas a página atual.

Os dados completos são preservados em `buildPriceCatalog` (620 referências), `county-prices.js`, `gazette.js` e nos arquivos de origem em `data/`. A primeira planilha contém 134 linhas, consolidadas em 132 após remover duas repetições idênticas de Papoula-da-pradaria; o complemento de Coleta contém 16 linhas. Os cinco itens de Fazenda Coleta reenviados são idênticos aos da primeira fonte. Preços unitários e por lote foram conferidos em todas as linhas, sem dividir novamente os valores unitários. “Rosa (coleta)” preserva essa faixa e Humus é padronizado como Húmus. Minérios usam os nomes da nova fonte, com pesquisa pelos nomes anteriores.

Desde a edição XLII não há preços sugeridos: Mel e Tomilho têm cotação. O mecanismo continua disponível para um insumo futuro sem cotação (média simples dos pontos médios de itens correlatos, com notas item por item); sem sugestões, o botão de notas e o filtro de sugeridos ficam ocultos. A tabela também exibe os valores completos por padrão; desmarcar a opção reduz a exibição a duas casas, usando `< $0,01` para valores positivos que arredondariam para zero.

Os custos do planejamento principal continuam usando **Fazenda Venda** para a compra das plantas, conforme escolha do usuário. Esterco usa Fazenda Coleta e Húmus usa Coleta; ocultar essas origens em Economia não altera os custos da produção. A memória de cálculo identifica a origem. Os oito preços de venda dos produtos prontos continuam sendo os da Gazeta. Todos os insumos das receitas têm cotação: Mel vem da Gazeta e Tomilho, de Coleta.


A tabela compacta exibe valores por unidade na primeira linha e os preços mínimo/máximo do lote na segunda linha, junto da quantidade de unidades. Um lote é de 100 unidades. Quando a fonte informa o lote (Coleta, Plantação, Venda de Fazenda, Lenhador, Minérios), os valores vêm diretamente de `sourceMin`/`sourceMax`, inclusive os tamanhos impressos diferentes de 100 (Ouro: 10; Prata: 20). Quando a fonte informa só o preço por unidade, como nos itens da Gazeta, o lote é calculado: 100 × preço unitário (410 itens, sinalizados nos detalhes). Semente Melhorada e Semente Selecionada são as exceções da Gazeta: o usuário confirmou que os preços são do lote, de 100 e de 1.000 unidades. Assim todos os itens podem ser negociados por unidade ou por lote na calculadora; sugestões, se houver, não recebem lote.


A calculadora de compras e vendas substitui o simulador de um único produto. Permite adicionar vários itens, escolher unidade ou lote quando informado, ajustar quantidade e preço em cada linha, remover itens e limpar a lista. O total é a soma dos subtotais, com até cinco casas decimais por preço informado e soma inteira em escala decimal para evitar perda de precisão. A lista permanece ao fechar e reabrir a janela durante a sessão. Valores completos continuam ativados por padrão.


Na calculadora, o seletor de itens permite busca sem acentos, navegação com setas e seleção por Enter ou clique. Uma busca ainda não confirmada não adiciona o item anterior por engano. “Copiar conta” inclui todos os itens da lista com unidade/lote, quantidade, preço combinado, subtotal e total, sempre com a precisão completa. Linhas inválidas bloqueiam a cópia; se a área de transferência falhar, o texto fica disponível para cópia manual.


A calculadora tem o seletor de cenário **Mínimo / Mediano / Máximo** (Mediano por padrão). O preço preenchido no formulário e o de cada linha seguem o cenário: por unidade, usa o mínimo, o ponto médio ou o máximo da faixa unitária; por lote, a faixa do lote informada na fonte. Uma sugestão, se houver, tem um único preço nos três cenários. Trocar o cenário recalcula todas as linhas, exceto as de **preço ajustado**: um preço digitado à mão, no formulário ou na linha, é mantido, e “usar cenário” devolve a linha ao cenário. “Copiar conta” informa o cenário e marca as linhas ajustadas.

O botão **+100** soma 100 à quantidade, no formulário e em cada linha, até o limite de 1.000.000. No formulário, enquanto o campo mostra o 1 inicial sem edição, o primeiro clique leva a 100, não a 101.


## Gazeta Comercial, edição LI (vigente)

A edição LI (24 de dezembro de 1899) foi transcrita das telas enviadas em 24/12/2026, páginas 1–33 (a página 34 está em branco). É a tabela oficial completa. A barra lateral soma 621 cartões, contra 569 da L, e cada uma das 19 seções bate com o código (Cerveja aparece duas vezes em Salões).

- **52 itens novos:**
  - **Botânicos (11):** Arco de Flores ($18,00–$22,00), Cesta de Pétalas ($0,80–$1,20) e, a $4,50–$5,50, Buquê de Noiva, Campestre Amarelo e Azul, Margaridas Coral e Violeta e Rosas Amarelas, Damasco, Lilás e Vinho.
  - **Joalherias (11, seção nova):** Anel de Diamante, de Noivado e de Rubi, Brincos de Esmeralda e de Prata, Broche de Âmbar, Colar de Safira, Corrente de Ouro, Gargantilha do Condado, Medalhão e Pulseira de Cobre.
  - **Armarias (10):** caixas de munição (AV) e (PP) de Pistola, Repetidora, Revólver e Rifle, Espingarda (S) e Tranquilizante (N).
  - **Salões (6):** Bolo de Casamento e Caixa de Bombons ($1,80–$2,20), Chá de Gaulteria, Refresco de Agarita, Salada de Frutas e Torta de Mirtilo.
  - **Ateliês (4):** Coração Mostarda, Musgo, Rosa Antigo e de Linho.
  - **Fazendas (3):** Geleia de Agarita, Saquinho de Arroz e Xarope de Gaulteria.
  - **Tipografias (2):** Carta de Amor e Livro do Casal. **Armazém (2):** Cesta de Piquenique e Sombrinha de Renda.
  - **Estábulos (1):** Carrinho de Bebê. **Fábricas (1):** Berço. **Minérios (1):** Âmbar.
- **4 faixas mudaram,** todas em Minérios. Na L, as quatro iam de $2,75 a $3,85: Diamante passa a $30,00–$69,00, Esmeralda a $24,00–$56,00, Rubi a $22,00–$51,00 e Safira a $20,00–$46,00.
- **Nenhum item saiu,** e nenhum preço de ingrediente ou de produto da Botânica mudou em relação ao que já estava no site.

**Receitas novas (livro da Botica).** As onze entram no Planejamento. O Arco de Flores rende 1 e leva 8 Madeiras Beneficiadas, 250 Rosas, 100 Gaulterias, 100 Agaritas, 12 Tecidos e 10 Pregos.

| Lote | Custo mediano | Lucro bruto (pior caso / mediano / melhor caso) |
|---|---|---|
| Rosas Vinho ou Damasco (5) | $3,540 | $18,445 / $21,460 / $24,475 |
| Rosas Amarelas ou Lilás (5) | $3,637 | $18,369 / $21,363 / $24,357 |
| Margaridas Coral ou Violeta (5) | $3,321 | $18,682 / $21,679 / $24,676 |
| Campestre Azul ou Amarelo (5) | $3,418 | $18,606 / $21,582 / $24,558 |
| Buquê de Noiva (5) | $3,906 | $18,027 / $21,094 / $24,161 |
| Cesta de Pétalas (10) | $2,205 | $5,585 / $7,795 / $10,005 |
| Arco de Flores (1) | $5,785 | $11,545 / $14,215 / $16,885 |

**Correção de rendimento.** Os Buquês de Rosas, de Lavanda e de Girassóis rendem 2 por lote, não 1. O livro mostra “rende ×2” em Lavanda e Girassóis; em Rosas, o número vem dos crafts registrados no baú (120 rosas renderam 8 buquês). O lucro mediano do lote passa de $0,031 para $0,431.

**Rendimentos medidos no baú (24/12/2026).** Sete receitas estavam com 5 por lote. O registro do baú, de 26/11 a 23/12/2026, mostra quanto cada craft rendeu de fato: os insumos retirados pelo painel de craft dão o número de lotes, e as quantidades guardadas são quase sempre múltiplos exatos do rendimento.

| Produto | Antes | Agora | Lucro bruto do lote (pior caso / mediano / melhor caso) |
|---|---|---|---|
| Perfume | 5 | 7 | $0,311 / $0,562 / $0,813 |
| Buquê de Flores | 5 | 7 | $0,233 / $0,511 / $0,789 |
| Óleo de Girassol | 5 | 6 | $0,2205 / $0,4535 / $0,6865 |
| Ervas Aromáticas | 5 | 7 | $0,117 / $0,264 / $0,411 |
| Ervas para Defumação | 5 | 8 | $0,1015 / $0,2605 / $0,4195 |
| Ervas Medicinais | 5 | 9 | $0,1215 / $0,2405 / $0,3595 |
| Combo Botânicos, a $0,20 | 5 | 8 | $0,410 / $0,595 / $0,780 |

- **O Combo passa a dar lucro** comprando os intermediários prontos. Produzindo os intermediários num lote só, ainda perde no pior caso (-$0,1255), porque sobram 5 perfumes, 5 buquês e 4 óleos.
- **500 Combos** são 63 lotes (504 unidades, $100,80). Comprando os intermediários, o lucro vai de $25,83 a $49,14; produzindo, de $61,67 a $70,97, com 120 lotes de bancada.
- **Conferido no livro:** as sete receitas foram abertas no livro da Botica em 24/12/2026. Rendimentos e ingredientes batem, inclusive as Ervas Medicinais, que só tinham três crafts no registro.
- As contas das edições anteriores, abaixo, ficam como registro, com os rendimentos antigos.

**Perfumes Silvestre e de Lavanda (24/12/2026).** Pelo livro, os dois rendem 3 por lote, não 1, e levam o dobro dos ingredientes anotados antes. O lucro bruto do lote é de $0,522 (pior caso), $0,769 (mediano) e $1,016 (melhor caso), igual nos dois.

**Tempo por lote (24/12/2026).** O livro mostra 22 ou 25 segundos nas receitas que usavam 30, e 38 no Minhocário, que usava 45. Catorze foram corrigidas; falta ver as páginas do Ramalhete Silvestre e da Semente Melhorada.

## Gazeta Comercial, edição L (registro)

Registro da edição que a LI substituiu.

A edição L (20 de dezembro de 1899) foi transcrita das telas enviadas em 20/12/2026, páginas 1–31 (a página 32 está em branco). É a tabela oficial completa. A barra lateral soma 569 cartões, como na XLIX, e cada seção bate com o código.

Conferência item a item com a XLIX: 568 itens (Cerveja aparece duas vezes em Salões), 567 iguais e 1 mudança. Nenhum item entrou e nenhum saiu.

- **Única mudança:** Combo Botânicos passa de $0,11–$0,15 para $0,16–$0,20.
- **Grafias:** a edição continua grafando “Garrafa de Alcool”, “Saca”, “Oleo de Girassol” e “Oleo de Milho”.
- **Páginas 23–31 (`county-prices.js`):** todas as faixas por lote repetem a XLIX. Cada linha guarda a edição de onde veio o preço e recebe a nota “Faixa confirmada na Gazeta Comercial L.” (hoje, LI).
- **Novidades:** sem itens novos, o filtro “Novidades” da Economia fica vazio nesta edição. O que a XLIX trouxe continua no catálogo, sem o selo “Novo”.

**Efeito na produção.** Só o Combo Botânicos muda. Lucro bruto do lote de 5 (pior caso / mediano / melhor caso), em dólar, sem arredondar ao centavo:

| Combo Botânicos (5) | XLIX | L (faixa da Gazeta) | L, preço da Botânica ($0,20) |
|---|---|---|---|
| Comprando os intermediários | -$0,640 / -$0,355 / -$0,070 | -$0,390 / -$0,105 / $0,180 | -$0,190 / -$0,005 / $0,180 |
| Produzindo os intermediários | -$1,176 / -$0,864 / -$0,552 | -$0,9255 / -$0,6135 / -$0,3015 | -$0,7255 / -$0,5135 / -$0,3015 |

Num lote só, produzir os intermediários perde porque sobram 3 perfumes, 3 buquês e 3 óleos sem venda.

**Preço da Botânica para o Combo.** A Botânica vende o Combo Botânicos sempre a $0,20 (`housePrices` em `data.js`). O Planejamento e o PDV usam esse preço em todos os cenários. A Economia e a Troca continuam com a faixa da Gazeta ($0,16–$0,20). Com $0,20, 500 Combos (100 lotes) dão:

- **Comprando os intermediários:** -$19,00 / -$0,50 / $18,00. Os intermediários de um lote custam $0,82–$1,19, e o lote vende $1,00.
- **Produzindo os intermediários:** $21,98 / $31,36 / $40,74, com 220 lotes de bancada (100 de combo e 40 de cada intermediário).

## Gazeta Comercial, edição XLIX (anterior)

Registro da edição anterior, substituída pela L.

A edição XLIX (11 de dezembro de 1899) foi transcrita das 16 telas enviadas em 11/12/2026, páginas 1–31 (a página 32 está em branco). É a tabela oficial completa. A barra lateral soma 569 cartões e cada seção bate com o código: Fazendas 66, Botânicos 19, Ateliês 9, Estábulos 9, Hospital 7, Tabacarias 9, Tipografias 17, Fábricas 26, Armazém 29, Armarias 47, Nativos 55, Salões 106 (Cerveja aparece duas vezes na página 18; o catálogo guarda 105), Minérios 13, Coleta 27, Coleta de Fazenda 6, Lenhador 4, Plantação 60 e Venda de Fazenda 60. Cada item alterado traz a faixa da XLIV nos detalhes; os novos têm o selo “Novo”.

**Páginas 1–23 (`gazette.js`).** 411 itens. Mudaram 300 faixas, 31 itens são novos e 79 ficaram iguais (entre eles Mel, Jornal, Pilão, Frasco Vazio, Garrafa de Álcool, Linha de Algodão, todas as Aves e os Lendários). Nenhum item da XLIV saiu.

- **Alta na maioria dos itens:** o ponto médio subiu entre 8% e 17% em 229 das 300 faixas alteradas (mediana: +11,8%). Salões passam de $0,30–$0,35 para $0,34–$0,40. As gemas passam de $2,50–$3,50 para $2,75–$3,85.
- **Quedas, todas em combos:** Combo Botânicos ($0,18–$0,23 → $0,11–$0,15), Combo Tabacaria ($0,39–$0,50 → $0,20–$0,26), Combo Armazém ($0,48–$0,62 → $0,34–$0,45), Combo Armaria ($1,07–$1,25 → $0,70–$0,80), Combo Ateliê ($0,18–$0,22 → $0,14–$0,17) Combo Tipografia ($0,18–$0,25 → $0,16–$0,21) e Combo Fábrica ($0,21–$0,27 → $0,19–$0,27).
- **Faixas que ficaram bem mais largas:** Combo Estábulo ($0,16–$0,22 → $0,64–$1,17), Seringa de Reanimação ($0,08–$0,10 → $0,34–$0,92), Estimulante Equino ($0,09–$0,11 → $0,16–$0,20) e Tônico de Cura Equino ($0,15–$0,17 → $0,23–$0,34).
- **31 novos:** em Fazendas, Capicola Mista, Carne Exótica, Carne Madura, Carne Salgada, Carne Suculenta, Carne de Caça, Carne de Primeira, Carne de Réptil, Carne de Veado, Copa-Lombo, Copa-Lombo Gourmet e seis salames (Bovino, Italiano, Italiano Gourmet, Misto, Suíno e de Javali); em Ateliês, as Bolsas de Caça, de Ervas, de Recursos e de Roupas; em Hospital, Adrenalina; em Tabacarias, Fumo de Mascar; em Nativos, Chifre de Antílope, Erva de Cura, Garra Pequena, Gordura Animal, Pele de Cobra, Pena de Ave Grande, Pena de Ave Pequena (saíra na atualização de 27/10/2026) e Veneno de Cobra.
- **Mudança de seção:** Tronco de Madeira sai de Lenhador e entra em Fábricas, com o lote de 100 a $0,77–$0,90 (antes $0,70–$0,82).
- A edição grafa “Garrafa de Alcool”, “Saca”, “Oleo de Girassol” e “Oleo de Milho”; os nomes da casa foram mantidos e a busca encontra as duas grafias.

**Páginas 23–31 (`county-prices.js`).** Preços por lote, como impressos:

- **Plantação:** de $0,45–$0,50 para $0,47–$0,53 o lote de 100; Cannabis, Coca e Papoula-do-ópio de $0,22–$0,25 para $0,23–$0,27. Novo: Oleandro.
- **Venda de Fazenda:** de $0,60–$0,70 para $0,67–$0,79; as três exceções de $0,30–$0,35 para $0,34–$0,39. Novo: Oleandro.
- **Coleta:** sementes a $0,25–$0,28; Tomilho, Húmus e Graveto a $0,24–$0,28; Rosa (coleta) a $0,16–$0,22; Minhoca Viva a $1,65–$2,20; Chifre de Cariacu a $15,00–$18,00; Couro de Animal a $0,22–$5,50; Garrafa de Água a $2,10–$4,20. **Banha passa a lote de 10**, a $0,20–$0,30 (antes lote de 100 a $0,22–$0,25). Seiva fica igual. Novos: Erva-amarga e Boleto ($0,24–$0,28) e Ginseng Americano ($0,47–$0,53).
- **Coleta de Fazenda:** Esterco $0,25–$0,28, Lã $1,01–$1,34, Mocotó $0,11–$0,23 (lote de 20), Ovo $0,56–$0,90 (lote de 50). Entram Leite ($0,44–$0,66) e Mel ($0,44–$0,55), em lote de 10. Como os dois já têm cotação da Gazeta, ficam como “Leite (fazenda)” e “Mel (fazenda)”, no mesmo padrão de “Rosa (coleta)”. O Mel das receitas continua pela Gazeta ($0,04–$0,05).
- **Lenhador:** Fibra Vegetal $0,24–$0,28, Resina $0,55–$0,77, Tora Ruim $0,20–$0,28, Tora Boa $0,38–$0,55.
- **Minérios:** Cobre $0,24–$0,28, Ferro $0,33–$0,39, Ouro $0,22–$0,33 (lote de 10), Pedra $0,10–$0,13, Prata $0,18–$0,22 (lote de 20), Quartzo $0,33–$0,55, Enxofre $0,44–$0,66. Carvão e Salitre ficam iguais.

**Efeito na produção.** Lucro bruto de um lote (pior caso / mediano / melhor caso), com as plantas compradas na Venda de Fazenda. Valores em dólar com três casas, sem arredondar ao centavo.

| Receita (lote) | XLIV | XLIX | Situação na XLIX |
|---|---|---|---|
| Combo Botânicos (5), comprando os intermediários | -$0,160 / $0,120 / $0,400 | -$0,640 / -$0,355 / -$0,070 | **Prejuízo em todos os cenários** |
| Combo Botânicos (5), produzindo os intermediários | -$0,735 / -$0,413 / -$0,090 | -$1,176 / -$0,864 / -$0,552 | **Prejuízo em todos os cenários** |
| Buquê de Rosas, de Lavanda ou de Girassóis (1) | -$0,090 / $0,005 / $0,100 | -$0,077 / $0,031 / $0,139 | Prejuízo no pior caso; margem pequena |
| Ervas para Defumação (5) | -$0,015 / $0,063 / $0,140 | -$0,049 / $0,066 / $0,180 | Prejuízo no pior caso |
| Ervas Medicinais (5) | -$0,015 / $0,058 / $0,130 | -$0,039 / $0,041 / $0,120 | Prejuízo no pior caso |
| Ervas Aromáticas (5) | $0,028 / $0,108 / $0,189 | -$0,003 / $0,114 / $0,231 | Prejuízo no pior caso |
| Buquê de Flores (5) | -$0,010 / $0,180 / $0,370 | $0,013 / $0,231 / $0,449 | Lucro |
| Perfume (5) | $0,050 / $0,215 / $0,380 | $0,051 / $0,252 / $0,453 | Lucro |
| Óleo de Girassol (5) | $0,065 / $0,243 / $0,420 | $0,111 / $0,314 / $0,517 | Lucro |
| Perfume Silvestre ou de Lavanda (1) | $0,040 / $0,125 / $0,210 | $0,061 / $0,157 / $0,253 | Lucro |
| Minhocário (1) | $0,350 / $0,521 / $0,691 | $0,439 / $0,645 / $0,850 | Lucro |
| Fertilizante (50) | $0,365 / $0,630 / $0,894 | $0,356 / $0,621 / $0,887 | Lucro |
| Ramalhete Silvestre (10) | $0,084 / $0,135 / $0,186 | $0,081 / $0,133 / $0,184 | Lucro |
| Semente Melhorada (100) | $0,115 / $0,237 / $0,358 | $0,092 / $0,224 / $0,356 | Lucro |

O Combo Botânicos é o único item com prejuízo mesmo no mediano: vende a $0,11–$0,15 por unidade, menos do que custam os dois perfumes, os dois buquês, os dois óleos e a caixa que leva. Vender os intermediários separados rende mais do que montar o combo.

## Gazeta Comercial, edição XLIV (registro)

Registro da edição que a XLIX substituiu.

A edição XLIV (6 de novembro de 1899) foi transcrita das 29 páginas enviadas em 06/11/2026 (a página 30 está em branco). É a tabela oficial completa: os itens que não constam dela foram removidos. A barra lateral da Gazeta soma 531 cartões e cada seção bate com o código; Salões tem 106 cartões porque Cerveja aparece duas vezes na página 16, e o catálogo guarda 105. Cada item alterado traz a faixa anterior nos detalhes; os novos têm o selo “Novo”.

**Páginas 1–21 (`gazette.js`).** Mudaram 31 faixas, por unidade. A marca * indica faixa anterior vinda da atualização de 27/10/2026; as demais vêm da edição XLII.

| Item | Seção | Antes | XLIV |
|---|---|---|---|
| Chocolate | Fazendas | $0,04–$0,06 | $0,05–$0,07 |
| Geléia de Pimenta | Fazendas | $0,04–$0,06 | $0,05–$0,07 |
| Iogurte | Fazendas | $0,06–$0,08 | $0,09–$0,11 |
| Queijo | Fazendas | $0,07–$0,09 | $0,10–$0,12 |
| Linha de Algodão | Ateliês | $0,03–$0,05 | $0,04–$0,06 |
| Ração de Cavalo | Estábulos | $0,10–$0,13 | $0,12–$0,14 |
| Tônico de Cura Equino | Estábulos | $0,11–$0,13 | $0,15–$0,17 |
| Bala de Mel | Tabacarias | $0,06–$0,08* | $0,07–$0,09 |
| Caixa de Cigarros | Tabacarias | $0,53–$0,68* | $0,68–$0,88 |
| Charuto | Tabacarias | $0,18–$0,22* | $0,22–$0,28 |
| Combo Tabacaria | Tabacarias | $0,22–$0,29* | $0,39–$0,50 |
| Fósforo | Tabacarias | $0,07–$0,09 | $0,10–$0,13 |
| Goma de Tabaco | Tabacarias | $0,07–$0,09 | $0,09–$0,12 |
| Isqueiro | Tabacarias | $0,18–$0,23* | $0,26–$0,34 |
| Jornal | Tipografias | $0,14–$0,17 | $1,30–$1,50 |
| Cantil Vazio | Armazém | $0,45–$0,58* | $0,70–$0,90 |
| Combo Armazém | Armazém | $0,29–$0,40 | $0,48–$0,62 |
| Kit de Reparo de Arma | Armarias (antes Armazém) | $0,16–$0,20 | $0,20–$0,25 |
| Caixa de Munição Espingarda (N) | Armarias | $0,55–$0,60 | $0,65–$0,70 |
| Caixa de Munição Pistola (E) | Armarias | $0,55–$0,60 | $0,68–$0,73 |
| Caixa de Munição Pistola (N) | Armarias | $0,35–$0,40 | $0,40–$0,45 |
| Caixa de Munição Repetidora (E) | Armarias | $0,80–$0,85 | $0,98–$1,03 |
| Caixa de Munição Repetidora (N) | Armarias | $0,55–$0,60 | $0,68–$0,73 |
| Caixa de Munição Revólver (E) | Armarias | $0,50–$0,55 | $0,63–$0,68 |
| Caixa de Munição Revólver (N) | Armarias | $0,35–$0,40 | $0,43–$0,48 |
| Caixa de Munição Rifle (E) | Armarias | $0,70–$0,75 | $0,83–$0,88 |
| Caixa de Munição Rifle (N) | Armarias | $0,42–$0,47 | $0,48–$0,53 |
| Caixa de Munição Rifle de Caça… | Armarias | $0,60–$0,65 | $0,67–$0,72 |
| Caixa de Munição Rifle de Elefante… | Armarias | $1,20–$1,30 | $1,47–$1,57 |
| Combo Armaria | Armarias | $0,66–$0,77 | $1,07–$1,25 |
| Flecha (N) | Nativos | $0,11–$0,14 | $0,50–$0,75 |

- **Novos:** Cruza de Cavalos (por cruza), Estábulos, $20,00–$30,00; Moedor Fixo, Fábricas, $6,00–$8,40; Rede de Pesca Grande, Armazém, $0,40–$0,50; Tocha, Nativos, $2,00–$4,00.
- **Removido:** Flecha de Rastreio.
- **Renomeado:** Carne de Galinha passa a Carne de Ave, com a mesma faixa ($0,04–$0,06). A busca encontra os dois nomes, e uma venda salva no PDV com o nome antigo passa ao novo.
- **Mudança de seção:** Kit de Reparo de Arma e Lanterna saem de Armazém para Armarias. A Lanterna estava em Armazém por orientação do usuário, porque a atualização de 27/10/2026 não dava a seção; a XLIV a põe em Armarias, com a mesma faixa ($8,00–$9,50).
- Os demais itens das páginas 1–21 têm a mesma faixa de antes, inclusive os da atualização de 27/10/2026 que não estão na tabela acima (Vela e Martelo de Reparo).

**Páginas 21–29 (`county-prices.js`).** Preços por lote, como impressos:

- **Plantação:** 56 das 59 plantas passam de $0,22–$0,25 para $0,45–$0,50 o lote de 100. Cannabis, Coca e Papoula-do-ópio continuam a $0,22–$0,25.
- **Venda de Fazenda:** as mesmas 56 passam de $0,30–$0,35 para $0,60–$0,70 o lote de 100; as três exceções continuam a $0,30–$0,35.
- **Ovo** (Coleta de Fazenda) passa a lote de 50 a $0,50–$0,80; antes, lote de 20 a $0,10–$0,20.
- **Coleta** ganha Semente de Tabaco, a $0,22–$0,25 o lote de 100.
- A XLIV lista só Café (grão). O “Café” da planilha do condado, que convivia com Café (grão), foi removido.
- Minérios, Lenhador e as demais faixas de Coleta e Coleta de Fazenda foram confirmados.

**Efeito na produção.** O planejamento compra as plantas na Venda de Fazenda, então o custo sobe nas receitas com plantas. Lucro bruto de um lote (pior caso / mediano / melhor caso):

| Receita (lote) | Antes | XLIV |
|---|---|---|
| Perfume (5) | $0,085 / $0,247 / $0,410 | $0,050 / $0,215 / $0,380 |
| Óleo de Girassol (5) | $0,083 / $0,259 / $0,435 | $0,065 / $0,242 / $0,420 |
| Ervas para Defumação (5) | $0,037 / $0,111 / $0,185 | -$0,015 / $0,063 / $0,140 |
| Ervas Aromáticas (5) | $0,063 / $0,141 / $0,219 | $0,028 / $0,108 / $0,189 |
| Ervas Medicinais (5) | $0,037 / $0,106 / $0,175 | -$0,015 / $0,058 / $0,130 |
| Buquê de Flores (5) | $0,145 / $0,328 / $0,510 | -$0,010 / $0,180 / $0,370 |
| Perfume Silvestre ou de Lavanda (1) | $0,075 / $0,158 / $0,240 | $0,040 / $0,125 / $0,210 |
| Buquê de Rosas, Lavanda ou Girassóis (1) | $0,045 / $0,133 / $0,220 | -$0,090 / $0,005 / $0,100 |
| Ramalhete Silvestre (10) | $0,090 / $0,141 / $0,192 | $0,084 / $0,135 / $0,186 |

Combo Botânicos (compra os intermediários prontos), Fertilizante, Minhocário e Semente Melhorada não mudam. Valores em dólar com três casas, sem arredondar ao centavo.

## Gazeta Comercial, edição XLII

Registro de edição anterior, substituída pela XLIV.

A edição XLII (25 de outubro de 1899) foi transcrita das 29 páginas enviadas (a página 30 está em branco).

- **Páginas 1–21** estão em `gazette.js`: 374 itens (376 depois da atualização de 27/10/2026), sendo 60 novos e 106 com faixa diferente da edição XLI. Salões passaram a $0,30–$0,35. Minérios ganharam Diamante, Esmeralda, Rubi e Safira ($2,50–$3,50 por unidade) e Enxofre ($0,40–$0,60 o lote de 100). Rainha Mansa, Rainha Selvagem e Ramalhete Silvestre passaram de Armazém para Botânicos. Cerveja aparece duas vezes na página 16, com a mesma faixa, e foi consolidada. Os nomes das receitas foram mantidos: “Saca Vazia” (na edição: “Saca”) e “Garrafa de Álcool” (na edição: “Garrafa de Alcool”); a busca encontra as duas grafias. Tônico Cura Equino passou a Tônico de Cura Equino.
- **Páginas 20–29** (Minérios, Coleta, Coleta de Fazenda, Lenhador, Plantação e Venda de Fazenda) republicam a planilha do condado. `county-prices.js` mantém a planilha original (`spreadsheetRows`, conferida com os arquivos de `data/`) e aplica a XLII: Tronco de Madeira sobe de $0,18–$0,26 para $0,70–$0,82 o lote; entram Tora Ruim, Tora Boa, Enxofre, as quatro gemas, Tomilho, Minhoca Viva, oito sementes de Coleta, Café (grão) e Ameixa-do-riacho (plantação e venda). As demais faixas foram confirmadas.

**Mel** ($0,04 a $0,05 por unidade, Gazeta) e **Tomilho** ($0,22 a $0,25 o lote de 100, Coleta) passaram a ter cotação. Os custos de Óleo de Girassol e Ervas Aromáticas ficam completos na calculadora principal.

Na XLII, o selo “Novo” e as notas com a faixa anterior marcavam o que a XLII trouxe; desde a XLIV, marcam o que a XLIV trouxe. A edição XLII era a tabela oficial completa, então os itens que não constavam nela foram removidos, por orientação do usuário: Polpa de Manga, cinco Pacotes de Semente, Essência de Fertilidade, Tocha e Tomahawk (edição XLI), e Ayuhasca, Peyote, Leite de Fazenda Coleta e Carne de Peixe de Coleta (planilha do condado). Leite e Carne de Peixe continuam no catálogo pela cotação da Gazeta ($0,04–$0,06 e $0,07–$0,11). A planilha original segue íntegra em `data/` e em `spreadsheetRows`.


## Atualização de preços da Gazeta (27/10/2026)

Substituída pela edição XLIV, que traz todos esses itens; a tabela da XLIV mostra o que mudou. Registro: preços enviados pelo usuário em 27/10/2026, sem número de edição; os demais itens seguiam a edição XLII.

| Item | Seção | Edição XLII | Atualização |
|---|---|---|---|
| Vela | Armazém | $0,19–$0,21 | $0,22–$0,28 |
| Bala de Mel | Tabacarias | $0,05–$0,07 | $0,06–$0,08 |
| Caixa de Cigarros | Tabacarias | $0,60–$0,70 | $0,53–$0,68 |
| Charuto | Tabacarias | $0,14–$0,17 | $0,18–$0,22 |
| Combo Tabacaria | Tabacarias | $0,17–$0,22 | $0,22–$0,29 |
| Isqueiro | Tabacarias | $0,25–$0,35 | $0,18–$0,23 |
| Cantil Vazio | Armazém | — | $0,45–$0,58 |
| Lanterna | Armazém | — | $8,00–$9,50 |
| Martelo de Reparo | Armazém | — | $0,16–$0,20 |
| Pena de Ave Pequena | Armazém | $0,02 | removida |

A atualização não informava a seção dos três itens novos; por orientação do usuário, eles ficaram em Armazém (a XLIV pôs a Lanterna em Armarias). A mensagem chama o combo de “Combo de Tabacaria”; o item mantém o nome “Combo Tabacaria”, como os outros combos, e a busca encontra as duas formas. Fósforo, Goma de Tabaco e Tabaco Curado não constavam da atualização e mantiveram a faixa da edição XLII. Por orientação do usuário, os itens da atualização não tiveram selo “Novo” nem nota com a faixa anterior; esta tabela é o registro da mudança.

## Receitas do livro da Botica

Além das oito receitas originais, conferidas com o livro, entram oito receitas:

| Receita | Rende / lote | Tempo | Ingredientes |
|---|---|---|---|
| Perfume Silvestre | 3 | 22 s | Papoula-da-pradaria 10, Milefólio 10, Garrafa de Álcool 2, Frasco Vazio 2, Cera de Abelha 2 |
| Perfume de Lavanda | 3 | 22 s | Lavanda 20, Garrafa de Álcool 2, Frasco Vazio 2, Cera de Abelha 2 |
| Buquê de Rosas | 2 | 25 s | Rosa 30, Linha de Algodão 3 |
| Buquê de Lavanda | 2 | 25 s | Lavanda 30, Linha de Algodão 3 |
| Buquê de Girassóis | 2 | 25 s | Girassol 30, Linha de Algodão 3 |
| Minhocário | 1 | 38 s | Madeira Beneficiada 4, Fibra Vegetal 4, Pregos 3 |
| Ramalhete Silvestre | 10 | 30 s (a conferir) | Rosa 1, Girassol 1, Fibra Vegetal 1 |
| Semente Melhorada | 100 | 30 s (a conferir) | Semente Selecionada 100, Embalagem de Papel 2, Húmus 10 |

O livro chama o perfume de “Perfume Floral (Silvestre)”; a calculadora usa o nome da Gazeta, “Perfume Silvestre”, para ligar o preço de venda. As Sementes Melhoradas (de Milho, de Cana, de Pimenta e demais variedades) têm a mesma receita e entram como uma só, “Semente Melhorada”, com a faixa da Gazeta. Conforme confirmado pelo usuário, as duas sementes são cotadas por lote de 100: Semente Melhorada a $0,40–$0,60 o lote ($0,004–$0,006 por unidade) e Semente Selecionada a $1,00 o lote de 1.000 ($0,001 por unidade). Na edição XLIX, cada lote de 100 sementes melhoradas custa $0,244–$0,308 em ingredientes e vende $0,40–$0,60: lucro bruto de $0,092 (pior caso), $0,224 (mediano) e $0,356 (melhor caso).

Valores negativos aparecem com o sinal antes do símbolo: -$1,20.

## Auditoria (25/10/2026)

Revisão das duas calculadoras, com cada problema reproduzido antes da correção:

1. Compostos pedidos diretamente e consumidos pelo Combo saíam em lotes separados (um lote e 30 s a mais, até +$0,52 de custo). Agora dividem os lotes.
2. Ao voltar pelo histórico do navegador, o cenário marcado não era o aplicado aos valores. As duas páginas passam a ler o cenário marcado.
3. Em telas abaixo de 1100 px, Tab no último produto prendia o foco. Agora segue para “Ver lotes e tempo”.
4. Na calculadora de compras, “Rosa” + Enter escolhia “Buquê de Rosas”. O nome exato vem primeiro, depois os que começam com o termo.
5. Lucro calculado em ponto flutuante podia mostrar “$0,00” em vermelho para um prejuízo de meio centavo. A subtração passa a ser feita em inteiros e o arredondamento segue o valor decimal.
6. Remover uma linha ou “usar cenário” perdia o foco do teclado. O foco vai para o controle correspondente.
7. Um preço digitado no formulário era trocado ao mudar o cenário. Agora é mantido, como as linhas ajustadas.

## Custo, faturamento e lucro bruto

O quadro de resultado cruza os três cenários de venda (linhas, com o faturamento) com os três cenários de custo de produção (colunas, com o custo no cabeçalho). Cada célula é faturamento − custo daquela combinação, calculada em inteiros. As três células em destaque são os cenários usados no resto da página: venda mínima com custo máximo (pior caso), medianos e venda máxima com custo mínimo (melhor caso). A linha do cenário selecionado fica sombreada.

## Interface compacta

- **Planejamento:**
  - O seletor de cenário fica no cabeçalho.
  - A lista de produtos tem linhas mais baixas e o filtro “Só preenchidos”, salvo no navegador, que mostra só o que tem quantidade. O Tab e o Enter pulam os produtos ocultos.
  - O rodapé da produção mostra unidades, lotes e o tempo de bancada.
  - O resultado abre com o resumo do cenário selecionado (custo de produção, faturamento e lucro bruto) e segue com a grade venda × custo. Os custos não aparecem mais duplicados.
- **Economia:**
  - A coluna “Situação” saiu. Os selos “Novo” e “Sugerido” aparecem ao lado da origem.
  - O filtro “Novidades” mostra só os itens novos da edição vigente. A L não trouxe nenhum.
  - As linhas são mais baixas: 10 itens por página em 1366×768.
- Validado sem rolagem da página em 1280×720, 1366×768, 1920×1080, 800×900 e 375×812.

## PDV (experimental)

`/pdv/` é um ponto de venda para registrar uma venda rápido, como no caixa de mercado. Fica em uma tela; no celular, abas alternam Produtos e Venda.

- **Produtos em blocos** grandes, com ícone e cor por seção. Os ícones são desenhos SVG próprios (`pdv/icons.js`), no mesmo traço e iguais em qualquer aparelho: cada produto da Botica tem o seu (frasco de perfume na cor da essência, buquês com a flor de cada tipo, minhocário, pacote de semente), plantas comuns também, e as demais seções usam o ícone da seção. A aba ⭐ Botica traz os 16 produtos da casa; as demais abas trazem cada seção da Gazeta e todos os itens. Cada bloco mostra o preço por unidade e o do lote de 100.
- **Um toque adiciona.** “Toque soma” define quanto cada toque acrescenta: +1, +10 ou +100. O mesmo produto acumula na mesma linha.
- **Busca de caixa:** digite `10*rosa`, `10x rosa` ou `10 rosa` e aperte Enter para lançar 10 Rosas. O nome exato vem primeiro; Esc limpa.
- **Venda:** − e + por linha, quantidade e preço editáveis (o preço editado fica como “ajustado” e não muda com o cenário), remover e o mesmo seletor Mínimo / Mediano / Máximo.
- **Total e troco:** o total exato é somado em inteiros e cobrado arredondado ao centavo (meio centavo para cima; o valor exato aparece abaixo quando difere). “Recebido” calcula o troco ou quanto falta.
- **Fechamento:** “Copiar comprovante” gera o texto da venda. “Concluir venda” limpa a venda e oferece “Desfazer”. A venda em andamento fica salva no navegador. Ao reabrir o PDV, as linhas salvas passam aos preços atuais do catálogo, como depois de uma atualização da Gazeta; uma linha com preço ajustado mantém o valor digitado.

- **Sem rolagem:** a grade de produtos é paginada (‹ › e Page Up/Down) e o número de blocos por página se ajusta à tela. As abas de seção ficam visíveis quando cabem em até duas linhas; senão, Botica e Todos continuam como abas e as demais seções vão para um seletor. Só a lista da venda rola quando tem muitas linhas.
- **Tamanho grande:** blocos largos com ícone de 38 px, nomes em 15 px, preços em 17 px, botões de toque de 40–44 px e total em 46 px.
- **Lotes:** quando a quantidade forma lote, a linha mostra o selo (“1 lote de 100”, “2 lotes de 100 + 30 un.”, “1 lote de 1.000”), e o mesmo texto vai para a mensagem e para o comprovante.
- **Concluir venda** registra o valor cobrado na mensagem, libera o caixa e permite desfazer.

A lógica testável está em `pdv/pdv-core.js` (`pdv.test.cjs`). O workflow do GitHub Pages publica a pasta `pdv/`.

## Troca (experimental)

`/troca/` calcula trocas entre itens pelo preço mínimo de cada um: quanto de um item vale uma quantidade de outro, como Esterco por Fertilizante (4 = 1) ou Húmus por Semente Melhorada (5 = 3). Usa o catálogo completo (`buildPriceCatalog()`), com o Esterco e os itens de fazenda; os preços de venda da fazenda aparecem como “(venda)”.

- Digite a quantidade em qualquer lado: a página calcula o outro, mostra a proporção, o valor de cada lado e a sobra.
- Quando a conta não fecha, o que a Botânica entrega arredonda para baixo e o que recebe, para cima. A sobra fica com a Botânica.
- “Copiar resumo” gera o texto da troca.

A conta está em `troca/troca-core.js`, em centésimos de centavo inteiros. O workflow do GitHub Pages publica a pasta `troca/`.

## Potrinho

`/potrinho/` traz os Termos de Serviço e a Política de Privacidade do Potrinho, o bot de Discord da Botânica. O bot linka `potrinho/termos.html` e `potrinho/privacidade.html`. O workflow publica a pasta `potrinho/`.
