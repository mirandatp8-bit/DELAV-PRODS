///--------------------------Menú hamburguesa (móvil)--------------------------///
(() => {                          
  "use strict";

  const botonMenu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".menu");

  if (botonMenu && nav) {
    botonMenu.addEventListener("click", () => {
      const abierto = nav.classList.toggle("is-open");
      botonMenu.setAttribute("aria-expanded", String(abierto));
    });
  }                               
})(); 