function calcular311() {
    let anios = parseInt(document.getElementById("anios").value);
    let bono = 0;

    if (anios >= 1 && anios <= 5) {
        bono = anios * 100;
    } else if (anios > 5) {
        bono = 1000;
    } else {
        bono = 0;
    }

    document.getElementById("resultado").textContent =
        "Bono: $" + bono;
}