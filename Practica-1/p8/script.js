function agregarTarea() {
    let validacionTarea = document.getElementById("tarea").value.trim();

    if (validacionTarea != "") {
        const tareas = document.getElementById("tareas");
        const tareaTexto = document.getElementById("tarea").value;

        const p = document.createElement("p");
        const a = document.createElement("a");

        p.textContent = "- " + tareaTexto + " ";

        a.textContent = "[eliminar]";
        a.href = "#";

        a.onclick = function () {
            tareas.removeChild(p);
        };

        p.appendChild(a);
        tareas.appendChild(p);
    } else {
        alert("El campo no puede estar vacío!")
    }


}