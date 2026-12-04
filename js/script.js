// ===================================
// 1. MENU DEL BOTON DE TRES RAYAS
// ===================================
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");
const enlacesMenu = document.querySelectorAll("#menu a");

// abrir o cerrar el menu
function abrirCerrarMenu() {
    menu.classList.toggle("mostrar");
}

btnMenu.addEventListener("click", abrirCerrarMenu);

// cuando se toca una opcion del menu, el menu se cierra
for (let i = 0; i < enlacesMenu.length; i++) {
    enlacesMenu[i].addEventListener("click", function () {
        menu.classList.remove("mostrar");
    });
}


// ===================================
// 2. VER EL DETALLE DE CADA CAMISETA
// ===================================
const tarjetas = document.querySelectorAll(".tarjeta");
const detalles = document.querySelectorAll(".detalle");
const botonesVolver = document.querySelectorAll(".btn-volver");

// muestra la ventana del detalle de la camiseta
function abrirDetalle(idDetalle) {
    const detalle = document.getElementById(idDetalle);

    if (detalle != null) {
        detalle.classList.add("mostrar");
        document.body.style.overflow = "hidden"; // para que no se mueva la pagina de atras
    }
}

// esconde todas las ventanas de detalle
function cerrarDetalle() {
    for (let i = 0; i < detalles.length; i++) {
        detalles[i].classList.remove("mostrar");
    }
    document.body.style.overflow = "auto";
}

// cada tarjeta abre su detalle
for (let i = 0; i < tarjetas.length; i++) {
    tarjetas[i].addEventListener("click", function () {
        let idDetalle = tarjetas[i].getAttribute("data-detalle");
        abrirDetalle(idDetalle);
    });
}

// la flecha cierra el detalle
for (let i = 0; i < botonesVolver.length; i++) {
    botonesVolver[i].addEventListener("click", cerrarDetalle);
}

// si se toca el fondo oscuro tambien se cierra
for (let i = 0; i < detalles.length; i++) {
    detalles[i].addEventListener("click", function (evento) {
        if (evento.target == detalles[i]) {
            cerrarDetalle();
        }
    });
}

// con la tecla Escape tambien se cierra
document.addEventListener("keydown", function (evento) {
    if (evento.key == "Escape") {
        cerrarDetalle();
    }
});


// ===================================
// 3. CARRITO DE COMPRAS
// ===================================
const botonesAgregar = document.querySelectorAll(".btn-agregar");
const listaCarrito = document.getElementById("lista-carrito");
const textoTotal = document.getElementById("total");
const btnListo = document.getElementById("btn-listo");
const mensajeCarrito = document.getElementById("mensaje-carrito");

// aqui se guardan las camisetas que el usuario agrega
let carrito = [];

// agrega una camiseta al carrito
function agregarAlCarrito(nombre, precio, imagen) {
    let producto = {
        nombre: nombre,
        precio: precio,
        imagen: imagen
    };
    carrito.push(producto);
    mostrarCarrito();
}

// quita una camiseta del carrito segun su posicion
function quitarDelCarrito(posicion) {
    carrito.splice(posicion, 1);
    mostrarCarrito();
}

// dibuja las camisetas del carrito en la pagina y calcula el total
function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    mensajeCarrito.textContent = "";

    if (carrito.length == 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito esta vacio</p>';
    }

    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total = total + carrito[i].precio;

        listaCarrito.innerHTML +=
            '<div class="item-carrito">' +
                '<img src="' + carrito[i].imagen + '" alt="Camiseta ' + carrito[i].nombre + '">' +
                '<div class="item-info">' +
                    '<h3>' + carrito[i].nombre + '</h3>' +
                    '<p>$' + carrito[i].precio.toLocaleString("es-CO") + '</p>' +
                '</div>' +
                '<button class="btn-quitar" data-posicion="' + i + '">&times;</button>' +
            '</div>';
    }

    textoTotal.textContent = "$" + total.toLocaleString("es-CO");

    // como los botones de quitar se crean nuevos, hay que darles el evento otra vez
    const botonesQuitar = document.querySelectorAll(".btn-quitar");
    for (let i = 0; i < botonesQuitar.length; i++) {
        botonesQuitar[i].addEventListener("click", function () {
            let posicion = botonesQuitar[i].getAttribute("data-posicion");
            quitarDelCarrito(posicion);
        });
    }
}

// cada boton "+ agregalo" toma los datos de su camiseta
for (let i = 0; i < botonesAgregar.length; i++) {
    botonesAgregar[i].addEventListener("click", function () {
        let caja = botonesAgregar[i].parentElement.parentElement; // la caja del detalle
        let nombre = caja.querySelector("h3").textContent;
        let imagen = caja.querySelector("img").getAttribute("src");
        let precio = 50000;

        agregarAlCarrito(nombre, precio, imagen);

        // el boton avisa que si se agrego
        botonesAgregar[i].innerHTML = "¡Agregado!";
        setTimeout(function () {
            botonesAgregar[i].innerHTML = "<span>+</span> Agregalo";
        }, 1500);
    });
}

// boton "listo pa'?"
btnListo.addEventListener("click", function () {
    if (carrito.length == 0) {
        mensajeCarrito.textContent = "Primero agrega al menos una camiseta";
    } else {
        mensajeCarrito.textContent = "Llevas " + carrito.length + " camiseta(s). Escribenos en contacto para confirmar tu pedido";
    }
});
