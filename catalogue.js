/* Catalogue fictif. Les miniatures, prix et promotions servent uniquement à l’affiche. */
const catalogue = [
  { id: 'pommes', name: 'Pommes rouges', category: 'Fruits et légumes', unit: '1 kg', price: 8500, stock: 24 },
  { id: 'bananes', name: 'Bananes mûres', category: 'Fruits et légumes', unit: '1 kg', price: 3200, stock: 38, promotion: 2800 },
  { id: 'oranges', name: 'Oranges douces', category: 'Fruits et légumes', unit: '1 kg', price: 4800, stock: 21 },
  { id: 'tomates', name: 'Tomates grappes', category: 'Fruits et légumes', unit: '1 kg', price: 3600, stock: 18 },
  { id: 'pommes-de-terre', name: 'Pommes de terre', category: 'Fruits et légumes', unit: '1 kg', price: 3000, stock: 45 },
  { id: 'eau', name: 'Eau minérale', category: 'Boissons', unit: '1,5 L', price: 2200, stock: 48 },
  { id: 'jus', name: 'Jus d’orange', category: 'Boissons', unit: '1 L', price: 7200, stock: 20 },
  { id: 'coca', name: 'Coca-Cola Original', category: 'Boissons', unit: '33 cl', price: 3500, stock: 42 },
  { id: 'fanta', name: 'Fanta Orange', category: 'Boissons', unit: '33 cl', price: 3500, stock: 33 },
  { id: 'riz', name: 'Riz blanc local', category: 'Épicerie sèche', unit: '1 kg', price: 3700, stock: 65 },
  { id: 'huile', name: 'Huile de tournesol', category: 'Épicerie sèche', unit: '1 L', price: 11500, stock: 28 },
  { id: 'sucre', name: 'Sucre blanc', category: 'Épicerie sèche', unit: '1 kg', price: 5400, stock: 35 },
  { id: 'farine', name: 'Farine de blé', category: 'Épicerie sèche', unit: '1 kg', price: 4200, stock: 32 },
  { id: 'pates', name: 'Spaghetti de blé dur', category: 'Épicerie sèche', unit: '500 g', price: 4600, stock: 24 },
  { id: 'lait', name: 'Lait entier UHT', category: 'Produits laitiers', unit: '1 L', price: 7800, stock: 19 },
  { id: 'yaourt', name: 'Yaourt nature', category: 'Produits laitiers', unit: '125 g', price: 1600, stock: 36 },
  { id: 'fromage', name: 'Emmental', category: 'Produits laitiers', unit: '200 g', price: 13500, stock: 11 },
  { id: 'savon', name: 'Savon de ménage', category: 'Entretien', unit: '250 g', price: 2800, stock: 41 },
  { id: 'lessive', name: 'Lessive en poudre', category: 'Entretien', unit: '500 g', price: 6900, stock: 23 },
  { id: 'vaisselle', name: 'Liquide vaisselle citron', category: 'Entretien', unit: '500 ml', price: 4600, stock: 25 },
  { id: 'biscuits', name: 'Biscuits pur beurre', category: 'Produits du quotidien', unit: '150 g', price: 3500, stock: 29 },
  { id: 'cafe', name: 'Café moulu de Madagascar', category: 'Produits du quotidien', unit: '250 g', price: 12500, stock: 14 },
  { id: 'the', name: 'Thé noir', category: 'Produits du quotidien', unit: '25 sachets', price: 5600, stock: 16 },
  { id: 'sardines', name: 'Sardines à l’huile', category: 'Produits du quotidien', unit: '125 g', price: 4900, stock: 31 },
  { id: 'conserve', name: 'Tomates pelées', category: 'Produits du quotidien', unit: '400 g', price: 6300, stock: 22 },
];

const ar = value => new Intl.NumberFormat('fr-MG').format(value) + ' Ar';

function productCard(product) {
  return `<article class="product">
    <img src="assets/produits/${product.id}.webp" alt="" width="180" height="155">
    <div class="product__detail">
      <div class="product__meta">${product.category} · ${product.unit}</div>
      <b class="product__name">${product.name}</b>
      <div class="product__bottom"><span class="stock">${product.stock} en stock</span><strong>${ar(product.price)}</strong></div>
    </div>
  </article>`;
}

const featured = ['pommes', 'coca', 'riz', 'huile', 'lait', 'biscuits'];
document.querySelector('#products')?.insertAdjacentHTML(
  'beforeend', featured.map(id => productCard(catalogue.find(product => product.id === id))).join('')
);
const demo = document.querySelector('#catalogue-complet');
if (demo) demo.insertAdjacentHTML('beforeend', catalogue.map(product => `
  <div class="demo-item">${productCard(product)}
    ${product.promotion ? `<p>Promotion fictive · ${ar(product.promotion)}</p>` : ''}
  </div>`).join(''));
