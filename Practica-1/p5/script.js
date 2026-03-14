function agregarTarea() {
    let validacionTarea = document.getElementById("tarea").value.trim();
    
    if (validacionTarea != "") {
        const tareas = document.getElementById("tareas");

        const tarea = document.getElementById("tarea").value;
        const espacio = document.createElement("br");

        tareas.innerHTML += "- " + tarea;
        tareas.appendChild(espacio);

        document.getElementById("tarea").value = null;
    } else {
        alert("El campo no puede estar vacío!")
    }

}