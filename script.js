// ==================== Data Storage ====================
const STORAGE_KEYS = {
    PRODUCTS: 'grouphub_products',
    CART: 'grouphub_cart',
    APPLICATIONS: 'grouphub_applications',
    ORDERS: 'grouphub_orders',
    ADMIN_PASSWORD: 'grouphub_admin_password',
    DISCORD_WEBHOOK: 'grouphub_discord_webhook',
    ADMIN_LOGGED_IN: 'grouphub_admin_logged_in'
};

const DEFAULT_ADMIN_PASSWORD = 'admin123';
const DEFAULT_DISCORD_WEBHOOK = 'https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN';

// ==================== Initialize Data ====================
function initializeData() {
    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        const defaultProducts = [
            {
                id: 1,
                name: 'Business Strategy Consulting',
                description: 'Comprehensive business strategy and optimization',
                price: 99.99,
                category: 'consulting',
                stock: 50,
                icon: '📊'
            },
            {
                id: 2,
                name: 'Web Development Service',
                description: 'Custom website development and deployment',
                price: 299.99,
                category: 'software',
                stock: 30,
                icon: '💻'
            },
            {
                id: 3,
                name: 'Premium UI/UX Design',
                description: 'Professional design services for your brand',
                price: 149.99,
                category: 'software',
                stock: 40,
                icon: '🎨'
            },
            {
                id: 4,
                name: 'Mobile App Development',
                description: 'Native iOS and Android app development',
                price: 499.99,
                category: 'software',
                stock: 20,
                icon: '📱'
            },
            {
                id: 5,
                name: 'Security Audit Service',
                description: 'Comprehensive security assessment',
                price: 199.99,
                category: 'consulting',
                stock: 25,
                icon: '🔐'
            },
            {
                id: 6,
                name: 'Analytics Dashboard Template',
                description: 'Ready-to-use analytics dashboard',
                price: 49.99,
                category: 'templates',
                stock: 100,
                icon: '📈'
            },
            {
                id: 7,
                name: 'Web Development Masterclass',
                description: 'Complete web development training',
                price: 79.99,
                category: 'training',
                stock: 60,
                icon: '🎓'
            },
            {
                id: 8,
                name: 'Business Strategy Course',
                description: 'Advanced business strategy techniques',
                price: 129.99,
                category: 'training',
                stock: 45,
                icon: '🚀'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
    }

    if (!localStorage.getItem(STORAGE_KEYS.ADMIN_PASSWORD)) {
        localStorage.setItem(STORAGE_KEYS.ADMIN_PASSWORD, DEFAULT_ADMIN_PASSWORD);
    }

    if (!localStorage.getItem(STORAGE_KEYS.DISCORD_WEBHOOK)) {
        localStorage.setItem(STORAGE_KEYS.DISCORD_WEBHOOK, DEFAULT_DISCORD_WEBHOOK);
    }

    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    }

    if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
        localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
    }

    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
    }
}

// ==================== Navigation ====================
function navigateTo(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${pageId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    if (pageId === 'store') {
        loadProducts();
    } else if (pageId === 'admin') {
        loadApplications();
        loadOrders();
        loadAdminProducts();
    }

    window.scrollTo(0, 0);
    closeSidebar();
}

// ==================== Cart Sidebar ====================
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
    updateCartSidebar();
}

function closeSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.remove('active');
}

function updateCartSidebar() {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const container = document.getElementById('cart-items-sidebar');

    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart-message">Your cart is empty</div>';
    } else {
        container.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `).join('');
    }

    updateCartCount();
    updateCartTotal();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function updateCartTotal() {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total-amount').textContent = `$${total.toFixed(2)}`;
}

// ==================== Product Management ====================
function loadProducts() {
    const products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    const container = document.getElementById('products-container');
    const searchTerm = document.getElementById('search-products')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('category-filter')?.value || '';

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">${product.icon || '📦'}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-stock">Stock: ${product.stock}</div>
                <div class="product-actions">
                    <input type="number" min="1" max="${product.stock}" value="1" id="qty-${product.id}">
                    <button onclick="addToCart(${product.id})">Add</button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById(`qty-${productId}`).value) || 1;

    if (!product || quantity < 1) return;

    let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartSidebar();
    showNotification(`Added ${quantity} × ${product.name} to cart!`);
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    cart.splice(index, 1);
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartSidebar();
}

// ==================== Checkout ====================
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    openCheckout();
}

function openCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.add('active');
        updateCheckoutSummary();
    }
}

function closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function updateCheckoutSummary() {
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;
}

function completePayment() {
    const name = document.getElementById('checkout-name')?.value;
    const email = document.getElementById('checkout-email')?.value;
    const address = document.getElementById('checkout-address')?.value;
    const city = document.getElementById('checkout-city')?.value;
    const zip = document.getElementById('checkout-zip')?.value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;

    if (!name || !email || !address || !city || !zip) {
        showNotification('Please fill in all billing information', 'error');
        return;
    }

    const cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    const order = {
        id: Date.now(),
        customer: { name, email, address, city, zip },
        items: cart,
        subtotal: subtotal,
        tax: tax,
        total: total,
        paymentMethod: paymentMethod,
        status: 'completed',
        date: new Date().toISOString()
    };

    let orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
    orders.push(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));

    showNotification(`Order placed! Order ID: ${order.id}`);
    closeCheckout();
    updateCartSidebar();
    navigateTo('home');
}

// ==================== Team Application ====================
function handleApplicationSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const application = {
        id: Date.now(),
        userId: formData.get('userId'),
        name: formData.get('name'),
        email: formData.get('email'),
        discordId: formData.get('discordId'),
        applicationReason: formData.get('applicationReason'),
        experience: formData.get('experience'),
        status: 'pending',
        submittedAt: new Date().toISOString()
    };

    let applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    applications.push(application);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));

    const form = document.getElementById('application-form');
    const successMsg = document.getElementById('application-success');

    if (form) form.style.display = 'none';
    if (successMsg) successMsg.style.display = 'block';

    setTimeout(() => {
        if (form) {
            form.reset();
            form.style.display = 'block';
        }
        if (successMsg) successMsg.style.display = 'none';
    }, 3000);

    showNotification('Application submitted successfully!');
}

// ==================== Admin Dashboard ====================
function loginAdmin() {
    const password = document.getElementById('admin-password')?.value;
    const storedPassword = localStorage.getItem(STORAGE_KEYS.ADMIN_PASSWORD);

    if (password === storedPassword) {
        localStorage.setItem(STORAGE_KEYS.ADMIN_LOGGED_IN, 'true');
        const loginDiv = document.getElementById('admin-login');
        const panelDiv = document.getElementById('admin-panel');

        if (loginDiv) loginDiv.style.display = 'none';
        if (panelDiv) panelDiv.style.display = 'block';

        loadApplications();
        loadOrders();
        loadAdminProducts();
        showNotification('Admin access granted!');
    } else {
        showNotification('Invalid password', 'error');
    }
}

function logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.ADMIN_LOGGED_IN);
    const loginDiv = document.getElementById('admin-login');
    const panelDiv = document.getElementById('admin-panel');

    if (loginDiv) loginDiv.style.display = 'block';
    if (panelDiv) panelDiv.style.display = 'none';

    document.getElementById('admin-password').value = '';
    showNotification('Logged out successfully');
}

function checkAdminStatus() {
    const isLoggedIn = localStorage.getItem(STORAGE_KEYS.ADMIN_LOGGED_IN) === 'true';
    const loginDiv = document.getElementById('admin-login');
    const panelDiv = document.getElementById('admin-panel');

    if (isLoggedIn) {
        if (loginDiv) loginDiv.style.display = 'none';
        if (panelDiv) panelDiv.style.display = 'block';
    } else {
        if (loginDiv) loginDiv.style.display = 'block';
        if (panelDiv) panelDiv.style.display = 'none';
    }
}

function switchAdminTab(tabName) {
    const tabs = document.querySelectorAll('.admin-tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    const buttons = document.querySelectorAll('.admin-tab');
    buttons.forEach(btn => btn.classList.remove('active'));

    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    event.target.classList.add('active');
}

function loadApplications() {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    const container = document.getElementById('applications-list');

    if (!container) return;

    if (applications.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #b0b8c8; padding: 40px;">No applications yet</p>';
        return;
    }

    container.innerHTML = applications.map(app => `
        <div class="application-item">
            <div class="item-header">
                <div class="item-title">${app.name}</div>
                <span class="item-status status-${app.status}">${app.status}</span>
            </div>
            <div class="item-details">
                <p><strong>User ID:</strong> ${app.userId}</p>
                <p><strong>Email:</strong> ${app.email}</p>
                <p><strong>Discord:</strong> ${app.discordId || 'Not provided'}</p>
                <p><strong>Reason:</strong> ${app.applicationReason.substring(0, 100)}...</p>
            </div>
            <div class="item-actions">
                <button class="btn-view" onclick="viewApplication(${app.id})">View Details</button>
                ${app.status === 'pending' ? `
                    <button class="btn-accept" onclick="acceptApplication(${app.id})">Accept</button>
                    <button class="btn-reject" onclick="rejectApplication(${app.id})">Reject</button>
                ` : ''}
                <button class="btn-delete" onclick="deleteApplication(${app.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function viewApplication(appId) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    const app = applications.find(a => a.id === appId);

    if (!app) return;

    const detailDiv = document.getElementById('application-detail');
    if (detailDiv) {
        detailDiv.innerHTML = `
            <h2>${app.name}</h2>
            <div class="item-details">
                <p><strong>User ID:</strong> ${app.userId}</p>
                <p><strong>Email:</strong> ${app.email}</p>
                <p><strong>Discord ID:</strong> ${app.discordId || 'Not provided'}</p>
                <p><strong>Status:</strong> <span class="item-status status-${app.status}">${app.status}</span></p>
                <p><strong>Submitted:</strong> ${new Date(app.submittedAt).toLocaleString()}</p>
                <hr style="margin: 20px 0; border: none; border-top: 1px solid #2a3a5a;">
                <h3>Application Reason</h3>
                <p>${app.applicationReason}</p>
                <h3>Experience & Skills</h3>
                <p>${app.experience || 'Not provided'}</p>
            </div>
            <div class="item-actions">
                ${app.status === 'pending' ? `
                    <button class="btn-accept" onclick="acceptApplication(${app.id}); closeApplicationModal();">Accept</button>
                    <button class="btn-reject" onclick="rejectApplication(${app.id}); closeApplicationModal();">Reject</button>
                ` : ''}
                <button class="btn-delete" onclick="deleteApplication(${app.id}); closeApplicationModal();">Delete</button>
            </div>
        `;
    }

    openApplicationModal();
}

function acceptApplication(appId) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    const app = applications.find(a => a.id === appId);

    if (!app) return;

    app.status = 'accepted';
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
    sendDiscordNotification(app, 'accepted');
    loadApplications();
    showNotification(`Application from ${app.name} accepted!`);
}

function rejectApplication(appId) {
    const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    const app = applications.find(a => a.id === appId);

    if (!app) return;

    app.status = 'rejected';
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
    sendDiscordNotification(app, 'rejected');
    loadApplications();
    showNotification(`Application from ${app.name} rejected!`);
}

function deleteApplication(appId) {
    if (!confirm('Are you sure you want to delete this application?')) return;

    let applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) || [];
    applications = applications.filter(a => a.id !== appId);
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));

    loadApplications();
    showNotification('Application deleted!');
}

function sendDiscordNotification(application, action) {
    const webhookUrl = localStorage.getItem(STORAGE_KEYS.DISCORD_WEBHOOK);

    if (!webhookUrl || webhookUrl === DEFAULT_DISCORD_WEBHOOK) {
        console.log('Discord webhook not configured');
        return;
    }

    const message = {
        content: `Application ${action.toUpperCase()}!`,
        embeds: [{
            title: `${application.name} - Application ${action.toUpperCase()}`,
            description: `User ID: ${application.userId}\nEmail: ${application.email}`,
            color: action === 'accepted' ? 65280 : 16711680,
            fields: [
                {
                    name: 'Reason',
                    value: application.applicationReason.substring(0, 100),
                    inline: false
                },
                {
                    name: 'Discord ID',
                    value: application.discordId || 'Not provided',
                    inline: true
                }
            ]
        }]
    };

    fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
    }).catch(err => console.log('Discord notification failed'));
}

function openApplicationModal() {
    const modal = document.getElementById('application-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

function closeApplicationModal() {
    const modal = document.getElementById('application-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
    const container = document.getElementById('orders-list');

    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #b0b8c8; padding: 40px;">No orders yet</p>';
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="item-header">
                <div class="item-title">Order #${order.id}</div>
                <span class="item-status status-${order.status}">${order.status}</span>
            </div>
            <div class="item-details">
                <p><strong>Customer:</strong> ${order.customer.name}</p>
                <p><strong>Email:</strong> ${order.customer.email}</p>
                <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                <p><strong>Payment:</strong> ${order.paymentMethod}</p>
                <p><strong>Date:</strong> ${new Date(order.date).toLocaleString()}</p>
                <p><strong>Items:</strong> ${order.items.length}</p>
            </div>
        </div>
    `).join('');
}

function showAddProductForm() {
    const form = document.getElementById('product-form');
    if (form) {
        form.style.display = 'block';
    }
}

function hideAddProductForm() {
    const form = document.getElementById('product-form');
    if (form) {
        form.style.display = 'none';
    }
}

function handleProductSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('product-name')?.value;
    const description = document.getElementById('product-description')?.value;
    const price = parseFloat(document.getElementById('product-price')?.value);
    const category = document.getElementById('product-category')?.value;
    const stock = parseInt(document.getElementById('product-stock')?.value);

    if (!name || !description || !price || !category || !stock) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    const products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    const newProduct = {
        id: Date.now(),
        name,
        description,
        price,
        category,
        stock,
        icon: '📦'
    };

    products.push(newProduct);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));

    showNotification('Product added successfully!');
    hideAddProductForm();
    document.getElementById('product-form').reset();
    loadAdminProducts();
}

function loadAdminProducts() {
    const products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    const container = document.getElementById('products-list');

    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-item">
            <div class="item-header">
                <div class="item-title">${product.name}</div>
                <span class="item-status">${product.category}</span>
            </div>
            <div class="item-details">
                <p><strong>Price:</strong> $${product.price.toFixed(2)}</p>
                <p><strong>Stock:</strong> ${product.stock}</p>
                <p><strong>Description:</strong> ${product.description}</p>
            </div>
            <div class="item-actions">
                <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    let products = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS)) || [];
    products = products.filter(p => p.id !== productId);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));

    loadAdminProducts();
    showNotification('Product deleted!');
}

function saveDiscordWebhook() {
    const webhook = document.getElementById('discord-webhook')?.value;
    if (!webhook) {
        showNotification('Please enter a Discord webhook URL', 'error');
        return;
    }
    localStorage.setItem(STORAGE_KEYS.DISCORD_WEBHOOK, webhook);
    showNotification('Discord webhook saved!');
}

function changeAdminPassword() {
    const newPassword = document.getElementById('new-admin-password')?.value;
    if (!newPassword) {
        showNotification('Please enter a new password', 'error');
        return;
    }
    localStorage.setItem(STORAGE_KEYS.ADMIN_PASSWORD, newPassword);
    document.getElementById('new-admin-password').value = '';
    showNotification('Admin password changed successfully!');
}

// ==================== Notifications ====================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'error' ? 'rgba(255, 0, 110, 0.2)' : 'rgba(0, 217, 255, 0.2)'};
        border: 1px solid ${type === 'error' ? '#ff006e' : '#00d9ff'};
        color: ${type === 'error' ? '#ff006e' : '#00d9ff'};
        border-radius: 12px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        backdrop-filter: blur(10px);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== Event Listeners ====================
document.addEventListener('DOMContentLoaded', function() {
    initializeData();

    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            navigateTo(pageId);
        });
    });

    const appForm = document.getElementById('application-form');
    if (appForm) {
        appForm.addEventListener('submit', handleApplicationSubmit);
    }

    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }

    const searchInput = document.getElementById('search-products');
    const categoryFilter = document.getElementById('category-filter');

    if (searchInput) {
        searchInput.addEventListener('input', loadProducts);
    }
    if (categoryFilter) {
        categoryFilter.addEventListener('change', loadProducts);
    }

    checkAdminStatus();
    navigateTo('home');

    window.addEventListener('click', function(e) {
        const checkoutModal = document.getElementById('checkout-modal');
        const appModal = document.getElementById('application-modal');

        if (e.target === checkoutModal) {
            closeCheckout();
        }
        if (e.target === appModal) {
            closeApplicationModal();
        }
    });

    updateCartCount();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCheckout();
        closeApplicationModal();
        closeSidebar();
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
