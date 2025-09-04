import { actualizarCarrito } from "./cartHelper.js";

// Actualiza el contador del carrito en el nav cuando se carga la página
actualizarCarrito();

const cont = document.getElementById("carrito-container"); // contenedor donde se mostrarán los items

function renderCarrito() {
  // Obtener carrito desde sessionStorage o un arreglo vacío si no hay nada
  const cart = JSON.parse(sessionStorage.getItem("cart")) || [];
  while (cont.firstChild) {
    cont.removeChild(cont.firstChild);
  } // limpiar el contenedor antes de renderizar

  if (!cart.length) {
    // Si no hay productos en el carrito
    cont.textContent = "El carrito está vacío";
    const totalDiv = document.getElementById("total-carrito");
    if (totalDiv) totalDiv.textContent = ""; // limpiar total si existe
    return;
  }

  // Recorremos cada producto en el carrito
  cart.forEach((p) => {
    const li = document.createElement("li"); // crear elemento de lista
    li.className = "carrito-item"; // clase para estilos

    // ---------------- Imagen ----------------
    const img = document.createElement("img");
    img.src = p.imagen; // URL de la imagen del producto
    img.alt = p.nombre; // texto alternativo

    // ---------------- Información ----------------
    const infoDiv = document.createElement("div");
    infoDiv.className = "info"; // contenedor de nombre y descripción

    const nombreSpan = document.createElement("span");
    nombreSpan.className = "nombre";
    nombreSpan.textContent = p.nombre; // nombre del producto

    const descSpan = document.createElement("span");
    descSpan.className = "descripcion";
    descSpan.textContent = p.descripcion || ""; // descripción, si existe

    infoDiv.appendChild(nombreSpan); // agregamos nombre al infoDiv
    infoDiv.appendChild(descSpan); // agregamos descripción

    // ---------------- Cantidad y Precio ----------------
    const cpDiv = document.createElement("div");
    cpDiv.className = "cantidad-precio"; // contenedor de cantidad y precio

    const cantidadDiv = document.createElement("div");
    cantidadDiv.className = "cantidad"; // sub-contenedor para botones y número

    const btnMenos = document.createElement("button");
    btnMenos.className = "menos";
    btnMenos.textContent = "-"; // botón para disminuir cantidad

    const spanCantidad = document.createElement("span");
    spanCantidad.className = "cantidad-num";
    spanCantidad.textContent = p.cantidad; // cantidad actual

    const btnMas = document.createElement("button");
    btnMas.className = "mas";
    btnMas.textContent = "+"; // botón para aumentar cantidad

    cantidadDiv.appendChild(btnMenos);
    cantidadDiv.appendChild(spanCantidad);
    cantidadDiv.appendChild(btnMas);

    const spanPrecio = document.createElement("span");
    spanPrecio.className = "precio";
    spanPrecio.textContent = `$${p.precio * p.cantidad}`; // precio total del producto

    const btnBorrar = document.createElement("button");
    btnBorrar.className = "borrar";
    btnBorrar.textContent = "Eliminar"; // botón para eliminar producto

    cpDiv.appendChild(cantidadDiv);
    cpDiv.appendChild(spanPrecio);
    cpDiv.appendChild(btnBorrar);

    // ---------------- Eventos ----------------

    // "+" aumenta la cantidad
    btnMas.addEventListener("click", () => {
      p.cantidad++; // sumamos 1
      spanCantidad.textContent = p.cantidad; // actualizamos número
      spanPrecio.textContent = `$${p.precio * p.cantidad}`; // actualizamos precio
      sessionStorage.setItem("cart", JSON.stringify(cart)); // guardamos cambios
      actualizarTotal(cart); // actualizar total
      actualizarCarrito(); // actualizar contador del nav
    });

    // "-" disminuye cantidad o elimina si es 1
    btnMenos.addEventListener("click", () => {
      if (p.cantidad > 1) {
        p.cantidad--; // restamos 1
      } else {
        const index = cart.findIndex((item) => item.id === p.id); // buscamos índice
        if (index > -1) cart.splice(index, 1); // eliminamos del arreglo
        li.remove(); // eliminamos del DOM
      }
      spanCantidad.textContent = p.cantidad; // actualizamos cantidad
      spanPrecio.textContent = `$${p.precio * p.cantidad}`; // actualizamos precio
      sessionStorage.setItem("cart", JSON.stringify(cart)); // guardamos cambios
      actualizarTotal(cart); // actualizar total
      actualizarCarrito(); // actualizar contador
    });

    // "Eliminar" borra el producto directamente
    btnBorrar.addEventListener("click", () => {
      const index = cart.findIndex((item) => item.id === p.id);
      if (index > -1) cart.splice(index, 1); // eliminamos del arreglo
      li.remove(); // eliminamos del DOM
      sessionStorage.setItem("cart", JSON.stringify(cart)); // guardamos cambios
      actualizarTotal(cart); // actualizar total
      actualizarCarrito(); // actualizar contador
    });

    // ---------------- Construcción final del li ----------------
    li.appendChild(img); // agregamos imagen
    li.appendChild(infoDiv); // agregamos info
    li.appendChild(cpDiv); // agregamos cantidad/precio

    cont.appendChild(li); // agregamos el item al contenedor
  });

  actualizarTotal(cart); // actualizar total al final
}

// ---------------- Función para actualizar total ----------------
function actualizarTotal(cart) {
  const totalDiv = document.getElementById("total-carrito");
  const total = cart.reduce((acc, p) => acc + p.precio * p.cantidad, 0); // suma total
  if (totalDiv) totalDiv.textContent = `Total: $${total}`;
}

// Renderizar el carrito al cargar
renderCarrito();
