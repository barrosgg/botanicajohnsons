// Conta da troca: quanto de um item vale uma quantidade de outro, pelo preço mínimo de cada um.
// Preços em centésimos de centavo por unidade (inteiros): a tabela do condado chega a quatro casas de dólar,
// então a conta fica exata, sem sobras de ponto flutuante.
const TradeCore = (() => {
  const SCALE = 100;                 // 1 centavo = 100 centésimos de centavo
  const MAX_QUANTITY = 10000000;

  const unitPrice = item => Math.round(item.min * SCALE);
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

  // Proporção mais simples: "give" unidades do que recebemos valem "take" unidades do que entregamos.
  function ratio(give, take) {
    const a = unitPrice(give), b = unitPrice(take), g = gcd(a, b);
    return {give: b / g, take: a / g};
  }

  // from = 'give': sabemos quanto recebemos; entregamos o que cabe no valor (arredonda para baixo).
  // from = 'take': sabemos quanto entregamos; recebemos o que cobre o valor (arredonda para cima).
  // rest = diferença de valor a favor da Botânica, em centésimos de centavo.
  function trade(give, take, quantity, from = 'give') {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new Error(`Informe uma quantidade inteira de 1 a ${MAX_QUANTITY.toLocaleString('pt-BR')}.`);
    }
    const a = unitPrice(give), b = unitPrice(take);
    if (!(a > 0) || !(b > 0)) throw new Error('Item sem preço mínimo na tabela.');
    if (from === 'take') {
      const takeValue = quantity * b, giveQty = Math.ceil(takeValue / a);
      return {giveQty, takeQty: quantity, giveValue: giveQty * a, takeValue, rest: giveQty * a - takeValue};
    }
    const giveValue = quantity * a, takeQty = Math.floor(giveValue / b);
    return {giveQty: quantity, takeQty, giveValue, takeValue: takeQty * b, rest: giveValue - takeQty * b};
  }

  const money = value => '$' + (value / (SCALE * 100)).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 4});
  const count = n => n.toLocaleString('pt-BR');

  return {SCALE, MAX_QUANTITY, unitPrice, ratio, trade, money, count};
})();

if (typeof module !== 'undefined') module.exports = TradeCore;
