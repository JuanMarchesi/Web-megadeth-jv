let codigo = "";

document.addEventListener("keydown", (e) => {

    codigo += e.key.toLowerCase();

    if (codigo.length > 6) {
        codigo = codigo.slice(-6);
    }

    if (codigo === "london") {

        const popup = document.createElement("div");

        popup.innerHTML = `
            <img src="chelsea.jpg" width="450">
        `;

        popup.style.position = "fixed";
        popup.style.top = "50%";
        popup.style.left = "50%";
        popup.style.transform = "translate(-50%, -50%)";
        popup.style.zIndex = "99999";
        popup.style.animation = "aparecer 0.3s ease";

        document.body.appendChild(popup);

        setTimeout(() => {
            popup.remove();
        }, 5000);

        codigo = "";
    }

});