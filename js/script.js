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

    // tambien se actualiza "mis pedidos" en el perfil
    const resumenPedido = document.getElementById("resumen-pedido");
    if (carrito.length == 0) {
        resumenPedido.textContent = "No tienes camisetas en el carrito";
    } else {
        let nombres = [];
        for (let i = 0; i < carrito.length; i++) {
            nombres.push(carrito[i].nombre);
        }
        resumenPedido.textContent = nombres.join(", ") + " - Total: $" + total.toLocaleString("es-CO");
    }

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
        mensajeCarrito.textContent = "Llevas " + carrito.length + " camiseta(s). Completa tus datos para el pedido";
        // lleva al usuario a la seccion del perfil
        window.location.href = "#contacto";
    }
});


// ===================================
// 4. VALIDAR EL FORMULARIO DEL PERFIL
// ===================================
const formulario = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputDireccion = document.getElementById("direccion");
const selectPago = document.getElementById("pago");
const checkNotificaciones = document.getElementById("notificaciones");
const mensajeFormulario = document.getElementById("mensaje-formulario");

// pone el mensaje de error debajo del campo y lo marca en rojo
function mostrarError(campo, idError, texto) {
    document.getElementById(idError).textContent = texto;
    campo.classList.add("campo-mal");
}

// borra el error de un campo
function quitarError(campo, idError) {
    document.getElementById(idError).textContent = "";
    campo.classList.remove("campo-mal");
}

// revisa que el correo tenga forma de correo (algo@algo.algo)
function correoValido(correo) {
    let patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return patron.test(correo);
}

function validarFormulario(evento) {
    evento.preventDefault(); // para que la pagina no se recargue

    let todoBien = true;
    let nombre = inputNombre.value.trim();
    let correo = inputCorreo.value.trim();
    let direccion = inputDireccion.value.trim();

    // nombre
    if (nombre == "") {
        mostrarError(inputNombre, "error-nombre", "Escribe tu nombre");
        todoBien = false;
    } else if (nombre.length < 3) {
        mostrarError(inputNombre, "error-nombre", "El nombre debe tener minimo 3 letras");
        todoBien = false;
    } else {
        quitarError(inputNombre, "error-nombre");
    }

    // correo
    if (correo == "") {
        mostrarError(inputCorreo, "error-correo", "Escribe tu correo");
        todoBien = false;
    } else if (correoValido(correo) == false) {
        mostrarError(inputCorreo, "error-correo", "El correo no es valido");
        todoBien = false;
    } else {
        quitarError(inputCorreo, "error-correo");
    }

    // direccion
    if (direccion.length < 5) {
        mostrarError(inputDireccion, "error-direccion", "Escribe una direccion valida");
        todoBien = false;
    } else {
        quitarError(inputDireccion, "error-direccion");
    }

    // metodo de pago
    if (selectPago.value == "") {
        mostrarError(selectPago, "error-pago", "Selecciona un metodo de pago");
        todoBien = false;
    } else {
        quitarError(selectPago, "error-pago");
    }

    // respuesta al usuario
    if (todoBien == true) {
        let texto = "Datos validados correctamente, " + nombre + ".";

        if (carrito.length > 0) {
            texto = texto + " Tu pedido tiene " + carrito.length + " camiseta(s).";
        }
        if (checkNotificaciones.checked) {
            texto = texto + " Activaste las notificaciones.";
        }

        // la pagina no tiene servidor, asi que no se envia nada de verdad
        texto = texto + " (Esta pagina es una demostracion: la informacion no se envia a ningun servidor)";

        mensajeFormulario.textContent = texto;
        mensajeFormulario.style.color = "#a6c1f0";
    } else {
        mensajeFormulario.textContent = "Revisa los campos marcados en rojo";
        mensajeFormulario.style.color = "#ff7b7b";
    }
}

formulario.addEventListener("submit", validarFormulario);


// ===================================
// 5. CONFIGURACION (opciones desplegables)
// ===================================
const titulosAjustes = document.querySelectorAll(".ajuste-titulo");
const btnLimpiar = document.getElementById("btn-limpiar");
const btnSalir = document.getElementById("btn-salir");
const mensajeAjustes = document.getElementById("mensaje-ajustes");

// cada titulo abre o cierra su contenido
for (let i = 0; i < titulosAjustes.length; i++) {
    titulosAjustes[i].addEventListener("click", function () {
        let ajuste = titulosAjustes[i].parentElement;
        ajuste.classList.toggle("abierto");
    });
}

// deja el formulario del perfil vacio y sin errores
function limpiarPerfil() {
    formulario.reset();
    mensajeFormulario.textContent = "";

    const errores = document.querySelectorAll(".error");
    for (let i = 0; i < errores.length; i++) {
        errores[i].textContent = "";
    }

    const camposMal = document.querySelectorAll(".campo-mal");
    for (let i = 0; i < camposMal.length; i++) {
        camposMal[i].classList.remove("campo-mal");
    }
}

// cambiar cuenta: solo borra los datos del perfil
btnLimpiar.addEventListener("click", function () {
    limpiarPerfil();
    mensajeAjustes.textContent = "Se borraron los datos del perfil";
});

// cerrar sesion: borra el perfil y vacia el carrito
btnSalir.addEventListener("click", function () {
    limpiarPerfil();
    carrito = [];
    mostrarCarrito();
    mensajeAjustes.textContent = "Cerraste sesion: se borro el perfil y el carrito quedo vacio";
});
