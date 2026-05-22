function calcular310() {
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);
    let costoKm = parseFloat(document.getElementById("costoKm").value);

    let mexico = 750 * 2 * costoKm;
    let pv = 800 * 2 * costoKm;
    let acapulco = 1200 * 2 * costoKm;
    let cancun = 1800 * 2 * costoKm;

    let resultado = "";

    if (presupuesto >= cancun) {
        resultado = "Puedes ir a Cancún";
    } else if (presupuesto >= acapulco) {
        resultado = "Puedes ir a Acapulco";
    } else if (presupuesto >= pv) {
        resultado = "Puedes ir a Puerto Vallarta";
    } else if (presupuesto >= mexico) {
        resultado = "Puedes ir a México";
    } else {
        resultado = "No puedes viajar, te quedas en casa";
    }

    document.getElementById("resultado").textContent = resultado;
}