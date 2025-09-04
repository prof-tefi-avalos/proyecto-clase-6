import { actualizarCarrito, agregarAlCarrito } from '../carrito/cartHelper.js';

// Obtener el ID del producto desde la URL
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

// Cargar productos desde el JSON
fetch('../data/productos.json')
  .then(res => res.json())
  .then(productos => {
    // Buscar el producto con el ID correspondiente
    const producto = productos.find(p => p.id === id);
    if (!producto) return; // Si no existe, salir de la función

    // Obtener el contenedor donde se mostrará el detalle
    const cont = document.getElementById("detalle-producto");
    if (!cont) return;

    // Crear la imagen del producto
    const img = document.createElement("img");
    img.src = producto.imagen;
    img.alt = producto.nombre;

    // Crear el contenedor de info
    const infoDiv = document.createElement("div");
    infoDiv.className = "info";

    // Nombre del producto
    const h1 = document.createElement("h1");
    h1.textContent = producto.nombre;

    // Descripción del producto
    const pDesc = document.createElement("p");
    pDesc.textContent = producto.descripcion;

    // Precio del producto
    const pPrecio = document.createElement("p");
    pPrecio.className = "precio";
    pPrecio.textContent = `$${producto.precio}`;

    // Botón de agregar al carrito
    const btnAgregar = document.createElement("button");
    btnAgregar.id = "add-to-cart";
    btnAgregar.textContent = "Añadir al carrito";

    // Evento del botón
    btnAgregar.addEventListener("click", () => agregarAlCarrito(producto));

    // Armar la infoDiv
    infoDiv.append(h1, pDesc, pPrecio, btnAgregar);

    // Agregar todo al contenedor principal
    cont.append(img, infoDiv);

    // Actualizar el contador del carrito en el nav
    actualizarCarrito();
  })
  .catch(error => {
    console.error("Error al cargar producto:", error);
  });
