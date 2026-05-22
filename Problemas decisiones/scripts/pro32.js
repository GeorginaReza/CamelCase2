function calcular32() {
    let horas =parseInt(document.getElementById("horas").value);
    let pagoh=parseInt(document.getElementById("pagoh" ).value);
    if (horas >40){ 
       document.getElementById("resultado").textContent = "Si puedes votar.";
    } 
     else {
        document.getElementById("resultado").textContent = "No puedes votar.";
    }
}