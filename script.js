// --- DOM Elements ---
const productListEl = document.querySelector('.product-grid');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart-btn');

// --- UPDATED: Indian Product Data with Stable Images and More Products ---
const products = [
    { 
        id: 1, 
        name: 'Amul Butter (100g)', 
        price: 52, 
        image: 'https://i.postimg.cc/8zQJgD9N/amul-butter.png' 
    },
    { 
        id: 2, 
        name: 'Parle-G Biscuits', 
        price: 10, 
        image: 'https://i.postimg.cc/d16y4v4B/parle-g.png'
    },
    { 
        id: 3, 
        name: 'Tata Tea Gold (250g)', 
        price: 160, 
        image: 'https://i.postimg.cc/hG0sFf2z/tata-tea-gold.png'
    },
    { 
        id: 4, 
        name: 'Maggi Noodles Pack', 
        price: 14, 
        image: 'https://i.postimg.cc/KY8C11Sj/maggi-noodles.png'
    },
    { 
        id: 5, 
        name: 'Lays Magic Masala', 
        price: 20, 
        image: 'https://i.postimg.cc/htf07Lz4/lays-magic-masala.png' 
    },
    { 
        id: 6, 
        name: 'Colgate MaxFresh', 
        price: 95, 
        image: 'https://i.postimg.cc/TPJfxsM7/colgate-maxfresh.png' 
    },
    { 
        id: 7, 
        name: 'Frooti (1.2L)', 
        price: 70, 
        image: 'https://i.postimg.cc/mkb7sY2j/frooti.png'
    },
    { 
        id: 8, 
        name: 'Lifebuoy Soap', 
        price: 32, 
        image: 'https://i.postimg.cc/hPyjrmyS/lifebuoy.png'
    }
];

// --- Cart State (Load from localStorage) ---
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// --- Functions ---

function renderProducts() {
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `;
        productListEl.appendChild(productCard);
    });
}

function renderCart() {
    cartItemsEl.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<li>Your cart is empty.</li>';
        cartTotalEl.textContent = '₹0.00';
        saveCart();
        return;
    }

    cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        const itemTotal = product.price * cartItem.quantity;
        total += itemTotal;

        const cartItemEl = document.createElement('li');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <div class="cart-quantity">
                    Qty: <input type="number" min="1" value="${cartItem.quantity}" data-id="${product.id}">
                </div>
            </div>
            <p>₹${itemTotal.toFixed(2)}</p>
            <button class="remove-from-cart-btn" data-id="${product.id}">×</button>
        `;
        cartItemsEl.appendChild(cartItemEl);
    });
    
    cartTotalEl.textContent = `₹${total.toFixed(2)}`;
    saveCart();
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
}

function updateQuantity(productId, quantity) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity = quantity;
    }
    if (quantity <= 0) {
        removeFromCart(productId);
    } else {
        renderCart();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// --- Event Listeners ---
productListEl.addEventListener('click', e => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.dataset.id);
        addToCart(productId);
    }
});

cartItemsEl.addEventListener('click', e => {
    if (e.target.classList.contains('remove-from-cart-btn')) {
        const productId = parseInt(e.target.dataset.id);
        removeFromCart(productId);
    }
});

cartItemsEl.addEventListener('change', e => {
    if (e.target.matches('input[type="number"]')) {
        const productId = parseInt(e.target.dataset.id);
        const quantity = parseInt(e.target.value);
        updateQuantity(productId, quantity);
    }
});

clearCartBtn.addEventListener('click', () => {
    cart = [];
    renderCart();
});

// --- Initial Render ---
renderProducts();
renderCart();