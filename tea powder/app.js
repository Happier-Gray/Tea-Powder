const products = [
  {
    id: "assam",
    name: "Assam Breakfast Tea",
    emoji: "🍵",
    description: "A bold, malty black tea—perfect for a bright start to the day.",
    sizes: [
      { label: "100 g pouch", price: 80 },
      { label: "250 g pouch", price: 170 },
      { label: "500 g pouch", price: 300 }
    ]
  },
  {
    id: "darjeeling",
    name: "Darjeeling Tea Powder",
    emoji: "🫖",
    description: "A fragrant, light-bodied tea with a smooth and delicate finish.",
    sizes: [
      { label: "50 g pouch", price: 90 },
      { label: "100 g pouch", price: 180 },
      { label: "200 g pouch", price: 350 }
    ]
  },
  {
    id: "masala",
    name: "Masala Chai Blend",
    emoji: "🌿",
    description: "A warming blend of black tea and aromatic chai spices.",
    sizes: [
      { label: "100 g pouch", price: 100 },
      { label: "250 g pouch", price: 210 },
      { label: "500 g pouch", price: 400 }
    ]
  },
  {
    id: "green",
    name: "Green Tea Powder",
    emoji: "🍃",
    description: "A fresh, mellow green tea for a soothing everyday cup.",
    sizes: [
      { label: "50 g pouch", price: 110 },
      { label: "100 g pouch", price: 190 },
      { label: "200 g pouch", price: 350 }
    ]
  },
  {
    id: "earl-grey",
    name: "Earl Grey Tea",
    emoji: "☕",
    description: "A classic black tea scented with bright bergamot.",
    sizes: [
      { label: "100 g pouch", price: 90 },
      { label: "250 g pouch", price: 190 },
      { label: "500 g pouch", price: 340 }
    ]
  },
  {
    id: "herbal",
    name: "Mint Herbal Tea",
    emoji: "🌱",
    description: "A refreshing, caffeine-free herbal blend with a cool mint taste.",
    sizes: [
      { label: "50 g pouch", price: 70 },
      { label: "100 g pouch", price: 120 },
      { label: "200 g pouch", price: 220 }
    ]
  }
];

const productList = document.querySelector("#product-list");

if (productList) {
  productList.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${product.emoji}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <a class="product-link" href="product.html?id=${encodeURIComponent(product.id)}">
          View sizes · From ₹${Math.min(...product.sizes.map((size) => size.price))}
        </a>
      </div>
    </article>
  `).join("");
}

const productDetail = document.querySelector("#product-detail");

if (productDetail) {
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = products.find((item) => item.id === productId);

  if (!product) {
    productDetail.innerHTML = `
      <h1>Product not found</h1>
      <p>Sorry, that product isn’t available.</p>
    `;
  } else {
    productDetail.innerHTML = `
      <article class="detail-card">
        <div class="detail-art" aria-hidden="true">${product.emoji}</div>
        <div>
          <p class="eyebrow">Tea Powder selection</p>
          <h1>${product.name}</h1>
          <p class="detail-description">${product.description}</p>
          <label for="size">Choose a size</label>
          <select id="size">
            ${product.sizes.map((size, index) => `
              <option value="${index}">${size.label} — ₹${size.price}</option>
            `).join("")}
          </select>
          <p class="price" id="price">₹${product.sizes[0].price}</p>
          <button class="button" id="add-to-cart" type="button">Add to cart</button>
        </div>
      </article>
    `;

    const sizeSelect = document.querySelector("#size");
    const price = document.querySelector("#price");

    sizeSelect.addEventListener("change", () => {
      price.textContent = `₹${product.sizes[sizeSelect.value].price}`;
    });

    document.querySelector("#add-to-cart").addEventListener("click", () => {
      const selectedSize = product.sizes[sizeSelect.value];
      alert(`${product.name} (${selectedSize.label}) added to your cart.`);
    });
  }
}