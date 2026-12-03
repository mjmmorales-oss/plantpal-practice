document.addEventListener("DOMContentLoaded", () => {
  const TAX_RATE = 0.12;

  // Mock product catalog across gardening categories + fresh foods (Wikimedia Commons open-source images)
  const products = [
    // Fertilizer
    {
      id: 1,
      name: "Organic All-Purpose Fertilizer",
      price: 14.5,
      category: "Fertilizer",
      stock: 8,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Compost_site_germany.JPG/330px-Compost_site_germany.JPG",
    },
    {
      id: 2,
      name: "Liquid Orchid Plant Food",
      price: 11.0,
      category: "Fertilizer",
      stock: 5,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Plant_Orchid_Cymbidium_aloifolium_P1110661_05_-_cropped.jpg/330px-Plant_Orchid_Cymbidium_aloifolium_P1110661_05_-_cropped.jpg",
    },
    {
      id: 3,
      name: "Rich Vermicompost Soil Blend",
      price: 13.0,
      category: "Fertilizer",
      stock: 9,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Lombri-compostage.JPG/330px-Lombri-compostage.JPG",
    },

    // Pots
    {
      id: 4,
      name: "Terracotta Planter (6 in)",
      price: 8.75,
      category: "Pots",
      stock: 12,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/%22Meillandine%22_Rose_in_clay_pot.jpg/330px-%22Meillandine%22_Rose_in_clay_pot.jpg",
    },
    {
      id: 5,
      name: "Ceramic Self-Watering Pot",
      price: 19.5,
      category: "Pots",
      stock: 4,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Orkide_i_finstua_mot_vest.jpg/330px-Orkide_i_finstua_mot_vest.jpg",
    },
    {
      id: 6,
      name: "Hanging Garden Basket",
      price: 15.25,
      category: "Pots",
      stock: 6,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/A_hanging_basket_at_the_Golden_Jubilee%2C_Yarn_-_geograph.org.uk_-_3534348.jpg/330px-A_hanging_basket_at_the_Golden_Jubilee%2C_Yarn_-_geograph.org.uk_-_3534348.jpg",
    },

    // Tools
    {
      id: 7,
      name: "Stainless Pruning Shears",
      price: 16.0,
      category: "Tools",
      stock: 6,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Secateur_ouvert.jpg/330px-Secateur_ouvert.jpg",
    },
    {
      id: 8,
      name: "Hand Trowel & Cultivator",
      price: 12.25,
      category: "Tools",
      stock: 7,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Masons_trowel.jpg/330px-Masons_trowel.jpg",
    },
    {
      id: 9,
      name: "Galvanized Metal Watering Can",
      price: 21.0,
      category: "Tools",
      stock: 5,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/MetalwateringcansDec08.jpg/330px-MetalwateringcansDec08.jpg",
    },

    // Seeds
    {
      id: 10,
      name: "Heirloom Basil Seed Pack",
      price: 3.5,
      category: "Seeds",
      stock: 15,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Ocimum_basilicum_8zz.jpg/330px-Ocimum_basilicum_8zz.jpg",
    },
    {
      id: 11,
      name: "Cherry Tomato Seed Pack",
      price: 4.0,
      category: "Seeds",
      stock: 10,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Tomates_cerises_Luc_Viatour.jpg/330px-Tomates_cerises_Luc_Viatour.jpg",
    },
    {
      id: 12,
      name: "Giant Sunflower Seed Pack",
      price: 3.75,
      category: "Seeds",
      stock: 14,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Sunflower_Seeds_Kaldari.jpg/330px-Sunflower_Seeds_Kaldari.jpg",
    },

    // Foods (farm-fresh produce & pantry items)
    {
      id: 13,
      name: "Fresh Strawberries (250g)",
      price: 5.5,
      category: "Foods",
      stock: 12,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg/330px-Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg",
    },
    {
      id: 14,
      name: "Ripe Hass Avocados (2 pc)",
      price: 4.75,
      category: "Foods",
      stock: 10,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Persea_americana_fruit_2.JPG/330px-Persea_americana_fruit_2.JPG",
    },
    {
      id: 15,
      name: "Raw Wildflower Honey (300g)",
      price: 9.5,
      category: "Foods",
      stock: 7,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Runny_hunny.jpg/330px-Runny_hunny.jpg",
    },
    {
      id: 16,
      name: "Artisan Sourdough Loaf",
      price: 6.25,
      category: "Foods",
      stock: 6,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Sourdough_Bread_Loaf.jpg/330px-Sourdough_Bread_Loaf.jpg",
    },
    {
      id: 17,
      name: "Organic Fresh Lemons (4 pc)",
      price: 3.25,
      category: "Foods",
      stock: 18,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/P1030323.JPG/330px-P1030323.JPG",
    },
    {
      id: 18,
      name: "Garden Mixed Salad Bowl",
      price: 7.0,
      category: "Foods",
      stock: 8,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Salad_platter.jpg/330px-Salad_platter.jpg",
    },
    {
      id: 19,
      name: "Fresh Blueberries (200g)",
      price: 5.75,
      category: "Foods",
      stock: 11,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Blueberries.jpg/330px-Blueberries.jpg",
    },
    {
      id: 20,
      name: "Roasted Coffee Beans (250g)",
      price: 12.5,
      category: "Foods",
      stock: 9,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Roasted_coffee_beans.jpg/330px-Roasted_coffee_beans.jpg",
    },
    {
      id: 21,
      name: "Organic Carrots Bunch",
      price: 3.0,
      category: "Foods",
      stock: 16,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Vegetable-Carrot-Bundle-wStalks.jpg/330px-Vegetable-Carrot-Bundle-wStalks.jpg",
    },
    {
      id: 22,
      name: "Ceremonial Matcha Powder (50g)",
      price: 14.0,
      category: "Foods",
      stock: 5,
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Matcha_Scoop.jpg/330px-Matcha_Scoop.jpg",
    },
  ];

  // In-memory state
  let activeCategory = "All";
  let searchQuery = "";
  let cart = []; // [{ productId, qty }]

  // DOM references
  const cartBadge = document.getElementById("cart-badge");
  const searchInput = document.getElementById("search-input");
  const categoryPills = document.getElementById("category-pills");
  const productGrid = document.getElementById("product-grid");
  const emptyProducts = document.getElementById("empty-products");
  const orderItems = document.getElementById("order-items");
  const emptyCart = document.getElementById("empty-cart");
  const subtotalAmount = document.getElementById("subtotal-amount");
  const taxAmount = document.getElementById("tax-amount");
  const totalAmount = document.getElementById("total-amount");
  const checkoutBtn = document.getElementById("checkout-btn");
  const checkoutMessage = document.getElementById("checkout-message");

  function formatCurrency(value) {
    return `$${value.toFixed(2)}`;
  }

  function getProductById(id) {
    return products.find((p) => p.id === id);
  }

  function getCartQty(productId) {
    const item = cart.find((c) => c.productId === productId);
    return item ? item.qty : 0;
  }

  function addToCart(productId) {
    const product = getProductById(productId);
    if (!product || product.stock <= 0) return;

    const existing = cart.find((item) => item.productId === productId);
    const currentQty = existing ? existing.qty : 0;

    if (currentQty >= product.stock) return;

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId, qty: 1 });
    }

    hideCheckoutMessage();
    render();
  }

  function updateCartQty(productId, delta) {
    const product = getProductById(productId);
    const index = cart.findIndex((item) => item.productId === productId);
    if (index === -1 || !product) return;

    const nextQty = cart[index].qty + delta;

    if (nextQty <= 0) {
      cart.splice(index, 1);
    } else if (nextQty <= product.stock) {
      cart[index].qty = nextQty;
    }

    hideCheckoutMessage();
    render();
  }

  function hideCheckoutMessage() {
    checkoutMessage.hidden = true;
    checkoutMessage.textContent = "";
  }

  function handleCheckout() {
    if (cart.length === 0) return;

    let itemCount = 0;
    let subtotal = 0;

    cart.forEach((item) => {
      const product = getProductById(item.productId);
      if (product) {
        product.stock = Math.max(0, product.stock - item.qty);
        itemCount += item.qty;
        subtotal += product.price * item.qty;
      }
    });

    const total = subtotal * (1 + TAX_RATE);
    cart = [];

    render();
    checkoutMessage.textContent = `Sale completed! ${itemCount} item(s) checked out for ${formatCurrency(total)}.`;
    checkoutMessage.hidden = false;
  }

  function renderProducts() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    if (filtered.length === 0) {
      emptyProducts.hidden = false;
      return;
    }

    emptyProducts.hidden = true;

    filtered.forEach((product) => {
      const inCartQty = getCartQty(product.id);
      const isOutOfStock = product.stock <= 0;
      const isMaxInCart = inCartQty >= product.stock;

      const card = document.createElement("article");
      card.className = `product-card${isOutOfStock ? " out-of-stock" : ""}`;

      const stockLabel = isOutOfStock ? "Out of stock" : `Stock: ${product.stock}`;
      const stockClass = isOutOfStock || product.stock <= 2 ? "product-stock low" : "product-stock";

      card.innerHTML = `
        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
            onerror="this.parentElement.textContent='${product.category}'"
          >
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <span class="${stockClass}">${stockLabel}</span>
          <div class="product-footer">
            <span class="product-price">${formatCurrency(product.price)}</span>
            <button
              type="button"
              class="add-btn"
              data-product-id="${product.id}"
              aria-label="Add ${product.name} to cart"
              ${isOutOfStock || isMaxInCart ? "disabled" : ""}
            >+</button>
          </div>
        </div>
      `;

      productGrid.appendChild(card);
    });
  }

  function renderOrder() {
    orderItems.innerHTML = "";

    let totalItems = 0;
    let subtotal = 0;

    if (cart.length === 0) {
      emptyCart.hidden = false;
    } else {
      emptyCart.hidden = true;

      cart.forEach((item) => {
        const product = getProductById(item.productId);
        if (!product) return;

        const lineTotal = product.price * item.qty;
        totalItems += item.qty;
        subtotal += lineTotal;

        const row = document.createElement("div");
        row.className = "order-item";

        row.innerHTML = `
          <span class="order-item-name">${product.name}</span>
          <div class="qty-stepper">
            <button
              type="button"
              class="qty-btn"
              data-action="decrease"
              data-product-id="${product.id}"
              aria-label="Decrease quantity of ${product.name}"
            >-</button>
            <span class="qty-value">${item.qty}</span>
            <button
              type="button"
              class="qty-btn"
              data-action="increase"
              data-product-id="${product.id}"
              aria-label="Increase quantity of ${product.name}"
              ${item.qty >= product.stock ? "disabled" : ""}
            >+</button>
          </div>
          <span class="order-item-price">${formatCurrency(lineTotal)}</span>
        `;

        orderItems.appendChild(row);
      });
    }

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    cartBadge.textContent = `CART (${totalItems})`;
    subtotalAmount.textContent = formatCurrency(subtotal);
    taxAmount.textContent = formatCurrency(tax);
    totalAmount.textContent = formatCurrency(total);

    checkoutBtn.textContent = `Checkout (${formatCurrency(total)})`;
    checkoutBtn.disabled = cart.length === 0;
  }

  function render() {
    renderProducts();
    renderOrder();
  }

  // Event listeners
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });

  categoryPills.addEventListener("click", (event) => {
    const pill = event.target.closest(".pill");
    if (!pill) return;

    activeCategory = pill.dataset.category;
    categoryPills.querySelectorAll(".pill").forEach((btn) => {
      const isActive = btn === pill;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    renderProducts();
  });

  productGrid.addEventListener("click", (event) => {
    const btn = event.target.closest(".add-btn");
    if (!btn || btn.disabled) return;
    addToCart(Number(btn.dataset.productId));
  });

  orderItems.addEventListener("click", (event) => {
    const btn = event.target.closest(".qty-btn");
    if (!btn || btn.disabled) return;

    const productId = Number(btn.dataset.productId);
    const delta = btn.dataset.action === "increase" ? 1 : -1;
    updateCartQty(productId, delta);
  });

  checkoutBtn.addEventListener("click", handleCheckout);

  // Initial render
  render();
});
