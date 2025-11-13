// Product data
const products = [
  {
    id: 1,
    title: "iPhone 14 Pro Max",
    price: 1099.0,
    category: "electronics",
    image:
      "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.5,
    reviews: 2341,
    description:
      "The latest iPhone with advanced camera system and A16 Bionic chip. Features a 6.7-inch Super Retina XDR display with ProMotion technology.",
  },
  {
    id: 2,
    title: "MacBook Air M2",
    price: 1199.0,
    category: "electronics",
    image:
      "https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.8,
    reviews: 1876,
    description:
      "Ultra-thin laptop with M2 chip, 13.6-inch Liquid Retina display, and up to 24 hours of battery life.",
  },
  {
    id: 3,
    title: "Nike Air Max 270",
    price: 150.0,
    category: "fashion",
    image:
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.3,
    reviews: 892,
    description:
      "Comfortable running shoes with Air Max technology for superior cushioning and style.",
  },
  {
    id: 4,
    title: "Levi's 501 Jeans",
    price: 89.99,
    category: "fashion",
    image:
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.2,
    reviews: 1234,
    description:
      "Classic straight-leg jeans made from premium denim with authentic Levi's styling.",
  },
  {
    id: 5,
    title: "Coffee Maker Deluxe",
    price: 79.99,
    category: "home",
    image:
      "https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.4,
    reviews: 567,
    description:
      "12-cup programmable coffee maker with auto-shutdown and brew strength control.",
  },
  {
    id: 6,
    title: "Modern Table Lamp",
    price: 45.99,
    category: "home",
    image:
      "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.1,
    reviews: 234,
    description:
      "Stylish LED table lamp with adjustable brightness and modern minimalist design.",
  },
  {
    id: 7,
    title: "The Great Gatsby",
    price: 12.99,
    category: "books",
    image:
      "https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.6,
    reviews: 3421,
    description:
      "Classic American novel by F. Scott Fitzgerald, a masterpiece of American literature.",
  },
  {
    id: 8,
    title: "JavaScript: The Good Parts",
    price: 29.99,
    category: "books",
    image:
      "https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.4,
    reviews: 876,
    description:
      "Essential guide to JavaScript programming by Douglas Crockford, perfect for developers.",
  },
  {
    id: 9,
    title: "Samsung 4K Smart TV",
    price: 599.99,
    category: "electronics",
    image:
      "https://images.pexels.com/photos/1444416/pexels-photo-1444416.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.7,
    reviews: 1543,
    description:
      "55-inch 4K Ultra HD Smart TV with HDR, built-in streaming apps, and voice control.",
  },
  {
    id: 10,
    title: "Adidas Hoodie",
    price: 65.0,
    category: "fashion",
    image:
      "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.0,
    reviews: 445,
    description:
      "Comfortable cotton hoodie with iconic Adidas logo, perfect for casual wear.",
  },
  {
    id: 11,
    title: "Plant Pot Set",
    price: 34.99,
    category: "home",
    image:
      "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.3,
    reviews: 189,
    description:
      "Set of 3 ceramic plant pots with drainage holes, perfect for indoor plants.",
  },
  {
    id: 12,
    title: "Learn Python Programming",
    price: 24.99,
    category: "books",
    image:
      "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=300",
    rating: 4.5,
    reviews: 672,
    description:
      "Comprehensive Python programming guide for beginners and intermediate developers.",
  },
];

// Shopping cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DOM elements
const productGrid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const categoryCards = document.querySelectorAll(".category-card");
const accountBtn = document.getElementById("accountBtn");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const productModal = document.getElementById("productModal");
const closeProduct = document.getElementById("closeProduct");

// Initialize app
document.addEventListener("DOMContentLoaded", function () {
  displayProducts(products);
  updateCartUI();
  setupEventListeners();
});

// Event listeners
function setupEventListeners() {
  // Cart functionality
  cartBtn.addEventListener("click", toggleCart);
  closeCart.addEventListener("click", toggleCart);

  // Search functionality
  searchInput.addEventListener("input", handleSearch);
  document.querySelector(".search-btn").addEventListener("click", handleSearch);

  // Filter functionality
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", handleFilter);
  });

  // Category cards
  categoryCards.forEach((card) => {
    card.addEventListener("click", function () {
      const category = this.dataset.category;
      filterProducts(category);
      document.querySelector(`[data-filter="${category}"]`).click();
    });
  });

  // Account/Login modal
  accountBtn.addEventListener("click", () => toggleModal(loginModal));
  closeLogin.addEventListener("click", () => toggleModal(loginModal));

  // Product modal
  closeProduct.addEventListener("click", () => toggleModal(productModal));

  // Overlay clicks
  overlay.addEventListener("click", function () {
    toggleCart();
    toggleModal(loginModal);
    toggleModal(productModal);
  });

  // Close modals with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      toggleCart();
      toggleModal(loginModal);
      toggleModal(productModal);
    }
  });
}

// Display products
function displayProducts(productsToShow) {
  productGrid.innerHTML = "";

  if (productsToShow.length === 0) {
    productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
    return;
  }

  productsToShow.forEach((product) => {
    const productCard = createProductCard(product);
    productGrid.appendChild(productCard);
  });

  // Add animation class
  productGrid.classList.add("fade-in");
  setTimeout(() => productGrid.classList.remove("fade-in"), 500);
}

// Create product card
function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
        <img src="${product.image}" alt="${
    product.title
  }" class="product-image" onclick="showProductDetail(${product.id})">
        <div class="product-info">
            <h3 class="product-title" onclick="showProductDetail(${
              product.id
            })">${product.title}</h3>
            <div class="product-rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart" onclick="addToCart(${
              product.id
            })">Add to Cart</button>
        </div>
    `;
  return card;
}

// Generate star rating
function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += "★";
  }

  if (halfStar) {
    stars += "☆";
  }

  return stars;
}

// Add to cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();

  // Show success animation
  const event = new CustomEvent("itemAdded");
  document.dispatchEvent(event);
}

// Update cart UI
function updateCartUI() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some products to get started</p>
            </div>
        `;
    cartTotal.textContent = "0.00";
    return;
  }

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    const cartItem = createCartItem(item);
    cartItems.appendChild(cartItem);
  });

  cartTotal.textContent = total.toFixed(2);
}

// Create cart item
function createCartItem(item) {
  const cartItem = document.createElement("div");
  cartItem.className = "cart-item";
  cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="cart-item-image">
        <div class="cart-item-info">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="changeQuantity(${
                  item.id
                }, -1)">−</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="changeQuantity(${
                  item.id
                }, 1)">+</button>
            </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${
          item.id
        })">🗑️</button>
    `;
  return cartItem;
}

// Change quantity
function changeQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartUI();
    }
  }
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// Toggle cart sidebar
function toggleCart() {
  const isActive = cartSidebar.classList.contains("active");

  if (isActive) {
    cartSidebar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  } else {
    cartSidebar.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
    cartSidebar.classList.add("slide-in-right");
    setTimeout(() => cartSidebar.classList.remove("slide-in-right"), 300);
  }
}

// Handle search
function handleSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    displayProducts(products);
    return;
  }

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm)
  );

  displayProducts(filteredProducts);
}

// Handle filter
function handleFilter(e) {
  const filter = e.target.dataset.filter;

  // Update active filter button
  filterBtns.forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");

  filterProducts(filter);
}

// Filter products
function filterProducts(filter) {
  let filteredProducts;

  if (filter === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(
      (product) => product.category === filter
    );
  }

  displayProducts(filteredProducts);
}

// Toggle modal
function toggleModal(modal) {
  if (modal.classList.contains("active")) {
    modal.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  } else {
    modal.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

// Show product detail
function showProductDetail(productId) {
  const product = products.find((p) => p.id === productId);
  const productDetailContent = document.getElementById("productDetailContent");

  productDetailContent.innerHTML = `
        <div class="product-detail-content">
            <div class="product-detail-image-container">
                <img src="${product.image}" alt="${
    product.title
  }" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <h2>${product.title}</h2>
                <div class="product-detail-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${
                      product.reviews
                    } reviews)</span>
                </div>
                <div class="product-detail-price">$${product.price.toFixed(
                  2
                )}</div>
                <p class="product-detail-description">${product.description}</p>
                <div class="product-detail-buttons">
                    <button class="add-to-cart" onclick="addToCart(${
                      product.id
                    }); toggleModal(productModal)">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

  toggleModal(productModal);
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add loading animation for images
document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1";
    });
  });
});

// Add item added animation
document.addEventListener("itemAdded", function () {
  cartBtn.classList.add("bounce");
  setTimeout(() => cartBtn.classList.remove("bounce"), 600);
});

// Add CSS for bounce animation
const style = document.createElement("style");
style.textContent = `
    .bounce {
        animation: bounce 0.6s ease-in-out;
    }
    
    @keyframes bounce {
        0%, 20%, 60%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        80% {
            transform: translateY(-5px);
        }
    }
`;
document.head.appendChild(style);

// Handle form submissions
document.addEventListener("submit", function (e) {
  e.preventDefault();

  if (e.target.classList.contains("login-form")) {
    // Handle login
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password) {
      alert("Login functionality would be implemented here");
      toggleModal(loginModal);
    }
  }
});

// Add keyboard navigation
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.classList.contains("product-card")) {
    e.target.click();
  }
});

// Update page title with cart count
function updatePageTitle() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.title =
    count > 0
      ? `(${count}) AmazonClone - Online Shopping`
      : "AmazonClone - Online Shopping";
}

// Call updatePageTitle whenever cart updates
const originalUpdateCartUI = updateCartUI;
updateCartUI = function () {
  originalUpdateCartUI();
  updatePageTitle();
};
