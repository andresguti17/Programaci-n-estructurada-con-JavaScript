class Estudiante{

    constructor(nombre, programa, nota){
        this.nombre = nombre;
        this.programa = programa;
        this.nota = nota;
    }

    aprobado(){
        if(this.nota >= 3){
            return "Aprobó";
        }
        else{
            return "No aprobó";
        }
    }

    info(){
        return "Nombre: " + this.nombre + " | Programa: " + this.programa + " | Nota: " + this.nota + " | Resultado: " + this.aprobado();
    }
}

let listaEstudiantes = [];

function registrarEstudiante(){

    const nombre = document.getElementById("nombre").value.trim();
    const programa = document.getElementById("programa").value.trim();
    const nota = document.getElementById("nota").value;

    if(nombre === "" || programa === "" || nota === ""){
        document.getElementById("resultado").innerText = "Error: todos los campos son obligatorios";
        return;
    }

    const estudiante = new Estudiante(nombre, programa, parseFloat(nota));

    listaEstudiantes.push(estudiante);

    const select = document.getElementById("estudiantes");
    const option = document.createElement("option");

    option.text = nombre;
    option.value = listaEstudiantes.length - 1;

    select.add(option);

    document.getElementById("resultado").innerText = "Estudiante registrado correctamente";
}

function mostrarEstudiante(){

    const index = document.getElementById("estudiantes").value;

    const estudiante = listaEstudiantes[index];

    document.getElementById("resultado").innerText = estudiante.info();
}