
// ======================================
// PREZZED JUICERY - WEBSITE JAVASCRIPT
// ======================================

// Sample product data for this academic project.
// Prices and product details are illustrative.

const products = [
  {
    id: 1,
    name: "Sunshine Squeeze",
    description: "Orange · Carrot · Ginger",
    price: 149,
    category: "juice",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Green Glow",
    description: "Spinach · Apple · Lime",
    price: 179,
    category: "juice",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Berry Bliss",
    description: "Strawberry · Blueberry · Banana",
    price: 199,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Tropical Twist",
    description: "Pineapple · Mango · Orange",
    price: 169,
    category: "juice",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Pink Paradise",
    description: "Strawberry · Banana · Milk",
    price: 189,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Mango Magic",
    description: "Mango · Yogurt · Honey",
    price: 179,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Citrus Cleanse",
    description: "Lemon · Orange · Mint",
    price: 159,
    category: "wellness",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Beet Balance",
    description: "Beetroot · Apple · Lemon",
    price: 169,
    category: "wellness",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 9,
    name: "Avocado Dream",
    description: "Avocado · Banana · Milk",
    price: 199,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 10,
    name: "Watermelon Splash",
    description: "Watermelon · Lime · Mint",
    price: 139,
    category: "juice",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 11,
    name: "Golden Glow",
    description: "Pineapple · Ginger · Lemon",
    price: 179,
    category: "wellness",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 12,
    name: "Choco Banana",
    description: "Banana · Cocoa · Milk",
    price: 189,
    category: "smoothie",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=700&q=85"
  }
];

// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");

    menuToggle.textContent =
      navLinks.classList.contains("open") ? "×" : "☰";
  });
}

// ======================================
// MENU DISPLAY
// ======================================

const menuProducts = document.getElementById("menu-products");

function displayProducts(category = "all", searchText = "") {
  if (!menuProducts) return;

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      category === "all" || product.category === category;

    const searchContent =
      (product.name + " " + product.description).toLowerCase();

    const matchesSearch =
      searchContent.includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    menuProducts.innerHTML =
      '<p class="empty-cart">No products found. Try another search.</p>';
    return;
  }

  menuProducts.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
        <span class="product-tag">${product.category.toUpperCase()}</span>
      </div>

      <div class="product-info">
        <div>
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <button class="add-to-cart" data-add="${product.id}">
            Add to bag +
          </button>
        </div>

        <strong>₹${product.price}</strong>
      </div>
    </article>
  `).join("");
}

// Display all products when the menu page opens.
displayProducts();

// ======================================
// PRODUCT FILTERS
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    const selectedCategory = button.dataset.filter;
    const searchText = document.getElementById("menu-search")?.value || "";

    displayProducts(selectedCategory, searchText);
  });
});

// ======================================
// PRODUCT SEARCH
// ======================================

const searchInput = document.getElementById("menu-search");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const activeFilter =
      document.querySelector(".filter-btn.active")?.dataset.filter || "all";

    displayProducts(activeFilter, searchInput.value);
  });
}

// ======================================
// SHOPPING CART
// ======================================

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("prezzedCart")) || [];
} catch (error) {
  cart = [];
}

const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItems = document.querySelector(".cart-items");

function saveCart() {
  localStorage.setItem("prezzedCart", JSON.stringify(cart));
}

function updateCart() {
  const cartCount = document.querySelectorAll(".cart-count");

  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.forEach(count => {
    count.textContent = totalQuantity;
  });

  if (!cartItems) return;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is looking a little empty.</p>';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} each</p>

          <div class="quantity-controls">
            <button data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-increase="${item.id}" aria-label="Increase quantity">+</button>
          </div>

          <button class="remove-item" data-remove="${item.id}">
            Remove
          </button>
        </div>

        <strong>₹${item.price * item.quantity}</strong>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalElement = document.querySelector(".cart-total strong");

  if (totalElement) {
    totalElement.textContent = "₹" + total;
  }

  saveCart();
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
  openCart();
}

function changeQuantity(productId, amount) {
  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }

  updateCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
}

function openCart() {
  cartDrawer?.classList.add("open");
  cartOverlay?.classList.add("open");
}

function closeCart() {
  cartDrawer?.classList.remove("open");
  cartOverlay?.classList.remove("open");
}

// Open cart button.
document.querySelectorAll("[data-cart-open]").forEach(button => {
  button.addEventListener("click", openCart);
});

// Close cart button.
document.querySelectorAll(".cart-close").forEach(button => {
  button.addEventListener("click", closeCart);
});

// Click outside the cart to close it.
cartOverlay?.addEventListener("click", closeCart);

// ======================================
// CART BUTTON EVENTS
// ======================================

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));
  }

  if (increaseButton) {
    changeQuantity(Number(increaseButton.dataset.increase), 1);
  }

  if (decreaseButton) {
    changeQuantity(Number(decreaseButton.dataset.decrease), -1);
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }
});

// ======================================
// DEMO CHECKOUT
// ======================================

const checkoutButton = document.querySelector(".checkout-button");

if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your bag is empty. Add a product first!");
      return;
    }

    const orderDetails = cart.map(item =>
      `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
    );

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderText =
      "PREZZED JUICERY - DEMO ORDER\n\n" +
      orderDetails.join("\n") +
      "\n\nTotal: ₹" + total +
      "\n\nThis is an academic demonstration only.";

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(orderText)
        .then(() => {
          alert("Demo order summary copied!");
        })
        .catch(() => {
          alert(orderText);
        });
    } else {
      alert(orderText);
    }
  });
}

// ======================================
// CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("form-feedback");

    if (!name || !email || !subject || !message) {
      feedback.textContent = "Please fill in all the fields.";
      return;
    }

    feedback.textContent =
      "Thank you, " + name +
      "! Your demo form was validated successfully. No message was sent.";

    contactForm.reset();
  });
}

// ======================================
// INITIALISE CART ON EVERY PAGE
// ======================================

updateCart();
