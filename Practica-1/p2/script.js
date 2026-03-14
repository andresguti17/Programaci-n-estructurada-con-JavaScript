function mostrarSuma() {
    const resultado = document.getElementById("resultado");

    const numero1 = document.getElementById("numero1");
    const numero2 = document.getElementById("numero2");

    const valorNumero1 = Number(numero1.value);
    const valorNumero2 = Number(numero2.value);

    let suma = valorNumero1 + valorNumero2;
    resultado.innerHTML = "Resultado: " + suma;
}