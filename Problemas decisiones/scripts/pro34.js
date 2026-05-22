function calcular34() {
    let horas =parseInt(document.getElementById("horas").value);
    if (horas <=2){
        pago=horas*5
        document.getElementById("pagar").textContent = "Dinero a pagar:"+pago;
    }
    else if (horas>2 && horas<=5)  {
        pago= (2*5)+((horas-2)*4)
        document.getElementById("pagar").textContent = "Dinero a pagar:"+pago;
    }
    else if (horas>5 && horas<=10)  {
        pago=(2*5)+(3*4)+((horas-5)*3)
        document.getElementById("pagar").textContent = "Dinero a pagar:"+pago;
    }
    else if (horas>10)  {
        pago=(2*5)+(3*4)+(5*3)+((horas-10)*2)
        document.getElementById("pagar").textContent = "Dinero a pagar:"+pago;
    }

}