
/* =====================================
   EAA.WEBS - JAVASCRIPT
===================================== */


/* =====================================
   1. MENÚ MÓVIL
===================================== */

const botonMenu = document.getElementById("menuMovil");
const menu = document.getElementById("menuNavegacion");

if (botonMenu && menu) {

    botonMenu.addEventListener("click", function () {

        menu.classList.toggle("activo");

        const estaAbierto = menu.classList.contains("activo");

        botonMenu.setAttribute("aria-expanded", estaAbierto);
        botonMenu.setAttribute(
            "aria-label",
            estaAbierto ? "Cerrar menú" : "Abrir menú"
        );

        botonMenu.textContent = estaAbierto ? "✕" : "☰";

    });

    const enlacesMenu = menu.querySelectorAll("a");

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            menu.classList.remove("activo");

            botonMenu.setAttribute("aria-expanded", "false");
            botonMenu.setAttribute("aria-label", "Abrir menú");

            botonMenu.textContent = "☰";

        });

    });

}


/* =====================================
   2. ANIMACIONES AL DESPLAZARSE
===================================== */

const elementosAnimados = document.querySelectorAll(
    ".servicio, .valor, .proyecto"
);

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
        function (entradas, observer) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visible");

                    observer.unobserve(entrada.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    elementosAnimados.forEach(function (elemento) {

        observador.observe(elemento);

    });

} else {

    elementosAnimados.forEach(function (elemento) {

        elemento.classList.add("visible");

    });

}


/* =====================================
   3. FORMULARIO DE CONTACTO
===================================== */

const formulario = document.getElementById(
    "formularioPresupuesto"
);

if (formulario) {

    formulario.addEventListener("submit", function (event) {

        event.preventDefault();

        const negocio = document.getElementById(
            "nombreNegocio"
        ).value.trim();

        const tipo = document.getElementById(
            "tipoWeb"
        ).value;

        const descripcion = document.getElementById(
            "descripcion"
        ).value.trim();

        if (!negocio || !tipo || !descripcion) {

            alert("Por favor, completa todos los campos.");

            return;

        }

        const asunto = encodeURIComponent(
            "Nueva solicitud de información - EAA.webs"
        );

        const mensaje = encodeURIComponent(
            "Hola EAA.webs:\n\n" +
            "Me gustaría solicitar información sobre una página web.\n\n" +
            "Empresa: " + negocio + "\n" +
            "Tipo de página web: " + tipo + "\n\n" +
            "Descripción del proyecto:\n" + descripcion + "\n\n" +
            "Un saludo."
        );

        window.location.href =
            "mailto:eaa.webs@gmail.com?subject=" +
            asunto +
            "&body=" +
            mensaje;

    });

}


/* =====================================
   4. AÑO AUTOMÁTICO DEL FOOTER
===================================== */

const anio = document.getElementById("anio");

if (anio) {

    anio.textContent = new Date().getFullYear();

}
