function calcular37() {
    let edad = parseInt(document.getElementById("edad").value);
    let promedio = parseFloat(document.getElementById("promedio").value);

    let beca = 0;
    let mensaje = "";

    if (edad > 18) {
        if (promedio >= 9) {
            beca = 2000;
        } else if (promedio >= 7.5) {
            beca = 1000;
        } else if (promedio >= 6) {
            beca = 500;
        } else {
            mensaje = "Recibirá carta de invitación";
        }
    } else {
        if (promedio >= 9) {
            beca = 3000;
        } else if (promedio >= 8) {
            beca = 2000;
        } else if (promedio >= 6) {
            beca = 100;
        } else {
            mensaje = "Recibirá carta de invitación";
        }
    }

    if (beca > 0) {
        document.getElementById("resultado").textContent =
            "Beca asignada: $" + beca;
    } else {
        document.getElementById("resultado").textContent = mensaje;
    }
}