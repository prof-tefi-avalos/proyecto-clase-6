# Catálogo de Productos con Carrito de Compras

## Descripción

Este proyecto implementa un **catálogo de productos interactivo con carrito de compras** para una tienda en línea. Permite mostrar productos desde un archivo JSON, navegar a un detalle individual de cada producto, y agregar productos al carrito manteniendo el conteo actualizado.

El proyecto está desarrollado con **HTML, CSS y JavaScript** puro, utilizando `fetch` para cargar los productos, `sessionStorage` para mantener el carrito durante la sesión, y técnicas de DOM manipulation para renderizar los productos y el carrito.

## Funcionalidades

- Mostrar un catálogo de productos con imagen, nombre, descripción y precio.
- Navegar a una vista de detalle de producto con información ampliada.
- Añadir productos al carrito, aumentando la cantidad si ya existe el producto.
- Modificar la cantidad de productos dentro del carrito desde la página del carrito.
- Eliminar productos del carrito.
- Contador de productos en el carrito visible en la barra de navegación.
- Cálculo del total del carrito en tiempo real.
- Manejo de errores al cargar los productos desde el JSON.

## Tecnologías utilizadas

- **HTML5**: Estructura de las páginas.
- **CSS3**: Estilos y diseño responsivo mediante grid y flexbox.
- **JavaScript (ES6)**: Lógica de interacción, manejo del DOM, fetch y almacenamiento en sessionStorage.
- **sessionStorage**: Para mantener el estado del carrito durante la sesión.
- **Fetch API**: Para consumir un archivo JSON con los productos.

## Estructura del proyecto

- `index.html`: Página principal.
- `catalogo.html`: Página con el catálogo de productos.
- `detalleProducto.html`: Página de detalle de un producto individual.
- `carrito.html`: Página que muestra los productos agregados al carrito.
- `style.css`: Archivo con todos los estilos del proyecto.
- `data/productos.json`: Archivo JSON con los productos.
- `carrito/cartHelper.js`: Funciones para agregar productos al carrito y actualizar el contador.
- `catalogo/catalogo.js`: Lógica para cargar y mostrar los productos del catálogo.

## Cómo funciona

1. **Carga de productos**: Se utiliza `fetch` para obtener los productos desde el JSON. Cada producto se transforma en una tarjeta (card) que contiene su imagen, nombre, descripción y precio.
2. **Detalle de producto**: Cada tarjeta contiene un enlace hacia la página de detalle, pasando el ID del producto por query string. Allí se muestran todos los detalles y un botón para agregar al carrito.
3. **Carrito de compras**: Al agregar un producto, se guarda en `sessionStorage`. Si el producto ya existe, se incrementa su cantidad. También se puede modificar la cantidad o eliminar el producto directamente desde la página del carrito.
4. **Contador de carrito**: Cada acción que modifica el carrito actualiza automáticamente el contador visible en la barra de navegación.
5. **Total del carrito**: Se calcula dinámicamente sumando la cantidad por precio de cada producto.

## Manejo de errores

- Si no se puede cargar el JSON, se muestra un mensaje en consola.
- Validaciones para evitar que se agreguen productos inexistentes o cantidades negativas.

## Uso

1. Abrir `catalogo.html` en un navegador.
2. Navegar por el catálogo y hacer clic en un producto para ver su detalle.
3. Añadir productos al carrito.
4. Ir a la página del carrito para modificar cantidades o eliminar productos.
5. El contador y el total se actualizan automáticamente.

## Notas

- Todas las operaciones se realizan en el navegador, sin backend.
- Los datos del carrito se mantienen solo durante la sesión, gracias a `sessionStorage`.
- Se puede reemplazar el JSON con productos reales para simular un catálogo más grande.
