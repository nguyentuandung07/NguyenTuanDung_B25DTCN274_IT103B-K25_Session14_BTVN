const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "./img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "./img/giolua.jpg" },
  { id: 3, name: "Cành Đào", price: 500000, img: "./img/canhdao.webp" },
  { id: 4, name: "Mứt Tết", price: 120000, img: "./img/muttet.webp" },
  { id: 5, name: "Lì Xì (Tệp)", price: 20000, img: "./img/lixi.webp" },
  { id: 6, name: "Dưa Hấu", price: 60000, img: "./img/duahau.jpg" },
];

const productListElement = document.querySelector("#product-list");
const btnAddProductElement = document.querySelector("#cart-list");
const totalPriceElement = document.querySelector("#total-price");

let cart = [];

const fomatCurrency = (price) =>
  price.toLocaleString("it-IT", { style: "currency", currency: "VND" });

const renderProducts = (products) => {
  let html = "";
  products.forEach((product) => {
    html += `
    <div class="product-card">
      <img src="${product.img}" alt="Hình ảnh của ${product.name}" />
      <h3>${product.name}</h3>
      <p class="price">${fomatCurrency(product.price)}</p>
      <button class="btn-add" data-id="${product.id}">
        Thêm vào giỏ
      </button>
    </div>`;
  });
  productListElement.innerHTML = html;
  attachAddListeners();
};

const attachAddListeners = () => {
  document.querySelectorAll(".btn-add").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const productId = parseInt(e.target.dataset.id);
      const product = products.find((p) => p.id === productId);
      cart.push(product);
      renderCart();
    });
  });
};

const renderCart = () => {
  if (cart.length === 0) {
    btnAddProductElement.innerHTML = `<li class="empty-msg">Chưa có món nào...</li>`;
    totalPriceElement.innerHTML = fomatCurrency(0);
  } else {
    let html = "";
    cart.forEach((product, index) => {
      html += `
      <li>
        <span class="cart-item-name">${product.name}</span>
        <div>
          <span class="cart-item-price">${fomatCurrency(product.price)}</span>
          <button class="btn-remove" data-index="${index}">X</button>
        </div>
      </li>`;
    });
    btnAddProductElement.innerHTML = html;
    updateTotal();
    attachRemoveListeners();
  }
};

const attachRemoveListeners = () => {
  document.querySelectorAll(".btn-remove").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.target.dataset.index);
      cart.splice(index, 1);
      renderCart();
    });
  });
};

const updateTotal = () => {
  const total = cart.reduce((sum, product) => sum + product.price, 0);
  totalPriceElement.innerHTML = fomatCurrency(total);
};

renderProducts(products);
