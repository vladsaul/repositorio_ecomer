// Datos de consolas
const consolas = [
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
    }
];

// Carrito de compras
let cart = [];

// Función para renderizar consolas
function renderConsolas() {
    const consolasList = $('#consolas-list');
    consolasList.empty();
    
    consolas.forEach(consola => {
        const consolaCard = `
            <div class="col-md-6 col-lg-4">
                <div class="card product-card h-100">
                    <img src="${consola.image}" class="card-img-top product-img" alt="${consola.name}">
                    <div class="card-body d-flex flex-column">
                        <span class="retro-badge badge mb-2">${consola.category}</span>
                        <h5 class="card-title">${consola.name}</h5>
                        <p class="card-text flex-grow-1">${consola.description}</p>
                        <div class="d-flex justify-content-between align-items-center mt-auto">
                            <span class="price">$${consola.price.toFixed(2)}</span>
                            <button class="btn btn-retro btn-sm add-to-cart" data-id="${consola.id}">
                                <i class="fas fa-cart-plus"></i> Añadir
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        consolasList.append(consolaCard);
    });
}

// El resto de funciones del carrito son las mismas que en script.js
// ... (copiar las mismas funciones de manejo del carrito)

$(document).ready(function() {
    renderConsolas();
    // ... (copiar los mismos eventos del carrito)
});