//--------------------------Menú hamburguesa (móvil)--------------------------//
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