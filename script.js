const botonMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const enlacesMenu = document.querySelectorAll(".menu a");

botonMenu.addEventListener("click", function () {
    menu.classList.toggle("menu-activo");
});

enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menu.classList.remove("menu-activo");
    });
})


const contadores = document.querySelectorAll(".contador");

const observar = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            let contador = entrada.target;

            let objetivo = +contador.dataset.target;

            let numero = 0;

            let incremento = objetivo / 80;

            const actualizar = () => {

                numero += incremento;

                if (numero < objetivo) {

                    contador.innerText = Math.ceil(numero);

                    requestAnimationFrame(actualizar);

                } else {

                    contador.innerText = objetivo;

                }

            };

            actualizar();

            observar.unobserve(contador);

        }

    });

});

contadores.forEach(contador => observar.observe(contador));


// Animación al hacer scroll

const secciones = document.querySelectorAll("section");

const observer = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
        }

    });

}, {
    threshold: 0.2
});

secciones.forEach((seccion) => {
    seccion.classList.add("oculto");
    observer.observe(seccion);
});