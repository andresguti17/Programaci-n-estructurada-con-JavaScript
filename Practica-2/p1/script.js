class Cuenta {
    constructor(nombre, clave, saldo) {
        this.nombre = nombre;
        this.clave = clave;
        this.saldo = saldo;
    }

    depositar(monto) {
        this.saldo += monto;
    }

    retirar(monto) {

        if (monto > this.saldo) {
            return false;
        }

        this.saldo -= monto;
        return true;
    }

    consultarSaldo() {
        return this.saldo;
    }
}


let cuentas = [];

function crearCuenta() {

    const nombre = document.getElementById("nombre").value.trim();
    const clave = document.getElementById("clave").value
    const saldo = parseFloat(document.getElementById("saldo").value);

    if (nombre === "" || clave === "" || saldo < 0) {
        alert("Hay campos vacíos o incorrectos!");
    } else {
        const cuenta = new Cuenta(nombre, clave, saldo);

        cuentas.push(cuenta);

        document.getElementById("nombre").value = null;
        document.getElementById("clave").value = null;
        document.getElementById("saldo").value = null;

        alert("Cuenta creada correctamente!");
    }
}

function iniciarSesion() {

    const nombre = document.getElementById("nombre-sesion").value.trim();
    const clave = document.getElementById("clave-sesion").value;

    cuentas.forEach(cuenta => {
        if (nombre === cuenta.nombre && clave === cuenta.clave) {
            document.getElementById("operaciones").style.display = "block";
            document.getElementById("crear-cuenta").style.display = "none";
            document.getElementById("iniciar-sesion").style.display = "none";
        } else {
            alert("Hay campos vacíos o incorrectos!");
        }
    });
}

function cerrarSesion() {
    document.getElementById("nombre-sesion").value = null;
    document.getElementById("clave-sesion").value = null;
    document.getElementById("monto").value = null;


    document.getElementById("operaciones").style.display = "none";
    document.getElementById("crear-cuenta").style.display = "block";
    document.getElementById("iniciar-sesion").style.display = "block";
}

function depositar() {

    const nombre = document.getElementById("nombre-sesion").value;
    const monto = parseFloat(document.getElementById("monto").value);

    cuentas.forEach(cuenta => {
        if (nombre === cuenta.nombre) {
            if (monto > 0) {
                cuenta.depositar(monto);
                document.getElementById("resultado").innerText = "Depósito realizado. Nuevo saldo: $" + cuenta.consultarSaldo();
            } else {
                document.getElementById("resultado").innerText = "Error: El monto ingresado es inválido.";
            }

        }
    });
}


function retirar() {

    const nombre = document.getElementById("nombre-sesion").value;
    const monto = parseFloat(document.getElementById("monto").value);

    cuentas.forEach(cuenta => {
        if (nombre === cuenta.nombre) {
            if (monto > 0 && monto <= cuenta.saldo) {
                cuenta.retirar(monto);
                document.getElementById("resultado").innerText = "Retiro realizado. Nuevo saldo: $" + cuenta.consultarSaldo();
            } else {
                document.getElementById("resultado").innerText = "Error: El monto ingresado es inválido.";
            }
        }
    });
}


function consultar() {

    const nombre = document.getElementById("nombre-sesion").value;

    cuentas.forEach(cuenta => {
        if (nombre === cuenta.nombre) {
            document.getElementById("resultado").innerText = "Saldo actual: $" + cuenta.consultarSaldo();
        }
    });
}