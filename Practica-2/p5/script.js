class Vehiculo{

    constructor(nombre){
        this.nombre = nombre;
        this.velocidad = 0;
    }

    acelerar(valor){
        this.velocidad += valor;
    }

    frenar(valor){

        this.velocidad -= valor;

        if(this.velocidad < 0){
            this.velocidad = 0;
        }
    }

    estado(){
        return "Vehículo: " + this.nombre + " | Velocidad actual: " + this.velocidad + " km/h";
    }
}

let listaVehiculos = [];

function registrarVehiculo(){

    const nombre = document.getElementById("nombre").value.trim();

    if(nombre === ""){
        document.getElementById("resultado").innerText = "Error: el nombre no puede estar vacío";
        return;
    }

    const vehiculo = new Vehiculo(nombre);

    listaVehiculos.push(vehiculo);

    const select = document.getElementById("vehiculos");
    const option = document.createElement("option");

    option.text = nombre;
    option.value = listaVehiculos.length - 1;

    select.add(option);

    document.getElementById("resultado").innerText = "Vehículo registrado";
}

function acelerar(){

    const index = document.getElementById("vehiculos").value;
    const velocidad = document.getElementById("velocidad").value;

    if(velocidad === ""){
        document.getElementById("resultado").innerText = "Ingrese una velocidad";
        return;
    }

    listaVehiculos[index].acelerar(parseFloat(velocidad));

    estado();
}

function frenar(){

    const index = document.getElementById("vehiculos").value;
    const velocidad = document.getElementById("velocidad").value;

    if(velocidad === ""){
        document.getElementById("resultado").innerText = "Ingrese una velocidad";
        return;
    }

    listaVehiculos[index].frenar(parseFloat(velocidad));

    estado();
}

function estado(){

    const index = document.getElementById("vehiculos").value;

    document.getElementById("resultado").innerText = listaVehiculos[index].estado();
}