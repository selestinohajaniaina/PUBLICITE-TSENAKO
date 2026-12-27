const orderDemo = document.querySelector('#order-demo');
const currentOrder = orderDemo.innerHTML;
const customHistory = document.querySelector('#order-history-data');
const orders = customHistory ? JSON.parse(customHistory.textContent) : [
  {
    reference: 'AC10DE72BF439805',
    date: '24/12/2026 09:15',
    lines: [['Farine de blé', 2, 3600], ['Œufs', 6, 700], ['Sucre blanc', 1, 4500]],
  },
  {
    reference: '5AB04F231D9C768E',
    date: '24/12/2026 08:42',
    lines: [['Riz blanc', 3, 3600], ['Huile de soja', 1, 8500]],
  },
  {
    reference: 'CF5631A2BA90ED14',
    date: '23/12/2026 16:28',
    lines: [['Lait entier', 2, 5600], ['Biscuits', 3, 1400]],
  },
];

const formatNumber = new Intl.NumberFormat('fr');
const malagasy = document.documentElement.lang === 'mg';
const malagasyLabels = {
  'Historique': 'Kaomandy voatahiry',
  'Retour': 'Hiverina',
  'Facture': 'Faktiora',
  'Produit': 'Entana',
  'Qté': 'Isa',
  'Prix unitaire': 'Vidin’ny iray',
  'Sous-total': 'Zana-tambany',
  'Total': 'Fitambarany',
  'Nouvelle commande': 'Kaomandy vaovao',
  'Farine de blé': 'Lafarinina varimbazaha',
  'Œufs': 'Atody',
  'Sucre blanc': 'Siramamy fotsy',
  'Riz blanc': 'Vary fotsy',
  'Huile de soja': 'Menaka soja',
  'Lait entier': 'Ronono manontolo',
  'Biscuits': 'Biskoitra',
};
const label = text => malagasy ? malagasyLabels[text] : text;
const ariary = amount => `${formatNumber.format(amount)}&nbsp;Ar`;
const orderTotal = order => order.lines.reduce((total, [, quantity, price]) => total + quantity * price, 0);

function showHistory() {
  orderDemo.innerHTML = `<section class="order-panel order-history">
    <div class="order-row"><h2>${label('Historique')}</h2><button type="button" data-view="current">${label('Retour')}</button></div>
    ${orders.map((order, index) => `<button type="button" class="order-row" data-order="${index}">
      <span>#${order.reference}<small>${order.date}</small></span>
      <strong>${ariary(orderTotal(order))}</strong>
    </button>`).join('')}
  </section>`;
}

function showInvoice(order) {
  orderDemo.innerHTML = `<article class="order-panel">
    <header><h2>${label('Facture')}</h2><small>#${order.reference}<br>${order.date}</small></header>
    <table class="order-invoice">
      <thead><tr><th scope="col">${label('Produit')}</th><th scope="col">${label('Qté')}</th><th scope="col">${label('Prix unitaire')}</th><th scope="col">${label('Sous-total')}</th></tr></thead>
      <tbody>${order.lines.map(([name, quantity, price]) => `<tr>
        <th scope="row">${label(name)}</th><td>${quantity}</td><td>${ariary(price)}</td><td>${ariary(quantity * price)}</td>
      </tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row" colspan="3">${label('Total')}</th><td><strong>${ariary(orderTotal(order))}</strong></td></tr></tfoot>
    </table>
    <button type="button" data-view="current">${label('Nouvelle commande')}</button>
    <button type="button" data-view="history">${label('Retour')}</button>
  </article>`;
}

orderDemo.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.view === 'history') showHistory();
  if (button.dataset.view === 'current') orderDemo.innerHTML = currentOrder;
  if (button.dataset.order !== undefined) showInvoice(orders[Number(button.dataset.order)]);

  orderDemo.scrollTop = 0;
  orderDemo.querySelector('button')?.focus();
});
