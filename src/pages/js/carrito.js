// CARRITO 

// Obtener carrito guardado o crear uno nuevo
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Obtener el contador del nav (el span que tiene el 0)
const contador = document.querySelector(
  "nav .ml-4 span"
);

function actualizarContador() {
  if (contador) {
    contador.textContent = carrito.length;
  }
}

document.querySelectorAll(".agregar").forEach((boton) => {
  boton.addEventListener("click", () => {
    const producto = boton.closest(".producto");

    const nombre = producto.querySelector(".nombre").textContent.trim();
    const precio = producto.querySelector("span").textContent.trim();
    const imagen = producto.querySelector("img").src;

    const item = {
      nombre,
      precio,
      imagen
    };

    carrito.push(item);

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
  });
});

actualizarContador();
