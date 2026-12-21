
// ==================================
// 1. MENÚ MÓVIL
// ==================================

const botonMenu = document.getElementById("menuMovil");
const menu = document.getElementById("menuNavegacion");

if (botonMenu && menu) {

    botonMenu.addEventListener("click", function () {

        menu.classList.toggle("activo");

        const estaAbierto = menu.classList.contains("activo");

        botonMenu.setAttribute("aria-expanded", estaAbierto);
        botonMenu.textContent = estaAbierto ? "✕" : "☰";

    });

    const enlaces = menu.querySelectorAll("a");

    enlaces.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            menu.classList.remove("activo");
            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.textContent = "☰";

        });

    });

}


// ==================================
// 2. ANIMACIONES AL DESPLAZARSE
// ==================================

const elementos = document.querySelectorAll(".servicio, .proyecto");

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");
                observador.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach(function (elemento) {
        observador.observe(elemento);
    });

} else {

    elementos.forEach(function (elemento) {
        elemento.classList.add("visible");
    });

}


// ==================================
// 3. FORMULARIO DE PRESUPUESTO
// ==================================

const formulario = document.getElementById("formularioPresupuesto");

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const negocio = document.getElementById("nombreNegocio").value;
        const tipo = document.getElementById("tipoWeb").value;
        const descripcion = document.getElementById("descripcion").value;

        const asunto = encodeURIComponent(
            "Nueva solicitud de información"
        );

        const mensaje = encodeURIComponent(
            "Negocio: " + negocio +
            "\nTipo de web: " + tipo +
            "\nDescripción: " + descripcion
        );

        window.location.href =
            "mailto:eaa.webs@gmail.com?subject=" +
            asunto + "&body=" + mensaje;

    });

}
