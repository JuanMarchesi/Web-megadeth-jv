function corregirQuiz() {

    let puntos = 0;

    const preguntas = [
        "p1",
        "p2",
        "p3",
        "p4",
        "p5",
        "p6"
    ];

    for (let pregunta of preguntas) {

        const respuesta =
            document.querySelector(`input[name="${pregunta}"]:checked`);

        if (!respuesta) {

            document.getElementById("resultado").innerHTML =
            "Respondé todas las preguntas";

            return;
        }

        puntos += Number(respuesta.value);
    }

    const resultado =
        document.getElementById("resultado");

    const gif =
        document.getElementById("gifResultado");

    gif.style.display = "none";

    if (puntos === 6) {

        resultado.innerHTML =
        "Acertaste 6/6. Tenes más punteria que el Arsenal en penales!.";

    }
    else if (puntos === 5) {

        resultado.innerHTML =
        "Obtuviste 5/6. Mejor que el Arsenal bien ahi!";

    }
    else if (puntos === 4) {

        resultado.innerHTML =
        "Obtuviste 4/6";

    }
    else if (puntos === 3) {

        resultado.innerHTML =
        "Obtuviste 3/6.";

        gif.style.display = "block";
    }
    else if (puntos === 2) {

        resultado.innerHTML =
        "Obtuviste 2/6.";

        gif.style.display = "block";
    }
    else if (puntos === 1) {

        resultado.innerHTML =
        "Obtuviste 1/6.";

        gif.style.display = "block";
    }
    else {

        resultado.innerHTML =
        "Obtuviste 0/6. Al nivel del Arsenal en penales tu conocimiento.";

        gif.style.display = "block";
    }

    document.getElementById("reiniciar").style.display =
    "block";
}

function reiniciarQuiz() {

    const radios =
        document.querySelectorAll('input[type="radio"]');

    radios.forEach(radio => {
        radio.checked = false;
    });

    document.getElementById("resultado").innerHTML = "";

    document.getElementById("reiniciar").style.display =
    "none";

    document.getElementById("gifResultado").style.display =
    "none";
}