document.addEventListener("DOMContentLoaded", () => {

    const buscador = document.getElementById("buscarAnio");
    const eventos = document.querySelectorAll(".evento");

    buscador.addEventListener("input", () => {

        const texto = buscador.value.toLowerCase();

        eventos.forEach(evento => {

            const contenido = evento.textContent.toLowerCase();

            if (contenido.includes(texto)) {
                evento.style.display = "block";
            } else {
                evento.style.display = "none";
            }

        });

    });

});