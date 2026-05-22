function calcular39() {
    let tipo = document.getElementById("tipo").value.toUpperCase();
    let edad = parseInt(document.getElementById("edad").value);
    let alcohol = document.getElementById("alcohol").value.toLowerCase();
    let lentes = document.getElementById("lentes").value.toLowerCase();
    let enfermedad = document.getElementById("enfermedad").value.toLowerCase();

    let costoBase = 0;
    let cargos = 0;

    if (tipo === "A") {
        costoBase = 1200;
    } else {
        costoBase = 950;
    }

    if (alcohol === "si") {
        cargos += costoBase * 0.10;
    }

    if (lentes === "si") {
        cargos += costoBase * 0.05;
    }

    if (enfermedad === "si") {
        cargos += costoBase * 0.05;
    }

    if (edad > 40) {
        cargos += costoBase * 0.20;
    } else {
        cargos += costoBase * 0.10;
    }

    let total = costoBase + cargos;

    document.getElementById("resultado").textContent =
        "Costo total: $" + total;
}