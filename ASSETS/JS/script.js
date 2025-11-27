// Datos de productos destacados (solo consolas)
const products = [
    {
        id: 1,
        name: "Nintendo Entertainment System",
        price: 99.99,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "Consola",
        description: "La legendaria consola de 8 bits que revolucionó los videojuegos."
    },
    {
        id: 2,
        name: "Super Nintendo",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "Consola",
        description: "16 bits de pura potencia con una biblioteca de juegos increíble."
    },
    {
        id: 3,
        name: "Sega Genesis",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "Consola",
        description: "La consola que desafió a Nintendo con Sonic como mascota."
    },
    {
        id: 4,
        name: "Super Mario Bros. 3",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        category: "Juego",
        description: "Uno de los mejores juegos de plataformas de todos los tiempos."
    }
];

// Carrito de compras
let cart = [];

// Función para renderizar productos
function renderProducts() {
    const productList = $('#product-list');
    productList.empty();
    
    products.forEach(product => {
        const productCard = `
            <div class="col-md-6 col-lg-3">
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                    <div class="card-body d-flex flex-column">
                        <span class="retro-badge badge mb-2">${product.category}</span>
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text flex-grow-1">${product.description}</p>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="price">$${product.price.toFixed(2)}</span>
                            <button class="btn btn-retro btn-sm add-to-cart" data-id="${product.id}">
                                <i class="fas fa-cart-plus"></i> Añadir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        productList.append(productCard);
    });
}

// Función para añadir producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
}

// Función para eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Función para actualizar cantidad de producto en el carrito
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
    }
    
    updateCartUI();
}

// Función para calcular totales
function calculateTotals() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + shipping;
    
    return {
        subtotal: subtotal.toFixed(2),
        shipping: shipping.toFixed(2),
        total: total.toFixed(2)
    };
}

// Función para actualizar la UI del carrito
function updateCartUI() {
    const cartCount = $('#cart-count');
    const cartItems = $('#cart-items');
    const emptyCartMessage = $('#empty-cart-message');
    
    // Actualizar contador
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.text(totalItems);
    
    // Mostrar/ocultar mensaje de carrito vacío
    if (cart.length === 0) {
        emptyCartMessage.show();
    } else {
        emptyCartMessage.hide();
    }
    
    // Renderizar elementos del carrito
    cartItems.empty();
    
    cart.forEach(item => {
        const cartItem = `
            <div class="cart-item">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" class="cart-item-img me-3" alt="${item.name}">
                    <div class="flex-grow-1">
                        <h6 class="mb-0">${item.name}</h6>
                        <p class="mb-0 text-muted">$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="quantity-controls d-flex align-items-center">
                        <button class="decrease-quantity me-2" data-id="${item.id}">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="increase-quantity ms-2" data-id="${item.id}">+</button>
                    </div>
                    <button class="btn btn-sm btn-outline-danger ms-3 remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        cartItems.append(cartItem);
    });
    
    // Actualizar totales
    const totals = calculateTotals();
    $('#cart-subtotal').text(`$${totals.subtotal}`);
    $('#cart-shipping').text(`$${totals.shipping}`);
    $('#cart-total').text(`$${totals.total}`);
}

// Eventos
$(document).ready(function() {
    // Renderizar productos
    renderProducts();
    
    // Abrir/cerrar carrito
    $('#cart-toggle').click(function() {
        $('#cart-sidebar').addClass('open');
        $('#cart-overlay').addClass('show');
    });
    
    $('#close-cart, #cart-overlay').click(function() {
        $('#cart-sidebar').removeClass('open');
        $('#cart-overlay').removeClass('show');
    });
    
    // Añadir producto al carrito
    $(document).on('click', '.add-to-cart', function() {
        const productId = parseInt($(this).data('id'));
        addToCart(productId);
        
        // Mostrar notificación
        const product = products.find(p => p.id === productId);
        
        const notification = $(`
            <div class="alert alert-success alert-dismissible fade show position-fixed" style="top: 20px; right: 20px; z-index: 1060;">
                <i class="fas fa-check-circle me-2"></i>
                <strong>¡${product.name} añadido al carrito!</strong>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `);
        
        $('body').append(notification);
        
        setTimeout(() => {
            notification.alert('close');
        }, 3000);
    });
    
    // Eliminar producto del carrito
    $(document).on('click', '.remove-item', function() {
        const productId = parseInt($(this).data('id'));
        removeFromCart(productId);
    });
    
    // Aumentar cantidad
    $(document).on('click', '.increase-quantity', function() {
        const productId = parseInt($(this).data('id'));
        const item = cart.find(item => item.id === productId);
        if (item) {
            updateQuantity(productId, item.quantity + 1);
        }
    });
    
    // Disminuir cantidad
    $(document).on('click', '.decrease-quantity', function() {
        const productId = parseInt($(this).data('id'));
        const item = cart.find(item => item.id === productId);
        if (item) {
            updateQuantity(productId, item.quantity - 1);
        }
    });
    
    // Procesar pago
    $('#checkout-btn').click(function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        
        alert('¡Gracias por tu compra! Serás redirigido al proceso de pago.');
        cart = [];
        updateCartUI();
        $('#cart-sidebar').removeClass('open');
        $('#cart-overlay').removeClass('show');
    });
});