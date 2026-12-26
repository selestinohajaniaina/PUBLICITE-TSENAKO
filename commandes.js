const orderDemo = document.querySelector('#order-demo');
const currentOrder = orderDemo.innerHTML;
const orders = [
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
const ariary = amount => `${formatNumber.format(amount)}&nbsp;Ar`;
const orderTotal = order => order.lines.reduce((total, [, quantity, price]) => total + quantity * price, 0);

function showHistory() {
  orderDemo.innerHTML = `<section class="order-panel order-history">
    <div class="order-row"><h2>Historique</h2><button type="button" data-view="current">Retour</button></div>
    ${orders.map((order, index) => `<button type="button" class="order-row" data-order="${index}">
      <span>#${order.reference}<small>${order.date}</small></span>
      <strong>${ariary(orderTotal(order))}</strong>
    </button>`).join('')}
  </section>`;
}

function showInvoice(order) {
  orderDemo.innerHTML = `<article class="order-panel">
    <header><h2>Facture</h2><small>#${order.reference}<br>${order.date}</small></header>
    <table class="order-invoice">
      <thead><tr><th scope="col">Produit</th><th scope="col">Qté</th><th scope="col">Prix unitaire</th><th scope="col">Sous-total</th></tr></thead>
      <tbody>${order.lines.map(([name, quantity, price]) => `<tr>
        <th scope="row">${name}</th><td>${quantity}</td><td>${ariary(price)}</td><td>${ariary(quantity * price)}</td>
      </tr>`).join('')}</tbody>
      <tfoot><tr><th scope="row" colspan="3">Total</th><td><strong>${ariary(orderTotal(order))}</strong></td></tr></tfoot>
    </table>
    <button type="button" data-view="current">Nouvelle commande</button>
    <button type="button" data-view="history">Retour</button>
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
