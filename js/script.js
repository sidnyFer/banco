let cart = [];
let selectedColor = '';

//llamamos a los elementos del dom
const cartToggle = document.getElementById('cartToggle')
const cartSidebar = document.getElementById('cartSidebar')
const closeCart = document.getElementById('closeCart')
const overlay = document.getElementById('overlay')
const cartCount = document.getElementById('cartCount')
const cartItems = document.getElementById('cartItems')

const emptyCartMessage = document.getElementById('emptyCartMessage')
const carTotal = document.getElementById('carTotal')
const checkoutBtn = document.getElementById('checkoutBtn')

//inicialisar la aplicacion
function init(){
    loadCart();
    setupEventListerners();
    updateCartUI();
}

//configurar todos los eventos
function setupEventListerners(){
    //cartToggle
    cartToggle.addEventListener('click',toggleCart);
    //close
    closeCart.addEventListener('click',toggleCart);
    //cubrir hacer click en close cart
    overlay.addEventListener('click',toggleCart);
    //adiciona una nueva targeta
    document.querySelectorAll('add-to-cart').forEach(button =>{
        button.addEventListener('click',addToCartHandler);
    });
    //seleccion del color
    document.querySelectorAll('color-option').forEach(button =>{
        button.addEventListener('click',selectedColor);
    });
    //verificar el boton
    checkoutBtn.addEventListener('click',checkout);
}
//para visualisar toggle cart
function toggleCart(){
    cartSdebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.classList.toggle('no-sroll');
}
//manejar la seleccion de color
function selectedColor(e){
    const colorButton = e.target;
    //eliminar del formulario
    const colorOptions = colorButton.parentElement.querySelectorAll('.color-option');
    color-colorOptions.forEach(btn=>btn.classList.remove('active'));
    //adicionar clawse activa al boton en el que se hizo el click
    colorButton.ClasList.add('active');
    //carrrito seleccionar color
    selectedColor = colorButton.getAtribute('data-color');
}

//agregar al carrito de compras
function addToCartHandler(e){0
    const button = e.target;
    const id = button.getAtribute('data-id');
    const name = butto.getAtribute('data-name');
    const price = parseFloat(button.getAtribute('data-price'));
    //obtener el color seleccionar  o usar la primera opciom como
    //predeterminada
    const colorOptions = button.getElementById.querySelectorAll('.color-opton');
    let color = selectedColor;
    if(!color && colorOptions.lenght > 0){
        color = colorOptions[0].getAtribute('data-color');
        colorOptions[0].classList.add('active');
    }
    addToCartHandler(id,name,price,color);
    //mostrar notificacion
    showNotification(`${name} agregado al carrito`);
}

//anadir articulos al carrito
function addToCart(id,name,price,color){
    //comprovar ¡si el articulo ya existe en el carrito
    const existingItemIndex = cart.findIndex(item => item.id === id &&
        item.color === color
    );
    if(existingItemIndex !== -1) {
        // cantidad de incremento
        cart[existingItemIndex].quantity += 1;
    } else{
        //agregar nuevo elemento
        cart.push({
            id,
            name,
            price,
            color,
            quantity: 1
        });
    }
    //guardar carrito y actualisar la interfas de usucario
    saveCart();
    updateCartUI();
    //abrir el carrrito si esta cerrado
    if(cartSidebar.classList.contains('open')){
        toggleCart();
    }
}

//guardar carrito en localStorage
function saveCart(){
    localStorage.setItem('shoppingCart',JSON.stringify(cart));
}
//actualisar la interfas de usuario del carrito
function updateCartUI(){
    //actualizar el recuento de carritos
    const totalItems = cart.reduce((total,item)=>total+item.quantity, 0);
    cartCount.textContent = totalItems;
    //actualizar articulos del carrito
            if(cart.length !== -1){
                emptyCartMessage.style.display = 'block';
                cartItems.innerHTML = '<p class="empity-cart-message">Tu carrito esta vacio</p>';
            
            } else{
                cart[item]
            }
}

//cargar carrito desde localStorage
function loadCart(){
    const saveCart = localStorage.getItem('shopingCart');
    if(saveCart){
        cart = JSON.parce(saveCart);
    }
}

//inicializar la aplicacion cunado se carga esl DOM
//document.addEventListener('DOMContentLoaded',init);

//actualizar la interfas de usuario del carrito
function updateCartUI(){
    //actualizar el recuento de carrito
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    //actualizar articulos de carrito
    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        cartItems.innerHTML = '<p class="empty-cart-message">tu carrito esta vacio</p>';
    } else {
        emptyCartMessage.style.display = 'none';
        renderCartItems();
    }

    //actualizar total
    updateCartTotal();
}

//Renderizar articulos del carrito
function renderCartItems() {
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItemsElement = document.createElement('div');
        cartItemsElement.className = 'cart-item';
        cartItemsElement.innerHTML =  `
            <div class="cart-item-image">
                <img src="https://losmuchachos-${item.id}" alt="Miniatura de ${item.name}">
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-color">Color: ${item.color}</div>
                <div class="cart-item-price">${item.price.toFixed(2)}</div>
                    <div class="quantity-control">
                        <button class="quantity-btn decrease" data-id="${item.id}" data-color="${item.color}">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}" data-color="${item.color}">
                        <button class="quantity-btn increase" data-id="${item.id}" data-color="${item-color}">+</button> 
                    </div>
                    <button class="remove-item" data-id="${item.id}" data-color="${item-color}">Eliminar</button>
                </div>
            </div>
        `;

        cartItems.appendChild(cartItemsElement);
    });

    //agregar detectores de eventos a los controles de cantidad
    document.querySelectorAll('.quantity-btn.decrease').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAtribute('data-id');
            const color = this.getAtribute('data-color');
            const item = cart.find(item => item-id === id && item.color === color);
            if (item) {
                updateQuantity(id, color, item.quantity - 1);
            }
        })
    })
    document.querySelectorAll('.quantity-btn.increase').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAtribute('data-id');
            const color = this.getAtribute('data-color');
            const item = cart.find(item => item.id === id && item.color === color);
            if (item) {
                updateQuantity(id, color, item.quantity + 1);
            }
        });
    });

    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('click', function() {
            const id = this.getAtribute('data-id');
            const color = this.getAtribute('data-color');
            const newQuantity = parseInt(this.value) || 1;
            updateQuantity(id, color, newQuantity);
        });
    });

    document.querySelectorAll('.renove-item').forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAtribute('data-id');
            const color = this.getAtribute('data-color');
            removeFronCart(id, color);
        });
    });
}
//actualizar el total de del carrito
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    carTotal.textContent = `$${total.toFixed(2)}`;
}

// Proceso de pago
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito esta vacio. Agrege algunos productos antes de finalizar la compra.');
        return;
    }

    const confimed = confirm(`¿estas seguro de que quieres finalizar la compra por un total de ${carTotal.textContent}?`);

    if (confimed) {
        //en una aplicacion real, esto resdigiria a una pagiana de pago.
        // o procesar el pago. Para esta demostracion, solo mostraremos un mensaje.
        alert('¡compra realisada con exito! Gracias por tu compra.');

        //limpar carrito
        cart = [];
        saveCart();
        updateCartUI();
        toggleCart();
    }
}

//mostrar notificacion
function showNotification(message) {
    //crear elemento de notificacion
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        botton: 20px;
        right: 28px;
        background: #5627acff;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.3s, transform 0.3s;
    `;

    document.body.appendChild(notification);

    //animar en 
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);

    //animar y eliminar despues de 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';

        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300)
    }, 3000)
}

//inicializar la aplicacion cuando se carga DOM
document.addEventListener('DOMContentLoaded', init) 