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