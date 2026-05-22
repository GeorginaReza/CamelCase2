function calcular31() {
    let edad =parseInt(document.getElementById("edad").value);
    if (edad >= 18) {
       document.getElementById("resultado").textContent = "Si puedes votar.";
    } 
     else {
        document.getElementById("resultado").textContent = "No puedes votar.";
    }
}