class Producto{

    constructor(nombre, precio, cantidad){
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    valorProducto(){
        return this.precio * this.cantidad;
    }

    info(){
        return "Producto: " + this.nombre + " | Precio: $" + this.precio + " | Cantidad: " + this.cantidad;
    }
}

let inventario = [];

function registrarProducto(){

    const nombre = document.getElementById("nombre").value.trim();
    const precio = document.getElementById("precio").value;
    const cantidad = document.getElementById("cantidad").value;

    if(nombre === "" || precio === "" || cantidad === ""){
        document.getElementById("resultado").innerText = "Error: todos los campos son obligatorios";
        return;
    }

    const producto = new Producto(nombre, parseFloat(precio), parseInt(cantidad));

    inventario.push(producto);

    const select = document.getElementById("productos");
    const option = document.createElement("option");

    option.text = nombre;
    option.value = inventario.length - 1;

    select.add(option);

    document.getElementById("resultado").innerText = "Producto registrado correctamente";
}

function consultarProducto(){

    const index = document.getElementById("productos").value;

    const producto = inventario[index];

    document.getElementById("resultado").innerText = producto.info();
}

function calcularInventario(){

    let total = 0;

    for(let producto of inventario){
        total += producto.valorProducto();
    }

    document.getElementById("resultado").innerText = "Valor total del inventario: $" + total;
}