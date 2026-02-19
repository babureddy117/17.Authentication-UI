// Check auth
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    window.location.href = 'auth.html';
}

document.getElementById('userName').textContent = `Hi, ${currentUser.name}`;

// Products data
const products = [
    { id: 1, name: 'Wireless Headphones', price: 79.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
    { id: 2, name: 'Smart Watch', price: 199.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { id: 3, name: 'Laptop Backpack', price: 49.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
    { id: 4, name: 'Cotton T-Shirt', price: 24.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
    { id: 5, name: 'Bluetooth Speaker', price: 59.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400' },
    { id: 6, name: 'Denim Jacket', price: 89.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400' },
    { id: 7, name: 'Sunglasses', price: 39.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
    { id: 8, name: 'Running Shoes', price: 119.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { id: 9, name: 'Wireless Mouse', price: 29.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400' },
    { id: 10, name: 'Leather Wallet', price: 34.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400' },
    { id: 11, name: 'Hoodie', price: 54.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400' },
    { id: 12, name: 'Phone Case', price: 19.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400' },
    { id: 13, name: 'Mechanical Keyboard', price: 149.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400' },
    { id: 14, name: 'Yoga Mat', price: 29.99, category: 'accessories', image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400' },
    { id: 15, name: 'Winter Coat', price: 159.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400' }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let filteredProducts = [...products];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceSort = document.getElementById('priceSort');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const productCount = document.getElementById('productCount');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const themeToggle = document.getElementById('themeToggle');
const logoutBtn = document.getElementById('logoutBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');

// Initialize
renderProducts();
updateCart();
loadTheme();

// Event listeners
searchInput.addEventListener('input', applyFilters);
categoryFilter.addEventListener('change', applyFilters);
priceSort.addEventListener('change', applyFilters);
priceRange.addEventListener('input', (e) => {
    priceValue.textContent = e.target.value;
    applyFilters();
});
cartBtn.addEventListener('click', () => cartSidebar.classList.add('active'));
closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));
themeToggle.addEventListener('click', toggleTheme);
logoutBtn.addEventListener('click', logout);
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

// Render products
function renderProducts() {
    productsGrid.innerHTML = filteredProducts.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}" class="product-image">
            <span class="product-category">${p.category}</span>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-price">$${p.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join('');
    
    productCount.textContent = `Showing ${filteredProducts.length} products`;
}

// Apply filters
function applyFilters() {
    filteredProducts = products.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchInput.value.toLowerCase());
        const matchCategory = categoryFilter.value === 'all' || p.category === categoryFilter.value;
        const matchPrice = p.price <= parseFloat(priceRange.value);
        return matchSearch && matchCategory && matchPrice;
    });
    
    // Sort
    if (priceSort.value === 'low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (priceSort.value === 'high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    renderProducts();
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCart();
    showToast(`${product.name} added to cart!`);
}

// Update cart
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        cartTotal.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Update quantity
function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            saveCart();
            updateCart();
        }
    }
}

// Remove item
function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCart();
}

// Clear cart
function clearCart() {
    if (confirm('Clear all items?')) {
        cart = [];
        saveCart();
        updateCart();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    alert('Order placed successfully!');
    cart = [];
    saveCart();
    updateCart();
    cartSidebar.classList.remove('active');
}

// Save cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Theme toggle
function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', newTheme);
}

function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}
