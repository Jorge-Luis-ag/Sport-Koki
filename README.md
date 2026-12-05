Sport Koki (SK) - Tienda Deportiva

Landing page para Sport Koki, un emprendimiento de Ocaña que vende uniformes de fútbol. En la página se puede ver el catálogo de camisetas, abrir el detalle de cada una, armar un carrito y dejar los datos para hacer el pedido.

Es el proyecto final de la asignatura de desarrollo web en la Universidad Francisco de Paula Santander Ocaña (UFPSO).

Sitio publicado: https://jorge-luis-ag.github.io/Sport-Koki/

Integrantes
Julián Andrés Fuentes Carrascal (0192856)
Jorge Luis Álvarez Galvis (0192782)
Objetivo

Hacer una landing page que funcione bien en celular y en computador, donde los clientes de Sport Koki puedan ver todos los uniformes en un solo lugar, armar su pedido y dejar sus datos de contacto.

Tecnologías

La página está hecha con HTML5, CSS3 y JavaScript, sin librerías. Usamos Git y GitHub para el control de versiones y GitHub Pages para publicarla. El diseño lo hicimos en Figma.

Las fuentes (Bebas Neue para los títulos e Inter para los textos) se cargan desde Google Fonts, por eso no hay carpeta assets/fonts.

Funcionalidades
Menú que se abre y se cierra con el botón de tres rayas.
Ventana de detalle para cada camiseta, con imagen, descripción y precio. Se cierra con la flecha, tocando afuera o con Escape.
Carrito donde se pueden agregar y quitar camisetas, con el total calculado automáticamente.
Formulario de perfil que valida nombre, correo, dirección y método de pago, y muestra el error debajo de cada campo.
Sección de configuración con opciones desplegables. Desde ahí se pueden borrar los datos del perfil o cerrar sesión, que además vacía el carrito.

El formulario solo valida los datos en el navegador. Como la página no tiene servidor, la información no se envía ni se guarda en ningún lado.

Estructura
Sport-Koki/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── img/
└── README.md
Cómo verlo en tu computador
bash
git clone https://github.com/Jorge-Luis-ag/Sport-Koki
cd Sport-Koki

Después se abre index.html en el navegador. También se puede usar la extensión Live Server de Visual Studio Code.

Informe

El informe técnico con las fases del ciclo de vida del software se entrega aparte en PDF (Informe_SK_Tienda_Deportiva.pdf).

Uso de IA

Usamos Claude como apoyo para escribir y revisar parte del código, hacer los wireframes y redactar el informe. Revisamos, probamos y entendimos todo lo que quedó en el proyecto.