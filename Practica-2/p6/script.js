class Libro{

    constructor(titulo, autor){
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    prestar(){
        if(this.disponible){
            this.disponible = false;
            return "Libro prestado";
        }
        else{
            return "El libro no está disponible";
        }
    }

    devolver(){
        this.disponible = true;
        return "Libro devuelto";
    }

    info(){
        let estado = this.disponible ? "Disponible" : "Prestado";

        return "Título: " + this.titulo + " | Autor: " + this.autor +" | Estado: " + estado;
    }
}

let biblioteca = [];

function registrarLibro(){

    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();

    if(titulo === "" || autor === ""){
        document.getElementById("resultado").innerText = "Error: todos los campos son obligatorios";
        return;
    }

    const libro = new Libro(titulo, autor);

    biblioteca.push(libro);

    const select = document.getElementById("libros");
    const option = document.createElement("option");

    option.text = titulo;
    option.value = biblioteca.length - 1;

    select.add(option);

    document.getElementById("resultado").innerText = "Libro registrado correctamente";
}

function prestarLibro(){

    const index = document.getElementById("libros").value;

    const mensaje = biblioteca[index].prestar();

    document.getElementById("resultado").innerText = mensaje;
}

function devolverLibro(){

    const index = document.getElementById("libros").value;

    const mensaje = biblioteca[index].devolver();

    document.getElementById("resultado").innerText = mensaje;
}

function consultarLibro(){

    const index = document.getElementById("libros").value;

    document.getElementById("resultado").innerText = biblioteca[index].info();
}