//--------------------------Menú hamburguesa (móvil y tablet)--------------------------//
(() => {
    "use strict";

    const botonMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    if (botonMenu && menu) {
        botonMenu.addEventListener("click", () => {
            const abierto = menu.classList.toggle("is-open");
            botonMenu.setAttribute("aria-expanded", String(abierto));
        });

        const enlacesMenu = menu.querySelectorAll("a"); //El menu se cierra al hacer click en un enlace//

        enlacesMenu.forEach((enlace) => {
            enlace.addEventListener("click", () => {
                menu.classList.remove("is-open");
                botonMenu.setAttribute("aria-expanded", "false");
            });
        });
    }
})();

//--------------------------Carrusel de proyectos--------------------------//

// 1. BUSCAR LAS PIEZAS DEL CARRUSEL
const track = document.querySelector(".carrusel__track");
const slides = document.querySelectorAll(".carrusel__slide");
const dots = document.querySelectorAll(".carrusel__dot");
const botonAnterior = document.querySelector(".carrusel__button--prev");
const botonSiguiente = document.querySelector(".carrusel__button--next");
const viewport = document.querySelector(".carrusel__viewport");

// 2. VARIABLES QUE CAMBIAN
let posicion = 0;
let segundos = 0;
let pausado = false;

// 3. FUNCIÓN QUE ENSEÑA UNA FOTO
function mostrarSlide(numero) {
    posicion = numero;
    segundos = 0;
    track.style.transform = `translateX(-${posicion * 100}%)`;

    dots.forEach((dot) => {
        dot.classList.remove("carrusel__dot--active");
    });
    dots[posicion].classList.add("carrusel__dot--active");
}

// 4. IR A LA SIGUIENTE Y A LA ANTERIOR
function siguiente() {
    if (posicion === slides.length - 1) {
        mostrarSlide(0);
    } else {
        mostrarSlide(posicion + 1);
    }
}

function anterior() {
    if (posicion === 0) {
        mostrarSlide(slides.length - 1);
    } else {
        mostrarSlide(posicion - 1);
    }
}

// 5. CLICS EN FLECHAS Y PUNTOS
botonSiguiente.addEventListener("click", siguiente);
botonAnterior.addEventListener("click", anterior);

dots.forEach((dot, indice) => {
    dot.addEventListener("click", () => {
        mostrarSlide(indice);
    });
});

// 6. PASAR SOLO CADA 5 SEGUNDOS
setInterval(() => {
    if (pausado === false) {
        segundos = segundos + 1;
    }
    if (segundos === 5) {
        siguiente();
    }
}, 1000);

// 7. PAUSA AL PASAR EL RATÓN POR LA FOTO
viewport.addEventListener("mouseover", () => {
    pausado = true;
});
viewport.addEventListener("mouseout", () => {
    pausado = false;
});