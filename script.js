// Sample Products Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        emoji: "🎧",
        description: "High-quality wireless headphones with noise cancellation",
        rating: 4.5,
        specs: "Battery: 30hrs | Bluetooth 5.0 | Active Noise Cancellation"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        emoji: "⌚",
        description: "Advanced fitness tracking and notifications",
        rating: 4.7,
        specs: "1.4\" Display | Heart Rate Monitor | 7-day Battery"
    },
    {
        id: 3,
        name: "Wireless Camera",
        price: 149.99,
        emoji: "📷",
        description: "4K wireless security camera with night vision",
        rating: 4.3,
        specs: "4K Resolution | Night Vision | 128GB Storage"
    },
    {
        id: 4,
        name: "Portable Speaker",
        price: 59.99,
        emoji: "🔊",
        description: "Waterproof portable speaker with 360-degree sound",
        rating: 4.6,
        specs: "Waterproof IPX7 | 12hrs Battery | 360° Sound"
    },
    {
        id: 5,
        name: "USB-C Hub",
        price: 39.99,
        emoji: "🔌",
        description: "Multi-port USB-C hub with charging support",
        rating: 4.4,
        specs: "7 Ports | 100W Charging | 4K Video Support"
    },
    {
        id: 6,
        name: "Laptop Stand",
        price: 49.99,
        emoji: "💻",
        description: "Adjustable aluminum laptop stand for better ergonomics",
        rating: 4.8,
        specs: "Adjustable Height | Aluminum Body | Max 17\" Laptop"
    },
    {
        id: 7,
        name: "Wireless Mouse",
        price: 34.99,
        emoji: "🖱️",
        description: "Ergonomic wireless mouse with precision tracking",
        rating: 4.5,
        specs: "Precision Tracking | 18-month Battery | Comfortable Grip"
    },
    {
        id: 8,
        name: "Mechanical Keyboard",
        price: 89.99,
        emoji: "⌨️",
        description: "RGB mechanical keyboard with blue switches",
        rating: 4.9,
        specs: "Mechanical Switches | RGB Lighting | 87 Keys"
    }
];

// Shopping Cart
let cart = [];
let editingProductId = null;

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const subtotal = document.getElementById('subtotal');
const tax = document.getElementById('tax');
const total = document.getElementById('total');
const checkoutBtn = document.getElementById('checkoutBtn');
const continueShopping = document.getElementById('continueShopping');
const productModal = document.getElementById('productModal');
const closeProductBtn = document.getElementById('closeProductBtn');
const productDetail = document.getElementById('productDetail');
const searchInput = document.getElementById('searchInput');
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const closeAdminBtn = document.getElementById('closeAdminBtn');
const addProductForm = document.getElementById('addProductForm');
const editProductForm = document.getElementById('editProductForm');
const editProductModal = document.getElementById('editProductModal');
const closeEditBtn = document.getElementById('closeEditBtn');
const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
const adminTabContents = document.querySelectorAll('.admin-tab-content');
const productsTableBody = document.getElementById('productsTableBody');

// Initialize App
function init() {
    loadProductsFromLocalStorage();
    renderProducts();
    setupEventListeners();
    loadCartFromLocalStorage();
    renderProductsTable();
}

// Render Products
function renderProducts(productsToRender = products) {
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<div class="no-results">No products found. Try a different search.</div>';
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-view" onclick="showProductDetail(${product.id})">View</button>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Show Product Detail Modal
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    productDetail.innerHTML = `
        <div class="product-detail-image">${product.emoji}</div>
        <div class="product-detail-info">
            <h3>${product.name}</h3>
            <div class="product-detail-rating">★★★★★ (${product.rating} / 5.0)</div>
            <div class="product-detail-price">$${product.price.toFixed(2)}</div>
            <div class="product-detail-description">${product.description}</div>
            <div class="product-detail-specs">
                <p><strong>Specifications:</strong></p>
                <p>${product.specs}</p>
            </div>
            <div class="product-detail-quantity">
                <label for="detailQty">Quantity:</label>
                <input type="number" id="detailQty" min="1" value="1">
            </div>
            <button class="btn-add-to-cart-detail" onclick="addToCartFromDetail(${product.id})">Add to Cart</button>
        </div>
    `;

    productModal.classList.add('show');
}

// Add to Cart from Product Detail
function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('detailQty').value) || 1;
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    updateCart();
    saveCartToLocalStorage();
    
    alert(`${product.name} added to cart!`);
    closeProductModal();
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    saveCartToLocalStorage();
}

// Update Cart Display
function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    renderCartItems();
    calculateTotals();
}

// Render Cart Items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="decreaseQuantity(${item.id})">−</button>
                <input type="number" class="qty-input" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)" min="1">
                <button class="qty-btn" onclick="increaseQuantity(${item.id})">+</button>
            </div>
            <div>${(item.price * item.quantity).toFixed(2)}$</div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Quantity Functions
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += 1;
        updateCart();
        saveCartToLocalStorage();
    }
}

function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            removeFromCart(productId);
            return;
        }
        updateCart();
        saveCartToLocalStorage();
    }
}

function updateQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity) || 1;
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        updateCart();
        saveCartToLocalStorage();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToLocalStorage();
}

// Calculate Totals
function calculateTotals() {
    const subtotalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotalAmount * 0.10;
    const totalAmount = subtotalAmount + taxAmount;

    subtotal.textContent = `$${subtotalAmount.toFixed(2)}`;
    tax.textContent = `$${taxAmount.toFixed(2)}`;
    total.textContent = `$${totalAmount.toFixed(2)}`;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.10;
    alert(`Order placed successfully!\n\nTotal: $${total.toFixed(2)}\n\nThank you for shopping with us!`);
    cart = [];
    updateCart();
    closeCartModal();
    saveCartToLocalStorage();
}

// Search Products
function searchProducts(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (!lowerQuery) {
        renderProducts(products);
        return;
    }
    
    const filtered = products.filter(product => {
        return product.name.toLowerCase().includes(lowerQuery) ||
               product.description.toLowerCase().includes(lowerQuery) ||
               product.specs.toLowerCase().includes(lowerQuery);
    });
    
    renderProducts(filtered);
}

// Admin Modal Functions
function openAdminModal() {
    adminModal.classList.add('show');
}

function closeAdminModal() {
    adminModal.classList.remove('show');
}

function closeEditModal() {
    editProductModal.classList.remove('show');
    editingProductId = null;
}

function switchAdminTab(tabName) {
    adminTabContents.forEach(content => content.classList.remove('active'));
    adminTabBtns.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(`${tabName}-tab`).classList.add('active');
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    if (tabName === 'manage-products') {
        renderProductsTable();
    }
}

function renderProductsTable() {
    productsTableBody.innerHTML = '';
    
    if (products.length === 0) {
        productsTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #999;">No products found</td></tr>';
        return;
    }
    
    products.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>${product.rating}/5</td>
            <td>
                <button class="btn-edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        `;
        productsTableBody.appendChild(row);
    });
}

function addProduct(formData) {
    const newId = Math.max(...products.map(p => p.id), 0) + 1;
    
    const newProduct = {
        id: newId,
        name: formData.name,
        price: parseFloat(formData.price),
        emoji: formData.emoji,
        description: formData.description,
        rating: parseFloat(formData.rating),
        specs: formData.specs
    };
    
    products.push(newProduct);
    saveProductsToLocalStorage();
    
    renderProductsTable();
    renderProducts();
    
    return newProduct;
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    editingProductId = productId;
    document.getElementById('editProductName').value = product.name;
    document.getElementById('editProductPrice').value = product.price;
    document.getElementById('editProductEmoji').value = product.emoji;
    document.getElementById('editProductDescription').value = product.description;
    document.getElementById('editProductRating').value = product.rating;
    document.getElementById('editProductSpecs').value = product.specs;
    
    editProductModal.classList.add('show');
}

function updateProduct(productId, formData) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    product.name = formData.name;
    product.price = parseFloat(formData.price);
    product.emoji = formData.emoji;
    product.description = formData.description;
    product.rating = parseFloat(formData.rating);
    product.specs = formData.specs;
    
    saveProductsToLocalStorage();
    renderProductsTable();
    renderProducts();
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        saveProductsToLocalStorage();
        renderProductsTable();
        renderProducts();
    }
}

function saveProductsToLocalStorage() {
    localStorage.setItem('ecommerceProducts', JSON.stringify(products));
}

function loadProductsFromLocalStorage() {
    const savedProducts = localStorage.getItem('ecommerceProducts');
    if (savedProducts) {
        try {
            products = JSON.parse(savedProducts);
        } catch (e) {
            console.error('Error loading products:', e);
        }
    }
}

function handleAddProduct(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('productName').value.trim(),
        price: document.getElementById('productPrice').value,
        emoji: document.getElementById('productEmoji').value.trim(),
        description: document.getElementById('productDescription').value.trim(),
        rating: document.getElementById('productRating').value,
        specs: document.getElementById('productSpecs').value.trim()
    };
    
    if (!formData.name || !formData.price || !formData.emoji || !formData.description || !formData.specs) {
        showMessage('addProductMessage', 'Please fill all fields', 'error');
        return;
    }
    
    try {
        addProduct(formData);
        document.getElementById('addProductForm').reset();
        showMessage('addProductMessage', 'Product added successfully!', 'success');
        setTimeout(() => {
            document.getElementById('addProductMessage').textContent = '';
        }, 3000);
    } catch (error) {
        showMessage('addProductMessage', 'Error adding product', 'error');
    }
}

function handleEditProduct(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('editProductName').value.trim(),
        price: document.getElementById('editProductPrice').value,
        emoji: document.getElementById('editProductEmoji').value.trim(),
        description: document.getElementById('editProductDescription').value.trim(),
        rating: document.getElementById('editProductRating').value,
        specs: document.getElementById('editProductSpecs').value.trim()
    };
    
    if (!formData.name || !formData.price || !formData.emoji || !formData.description || !formData.specs) {
        alert('Please fill all fields');
        return;
    }
    
    try {
        updateProduct(editingProductId, formData);
        closeEditModal();
        alert('Product updated successfully!');
    } catch (error) {
        alert('Error updating product');
    }
}

function showMessage(elementId, message, type) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = `form-message ${type}`;
}

// Setup Event Listeners
function setupEventListeners() {
    cartBtn.addEventListener('click', openCartModal);
    closeCartBtn.addEventListener('click', closeCartModal);
    closeProductBtn.addEventListener('click', closeProductModal);
    checkoutBtn.addEventListener('click', checkout);
    continueShopping.addEventListener('click', closeCartModal);
    searchInput.addEventListener('input', (e) => {
        searchProducts(e.target.value);
    });
    
    // Admin Panel
    adminBtn.addEventListener('click', openAdminModal);
    closeAdminBtn.addEventListener('click', closeAdminModal);
    closeEditBtn.addEventListener('click', closeEditModal);
    
    // Admin Tabs
    adminTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchAdminTab(tabName);
        });
    });
    
    // Form Submissions
    addProductForm.addEventListener('submit', handleAddProduct);
    editProductForm.addEventListener('submit', handleEditProduct);

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
        if (e.target === productModal) {
            closeProductModal();
        }
        if (e.target === adminModal) {
            closeAdminModal();
        }
        if (e.target === editProductModal) {
            closeEditModal();
        }
    });
}

// Modal Functions
function openCartModal() {
    cartModal.classList.add('show');
}

function closeCartModal() {
    cartModal.classList.remove('show');
}

function closeProductModal() {
    productModal.classList.remove('show');
}

// LocalStorage Functions
function saveCartToLocalStorage() {
    localStorage.setItem('ecommerceCart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('ecommerceCart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (e) {
            console.error('Error loading cart:', e);
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
