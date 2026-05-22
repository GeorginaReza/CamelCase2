function calcular35() {
    let nombre1 = document.getElementById("nombre1").value;
    let edad1 = parseInt(document.getElementById("edad1").value);

    let nombre2 = document.getElementById("nombre2").value;
    let edad2 = parseInt(document.getElementById("edad2").value);

    let nombre3 = document.getElementById("nombre3").value;
    let edad3 = parseInt(document.getElementById("edad3").value);

    if (edad1 <= edad2 && edad1 <= edad3) {
        document.getElementById("nombree").textContent = "La persona más joven es: " + nombre1;
        document.getElementById("Edad").textContent = "Edad: " + edad1;
    }
    else if (edad2 <= edad1 && edad2 <= edad3) {
        document.getElementById("nombree").textContent = "La persona más joven es: " + nombre2;
        document.getElementById("Edad").textContent = "Edad: " + edad2;
    }
    else {
        document.getElementById("nombree").textContent = "La persona más joven es: " + nombre3;
        document.getElementById("Edad").textContent = "Edad: " + edad3;
    }
}