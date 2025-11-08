const socket = io();

const productList = document.getElementById('productList');
const productForm = document.getElementById('productForm');

socket.on('connect', () => {
  console.log('Socket conectado', socket.id);
});

socket.on('updateProducts', (products) => {
  renderProducts(products);
});

function renderProducts(products) {
  if (!productList) return;
  productList.innerHTML = '';
  products.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${p.title} - $${p.price}
      <button class="delete-btn" data-title="${p.title}">Eliminar</button>
    `;
    productList.appendChild(li);
  });
}

// enviar nuevo producto
productForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(productForm);
  const product = {
    title: fd.get('title'),
    price: fd.get('price')
  };
  socket.emit('newProduct', product);
  productForm.reset();
});

// delegación para eliminar
productList?.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const title = e.target.dataset.title;
    socket.emit('deleteProduct', title);
  }
});
