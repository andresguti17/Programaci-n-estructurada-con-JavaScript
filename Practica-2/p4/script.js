class Producto{
    constructor(nombre, precio){
        this.nombre = nombre;
        this.precio = precio;
    }
}

class Carrito{

    constructor(){
        this.productos = [];
    }

    agregar(producto){
        this.productos.push(producto);
    }

    eliminar(index){
        this.productos.splice(index,1);
    }

    total(){

        let suma = 0;

        for(let producto of this.productos){
            suma += producto.precio;
        }

        return suma;
    }
}

const carrito = new Carrito();

function agregarProducto(){

    const nombre = document.getElementById("nombre").value.trim();
    const precio = document.getElementById("precio").value;

    if(nombre === "" || precio === ""){
        document.getElementById("resultado").innerText = "Error: todos los campos son obligatorios";
        return;
    }

    const producto = new Producto(nombre, parseFloat(precio));

    carrito.agregar(producto);

    const select = document.getElementById("listaProductos");
    const option = document.createElement("option");

    option.text = nombre + " - $" + precio;
    option.value = select.length;

    select.add(option);

    document.getElementById("resultado").innerText = "Producto agregado al carrito";
}


function eliminarProducto(){

    const select = document.getElementById("listaProductos");
    const index = select.value;

    if(index === ""){
        document.getElementById("resultado").innerText = "Seleccione un producto";
        return;
    }

    carrito.eliminar(index);

    select.remove(index);

    document.getElementById("resultado").innerText = "Producto eliminado";
}


function verTotal(){

    for (const producto of carrito.productos) {
        console.log(producto.nombre + " - " + producto.precio);
        document.getElementById("resultado").innerText += producto.nombre + " - " + producto.precio;
    } 
    

    const total = carrito.total();

    document.getElementById("resultado").innerText = "Total a pagar: $" + total;
}