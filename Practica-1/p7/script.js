function calcular(btn) {
    const numero1 = document.getElementById("numero1");
    const numero2 = document.getElementById("numero2");

    const valorNumero1 = Number(numero1.value);
    const valorNumero2 = Number(numero2.value);

    let operacion;

    switch (btn.value) {
        case "btnSumar":
            operacion = valorNumero1 + valorNumero2;
            break;
        case "btnRestar":
            operacion = valorNumero1 - valorNumero2;
            break;
        case "btnMultiplicar":
            operacion = valorNumero1 * valorNumero2;
            break;
        case "btnDividir":
            operacion = valorNumero1 / valorNumero2;
            break;
    }

    
    resultado.innerHTML = "Resultado: " + operacion;
}