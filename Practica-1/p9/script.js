let segundos = 0;
let intervalo;

const contador = document.getElementById("contador");

document.getElementById("btnIniciar").addEventListener("click", iniciar);
document.getElementById("btnDetener").addEventListener("click", detener);
document.getElementById("btnReiniciar").addEventListener("click", reiniciar);

function iniciar() {

    intervalo = setInterval(function () {
        segundos++;
        contador.textContent = segundos;
    }, 1000);

}

function detener() {
    clearInterval(intervalo);
}

function reiniciar() {
    clearInterval(intervalo);
    segundos = 0;
    contador.textContent = segundos;
}