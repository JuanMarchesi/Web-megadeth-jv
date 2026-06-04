document.addEventListener("DOMContentLoaded", () => {

    setInterval(() => {

        const brasa = document.createElement("div");

        brasa.className = "brasa";

        brasa.style.left = Math.random() * window.innerWidth + "px";

        document.body.appendChild(brasa);

        const desplazamiento = (Math.random() * 200) - 100;

        brasa.animate(
            [
                {
                    transform: "translate(0,0)",
                    opacity: 1
                },
                {
                    transform: `translate(${desplazamiento}px,-110vh)`,
                    opacity: 0
                }
            ],
            {
                duration: 3000 + Math.random() * 4000,
                easing: "linear"
            }
        );

        setTimeout(() => {

            brasa.remove();

        }, 7000);

    }, 250);

});