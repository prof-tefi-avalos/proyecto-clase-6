import { actualizarCarrito, agregarAlCarrito } from "../carrito/cartHelper.js";

/*
Diferencia entre fetch con .then() y async/await con try/catch:

- .then() / fetch():
  • Maneja promesas encadenando lo que pasa cuando la promesa se cumple.
  • Se usa .then() para la respuesta exitosa y .catch() para errores.
  • Más lineal y útil para operaciones simples.

- async/await + try/catch:
  • Permite escribir código sin encadenar .then(), como si fuera sincrónico.
  • Se usa await para esperar la promesa y try/catch para capturar errores.
  • Código más legible y fácil de depurar cuando hay varias promesas.

Resumen: .then() es clásico y encadenado; async/await es más limpio y parecido a código secuencial.
*/


// -------------------------
// Variable global para almacenar todos los productos
// -------------------------
let productosGlobales = [];

// -------------------------
// Función para limpiar el contenedor de catálogo
// -------------------------
// Evitamos que se acumulen elementos viejos
function limpiarContenedor() {
  const contenedor = document.getElementById("catalogo");
  if (!contenedor) return;

  // Eliminamos todos los nodos hijos
  while (contenedor.firstChild) {
    contenedor.removeChild(contenedor.firstChild);
  }
}

// -------------------------
// Función para renderizar catálogo
// -------------------------
function cargarCatalogo(productos) {
  const contenedor = document.getElementById("catalogo");
  if (!contenedor) return;

  limpiarContenedor(); // Limpiamos el contenedor antes de renderizar

  // Iteramos sobre cada producto
  productos.forEach(p => {
    // Creamos la tarjeta principal
    const card = document.createElement("div");
    card.className = "card";

    // Creamos el link que lleva al detalle del producto
    const link = document.createElement("a");
    link.href = `../detalleProducto/detalleProducto.html?id=${p.id}`;

    // Imagen del producto
    const img = document.createElement("img");
    img.src = p.imagen;
    img.alt = p.nombre;

    // Nombre del producto
    const nombre = document.createElement("h2");
    nombre.textContent = p.nombre;

    // Descripción
    const desc = document.createElement("p");
    desc.textContent = p.descripcion;

    // Precio
    const precio = document.createElement("strong");
    precio.textContent = `$${p.precio}`;

    // Armamos el link con todos los elementos
    link.appendChild(img);
    link.appendChild(nombre);
    link.appendChild(desc);
    link.appendChild(precio);

    // Agregamos el link a la tarjeta
    card.appendChild(link);

    // Botón para añadir al carrito
    const btn = document.createElement("button");
    btn.textContent = "Añadir al carrito";
    btn.addEventListener("click", () => agregarAlCarrito(p));

    card.appendChild(btn);

    // Finalmente agregamos la tarjeta al contenedor
    contenedor.appendChild(card);
  });
}

// -------------------------
// Fetch de productos desde JSON
// -------------------------
fetch("../data/productos.json")
  .then(res => res.json())
  .then(productos => {
    productosGlobales = productos;  // Guardamos globalmente
    cargarCatalogo(productosGlobales);
    actualizarCarrito(); // Actualizamos contador del carrito
  })
  .catch(error => console.error("Error al cargar productos:", error));

// -------------------------
// Buscador
// -------------------------
document.addEventListener("DOMContentLoaded", () => {
  const inputBuscador = document.getElementById("buscador");
  if (!inputBuscador) return;

  // Escucha cada vez que se escribe algo en el input
  inputBuscador.addEventListener("input", () => {
    const texto = inputBuscador.value.toLowerCase();

    // Filtramos los productos según el texto ingresado
    const filtrados = productosGlobales.filter(p => p.nombre.toLowerCase().includes(texto));

    // Renderizamos solo los productos filtrados
    cargarCatalogo(filtrados);
  });
});



/*   async function cargarCatalogo() {
  try {
    // Esperamos la respuesta de fetch
    const res = await fetch('../data/productos.json');

    // Convertimos a JSON
    const productos = await res.json();

    const contenedor = document.getElementById("catalogo");

    productos.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";

      const link = document.createElement("a");
      link.href = `../detalleProducto/detalleProducto.html?id=${p.id}`;

      const img = document.createElement("img");
      img.src = p.imagen;
      img.alt = p.nombre;

      const h2 = document.createElement("h2");
      h2.textContent = p.nombre;

      const precio = document.createElement("strong");
      precio.textContent = `$${p.precio}`;

      link.append(img, h2, precio);
      card.appendChild(link);

      const btn = document.createElement("button");
      btn.textContent = "Añadir al carrito";
      btn.addEventListener("click", () => agregarAlCarrito(p));

      card.appendChild(btn);
      contenedor.appendChild(card);
    });

    actualizarCarrito();
  } catch (error) {
    console.error("Error al cargar productos:", error);
  }
} 
  
  cargarCatalogo();
  */

