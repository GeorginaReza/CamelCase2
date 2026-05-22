function calcular33() {
    let pre =parseInt(document.getElementById("pre").value);
    if (pre <=10){
        document.getElementById("resultado").textContent = "Puedes comprar una tarjeta bonita.";
    }
    else if (pre <=100)  {
        document.getElementById("resultado").textContent = "Puedes comprar unos chocolates.";
    }
    else if (pre <=250)  {
        document.getElementById("resultado").textContent = "Puedes comprar unas flores.";
    }
    else if (pre >251)  {
        document.getElementById("resultado").textContent = "Puedes comprar un anillo.";
    }
    else {
        document.getElementById("resultado").textContent = "Ponte a chambear.";

    }
}