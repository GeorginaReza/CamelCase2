function calcular36() {
    let precio = parseFloat(document.getElementById("precio").value);
    let descuento = 0;
    let total = 0;

    if (precio >= 200) {
        descuento = precio * 0.15;
    } else if (precio > 100 && precio < 200) {
        descuento = precio * 0.12;
    } else {
        descuento = precio * 0.10;
    }

    total = precio - descuento;

    document.getElementById("descuento").textContent =
        "Descuento: $" + descuento;

    document.getElementById("total").textContent =
        "Total a pagar: $" + total;
}