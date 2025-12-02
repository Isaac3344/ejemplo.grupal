const carruselCaja = document.getElementById('carrusel-caja');
const elementos = document.querySelectorAll('.carrusel-elemento');
const totalSlides = elementos.length;
let indiceActual = 0;

document.getElementById('next').addEventListener('click', () => {
    indiceActual = (indiceActual + 1) % totalSlides;
    actualizarCarrusel();
});

document.getElementById('prev').addEventListener('click', () => {
    indiceActual = (indiceActual - 1 + totalSlides) % totalSlides;
    actualizarCarrusel();
});

function actualizarCarrusel() {
    const desplazamiento = -indiceActual * 100;
    carruselCaja.style.transform = `translateX(${desplazamiento}%)`;
}




  // Función para mostrar/ocultar el menú en pantallas móviles
  function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

let cart = [];
let total = 0;

// Función para agregar productos al carrito
function addToCart(productName, price) {
    // Verifica si el producto ya está en el carrito
    const existingProduct = cart.find(item => item.name === productName);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({ name: productName, price: price, quantity: 1 });
    }
    total += price;
    updateCartUI();
}

// Función para actualizar la interfaz del carrito
function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = ''; // Limpiar la lista actual
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price} x ${item.quantity}`;
        
        // Botón de eliminar
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Eliminar';
        removeButton.onclick = () => removeFromCart(item.name, item.price);
        
        li.appendChild(removeButton);
        cartItems.appendChild(li);
    });

    document.getElementById('cart-total').textContent = total.toFixed(2);
    document.getElementById('cart-count').textContent = cart.length;
}

// Función para eliminar productos del carrito
function removeFromCart(productName, price) {
    const productIndex = cart.findIndex(item => item.name === productName);
    if (productIndex > -1) {
        const item = cart[productIndex];
        total -= item.price;
        item.quantity--;
        
        if (item.quantity === 0) {
            cart.splice(productIndex, 1); // Eliminar el producto si la cantidad es 0
        }
    }
    updateCartUI();
}

// Función para mostrar u ocultar el carrito
function toggleCart() {
    const cartModal = document.getElementById('cart-modal');
    cartModal.style.display = cartModal.style.display === 'flex' ? 'none' : 'flex';
}

// Función para cerrar el carrito
function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

