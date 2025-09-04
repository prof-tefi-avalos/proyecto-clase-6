import { actualizarCarrito, agregarAlCarrito } from "../carrito/cartHelper.js";

fetch("../data/productos.json")
  .then(res => res.json())
  .then(productos => {
    const contenedor = document.getElementById("catalogo");
    if (!contenedor) return;

    productos.forEach(p => {
      const card = document.createElement("div");
      card.className = "card"; // Card principal

      // Link solo con imagen y título
      const link = document.createElement("a");
      link.href = `../detalleProducto/detalleProducto.html?id=${p.id}`;

      const img = document.createElement("img");
      img.src = p.imagen;
      img.alt = p.nombre;

      const h2 = document.createElement("h2");
      h2.textContent = p.nombre;

      link.append(img, h2);

      // Descripción fuera del link
      const desc = document.createElement("p");
      desc.textContent = p.descripcion;

      // Precio
      const precio = document.createElement("strong");
      precio.textContent = `$${p.precio}`;
      precio.className = "precio";

      // Botón agregar al carrito
      const btn = document.createElement("button");
      btn.textContent = "Añadir al carrito";
      btn.addEventListener("click", () => agregarAlCarrito(p));

      // Armamos la card
      card.append(link, desc, precio, btn);
      contenedor.appendChild(card);
    });

    actualizarCarrito();
  })
  .catch(error => console.error("Error cargando productos:", error));
