const API_URL = './productos.json';
const STORAGE_KEY = 'meliora_carrito';

let productosCatalogo = [];
let carrito = [];

const productosContainer = document.getElementById('productos-container');
const productosStatus = document.getElementById('productos-status');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotal = document.getElementById('cart-total');
const cartFeedback = document.getElementById('cart-feedback');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const btnFinalizarCompra = document.getElementById('btn-finalizar-compra');
const toastElement = document.getElementById('cart-toast');
const toastBody = document.getElementById('cart-toast-body');
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

const formatearPrecio = (monto) => {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        maximumFractionDigits: 0
    }).format(monto);
};

const mostrarNotificacion = (mensaje) => {
    toastBody.textContent = mensaje;
    const toastInstance = bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 2400 });
    toastInstance.show();
};

const guardarCarrito = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
};

const cargarCarritoGuardado = () => {
    try {
        const datos = localStorage.getItem(STORAGE_KEY);
        carrito = datos ? JSON.parse(datos) : [];
    } catch {
        carrito = [];
    }
};

const obtenerProductos = async () => {
    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }
        productosCatalogo = await respuesta.json();
        productosStatus.innerHTML = '';
        renderizarProductos(productosCatalogo);
    } catch {
        productosStatus.innerHTML = `
            <div class="alert alert-warning d-inline-block" role="alert">
                No se pudo cargar el catálogo en este momento. Verificá tu conexión o abrí el sitio desde GitHub Pages o un servidor local.
            </div>
        `;
    }
};

const renderizarProductos = (lista) => {
    productosContainer.innerHTML = '';

    lista.forEach((producto) => {
        const card = document.createElement('article');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-img-wrapper">
                <img src="${producto.imagen}" alt="${producto.alt}" loading="lazy">
                <span class="product-tag">${producto.categoria}</span>
            </div>
            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <div class="product-footer">
                    <span class="product-price">${formatearPrecio(producto.precio)}</span>
                    <button type="button" class="btn btn-add-cart" data-action="agregar" data-id="${producto.id}">
                        Agregar al carrito
                    </button>
                </div>
            </div>
        `;

        productosContainer.appendChild(card);
    });
};

const agregarAlCarrito = (idProducto) => {
    const productoEncontrado = productosCatalogo.find((item) => item.id === idProducto);
    if (!productoEncontrado) return;

    const itemEnCarrito = carrito.find((item) => item.id === idProducto);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad += 1;
    } else {
        carrito.push({
            id: productoEncontrado.id,
            nombre: productoEncontrado.nombre,
            precio: productoEncontrado.precio,
            imagen: productoEncontrado.imagen,
            alt: productoEncontrado.alt,
            cantidad: 1
        });
    }

    cartFeedback.innerHTML = '';
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificacion(`"${productoEncontrado.nombre}" se agregó al carrito.`);
};

const modificarCantidad = (idProducto, cambio) => {
    const item = carrito.find((producto) => producto.id === idProducto);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        carrito = carrito.filter((producto) => producto.id !== idProducto);
    }

    guardarCarrito();
    renderizarCarrito();
};

const eliminarDelCarrito = (idProducto) => {
    carrito = carrito.filter((producto) => producto.id !== idProducto);
    guardarCarrito();
    renderizarCarrito();
};

const vaciarCarrito = () => {
    if (carrito.length === 0) return;
    carrito = [];
    guardarCarrito();
    renderizarCarrito();
    mostrarNotificacion('Se vació el carrito de compras.');
};

const finalizarCompra = () => {
    if (carrito.length === 0) {
        cartFeedback.innerHTML = `
            <div class="alert alert-warning py-2 px-3 small" role="alert">
                Agregá al menos un producto antes de finalizar la compra.
            </div>
        `;
        return;
    }

    const totalCompra = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const numeroPedido = Math.floor(10000 + Math.random() * 90000);

    carrito = [];
    guardarCarrito();
    renderizarCarrito();

    cartFeedback.innerHTML = `
        <div class="alert alert-success py-3 px-3 small" role="alert">
            <strong>¡Gracias por tu compra en Meliora®!</strong><br>
            Pedido <strong>#${numeroPedido}</strong> confirmado por un total de <strong>${formatearPrecio(totalCompra)}</strong>. Nos pondremos en contacto para coordinar la entrega.
        </div>
    `;
};

const renderizarCarrito = () => {
    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalMonto = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

    cartCount.textContent = totalUnidades;
    cartTotal.textContent = formatearPrecio(totalMonto);

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty-state">
                <p class="mb-1 fw-semibold">Tu carrito está vacío</p>
                <p class="small mb-0">Explorá nuestra colección artesanal y agregá tus piezas favoritas.</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = '';

    carrito.forEach((item) => {
        const subtotal = item.precio * item.cantidad;
        const fila = document.createElement('div');
        fila.className = 'cart-item';

        fila.innerHTML = `
            <img src="${item.imagen}" alt="${item.alt}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.nombre}</div>
                <div class="cart-item-price">${formatearPrecio(item.precio)} c/u · Subtotal: ${formatearPrecio(subtotal)}</div>
                <div class="cart-item-controls">
                    <button type="button" class="qty-btn" data-action="restar" data-id="${item.id}" aria-label="Disminuir cantidad de ${item.nombre}">-</button>
                    <span class="qty-value" aria-label="Cantidad">${item.cantidad}</span>
                    <button type="button" class="qty-btn" data-action="sumar" data-id="${item.id}" aria-label="Aumentar cantidad de ${item.nombre}">+</button>
                    <button type="button" class="btn-remove-item" data-action="eliminar" data-id="${item.id}" aria-label="Eliminar ${item.nombre} del carrito">Eliminar</button>
                </div>
            </div>
        `;

        cartItemsContainer.appendChild(fila);
    });
};

const validarCampo = (input, errorContainer, condicionValida, mensajeError) => {
    if (!condicionValida) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        errorContainer.textContent = mensajeError;
        return false;
    }
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    errorContainer.textContent = '';
    return true;
};

const manejarEnvioFormulario = async (evento) => {
    evento.preventDefault();

    const inputNombre = document.getElementById('nombre');
    const inputEmail = document.getElementById('email');
    const inputMensaje = document.getElementById('mensaje');

    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const errorMensaje = document.getElementById('error-mensaje');

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const nombreValido = validarCampo(
        inputNombre,
        errorNombre,
        inputNombre.value.trim().length >= 3,
        'Ingresá tu nombre completo (mínimo 3 caracteres).'
    );

    const emailValido = validarCampo(
        inputEmail,
        errorEmail,
        regexEmail.test(inputEmail.value.trim()),
        'Ingresá un correo electrónico con formato válido.'
    );

    const mensajeValido = validarCampo(
        inputMensaje,
        errorMensaje,
        inputMensaje.value.trim().length >= 10,
        'Escribí una consulta de al menos 10 caracteres.'
    );

    if (!nombreValido || !emailValido || !mensajeValido) {
        formFeedback.innerHTML = `
            <div class="alert alert-danger py-2 px-3 small" role="alert">
                Revisá los campos marcados antes de enviar tu consulta.
            </div>
        `;
        const primerInvalido = contactForm.querySelector('.is-invalid');
        if (primerInvalido) primerInvalido.focus();
        return;
    }

    formFeedback.innerHTML = `
        <div class="alert alert-secondary py-2 px-3 small" role="alert">
            Enviando tu consulta...
        </div>
    `;

    try {
        const respuesta = await fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                Accept: 'application/json'
            }
        });

        if (respuesta.ok) {
            formFeedback.innerHTML = `
                <div class="alert alert-success py-2 px-3 small" role="alert">
                    ¡Gracias por escribirnos! Recibimos tu consulta y te responderemos a la brevedad.
                </div>
            `;
            contactForm.reset();
            [inputNombre, inputEmail, inputMensaje].forEach((campo) => campo.classList.remove('is-valid'));
        } else {
            throw new Error('Error en el envío');
        }
    } catch {
        formFeedback.innerHTML = `
            <div class="alert alert-warning py-2 px-3 small" role="alert">
                No pudimos conectar con el servicio de correo. Verificá tu enlace de Formspree o intentá nuevamente más tarde.
            </div>
        `;
    }
};

productosContainer.addEventListener('click', (evento) => {
    const boton = evento.target.closest('button[data-action="agregar"]');
    if (!boton) return;
    const id = Number(boton.dataset.id);
    agregarAlCarrito(id);
});

cartItemsContainer.addEventListener('click', (evento) => {
    const boton = evento.target.closest('button[data-action]');
    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.action;

    if (accion === 'sumar') modificarCantidad(id, 1);
    if (accion === 'restar') modificarCantidad(id, -1);
    if (accion === 'eliminar') eliminarDelCarrito(id);
});

btnVaciarCarrito.addEventListener('click', vaciarCarrito);
btnFinalizarCompra.addEventListener('click', finalizarCompra);
contactForm.addEventListener('submit', manejarEnvioFormulario);

document.addEventListener('DOMContentLoaded', () => {
    cargarCarritoGuardado();
    renderizarCarrito();
    obtenerProductos();
});
