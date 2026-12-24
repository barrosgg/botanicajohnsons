// Tela da calculadora de troca. A conta fica em troca-core.js; aqui só lemos os campos e mostramos o resultado.
(() => {
  const {trade, ratio, unitPrice, money, count, MAX_QUANTITY} = TradeCore;
  const $ = id => document.getElementById(id);
  const norm = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

  // Catálogo completo (inclui o que vem da fazenda, como o Esterco). "(v)" é o preço de venda da fazenda.
  const catalog = buildPriceCatalog()
    .filter(item => item.status === 'listed' && unitPrice(item) > 0)
    .map(item => ({...item, label: item.name.replace(/ \(v\)$/, ' (venda)')}))
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'));
  const byLabel = new Map(catalog.map(item => [norm(item.label), item]));
  $('items').append(...catalog.map(item => Object.assign(document.createElement('option'), {value: item.label})));

  const find = text => {
    const key = norm(text);
    if (!key) return null;
    if (byLabel.has(key)) return byLabel.get(key);
    const matches = catalog.filter(item => norm(item.label).startsWith(key));
    return matches.length === 1 ? matches[0] : null;
  };
  const readQuantity = text => {
    const digits = text.replace(/[.\s]/g, '');
    return /^\d+$/.test(digits) ? Number(digits) : NaN;
  };
  const priceLine = item => {
    const unit = unitPrice(item);
    const lot = item.lotSize > 1 ? ` · ${money(unit * item.lotSize)} a cada ${count(item.lotSize)}` : '';
    return `Mínimo: <strong>${money(unit)}</strong> por unidade${lot}`;
  };
  const error = (el, text) => { el.innerHTML = `<span class="erro">${text}</span>`; };

  let driver = 'give';   // o campo de quantidade que a pessoa digitou por último

  function render() {
    const give = find($('give-item').value), take = find($('take-item').value);
    for (const [side, item] of [['give', give], ['take', take]]) {
      $(`${side}-item`).setAttribute('aria-invalid', String(!item));
      if (item) $(`${side}-price`).innerHTML = priceLine(item);
      else error($(`${side}-price`), 'Item não encontrado na tabela. Escolha um da lista.');
    }
    const qtyField = $(`${driver}-qty`), otherField = $(`${driver === 'give' ? 'take' : 'give'}-qty`);
    const quantity = readQuantity(qtyField.value);
    qtyField.setAttribute('aria-invalid', String(!(quantity >= 1 && quantity <= MAX_QUANTITY)));
    otherField.setAttribute('aria-invalid', 'false');
    $('copy').disabled = true;
    if (!give || !take) { otherField.value = ''; error($('result'), 'Escolha os dois itens da lista.'); return clearDetails(); }
    let r;
    try { r = trade(give, take, quantity, driver); }
    catch (e) { otherField.value = ''; error($('result'), e.message); return clearDetails(); }
    otherField.value = count(driver === 'give' ? r.takeQty : r.giveQty);
    const p = ratio(give, take);
    $('result').textContent = r.takeQty
      ? `${count(r.giveQty)} ${give.label} = ${count(r.takeQty)} ${take.label}`
      : `${count(r.giveQty)} ${give.label} não chega a 1 ${take.label}`;
    $('ratio').textContent = `${count(p.give)} ${give.label} = ${count(p.take)} ${take.label}`;
    $('values').textContent = `${money(r.giveValue)} recebidos · ${money(r.takeValue)} entregues`;
    $('rest').textContent = r.rest ? `${money(r.rest)}` : 'nenhuma: a conta fecha';
    $('copy').disabled = !r.takeQty;
    current = {give, take, r, p};
  }
  let current = null;
  function clearDetails() {
    current = null;
    for (const id of ['ratio', 'values', 'rest']) $(id).textContent = '—';
  }

  function setPair(giveLabel, takeLabel) {
    $('give-item').value = giveLabel;
    $('take-item').value = takeLabel;
    driver = 'give';
    render();
  }
  function markPair() {
    for (const b of document.querySelectorAll('.pair-buttons button')) {
      b.setAttribute('aria-pressed', String(norm(b.dataset.give) === norm($('give-item').value) && norm(b.dataset.take) === norm($('take-item').value)));
    }
  }

  $('trade').addEventListener('submit', event => event.preventDefault());
  for (const side of ['give', 'take']) {
    $(`${side}-qty`).addEventListener('input', () => { driver = side; render(); });
    $(`${side}-item`).addEventListener('input', () => { render(); markPair(); });
    $(`${side}-item`).addEventListener('change', () => {
      const item = find($(`${side}-item`).value);
      if (item) $(`${side}-item`).value = item.label;
      render(); markPair();
    });
  }
  $('swap').addEventListener('click', () => {
    const give = $('give-item').value, giveQty = $('give-qty').value;
    $('give-item').value = $('take-item').value;
    $('give-qty').value = $('take-qty').value;
    $('take-item').value = give;
    $('take-qty').value = giveQty;
    driver = 'give';
    render(); markPair();
  });
  for (const b of document.querySelectorAll('.pair-buttons button')) {
    b.addEventListener('click', () => { setPair(b.dataset.give, b.dataset.take); markPair(); $('give-qty').focus(); });
  }
  $('copy').addEventListener('click', async () => {
    if (!current) return;
    const {give, take, r, p} = current;
    const text = ['Botânica Johnsons — Troca (preço mínimo, Gazeta Comercial L; Botânicos, LI)', '',
      `Recebemos: ${count(r.giveQty)} ${give.label} (${money(r.giveValue)})`,
      `Entregamos: ${count(r.takeQty)} ${take.label} (${money(r.takeValue)})`,
      `Proporção: ${count(p.give)} ${give.label} = ${count(p.take)} ${take.label}`,
      ...(r.rest ? [`Sobra a favor da Botânica: ${money(r.rest)}`] : [])].join('\n');
    try { await navigator.clipboard.writeText(text); $('status').textContent = 'Resumo copiado.'; }
    catch { $('status').textContent = 'Não consegui copiar. Selecione o resultado e copie à mão.'; }
  });

  render(); markPair();
})();
