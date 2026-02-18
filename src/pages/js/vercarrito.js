const lista = document.getElementById("listaCarrito");
const totalSpan = document.getElementById("total");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

let total = 0;

if (carrito.length === 0) {
  lista.innerHTML = `
    <p class="text-center text-gray-600">
      Tu carrito está vacío 🛒
    </p>
  `;
} else {
  carrito.forEach((item, index) => {
    const precioNumero = parseFloat(item.precio.replace("$", ""));
    total += precioNumero;

    lista.innerHTML += `
      <div class="flex items-center gap-4 bg-white p-4 rounded-xl border border-[#8B1D1D]">
        <img src="${item.imagen}" class="h-20 w-20 object-cover rounded-lg">
        <div class="flex-1">
          <h3 class="font-semibold">${item.nombre}</h3>
          <p class="text-gray-600">${item.precio}</p>
        </div>
        <button onclick="eliminar(${index})"
          class="text-red-600 hover:underline">
          Quitar
        </button>
      </div>
    `;
  });
}

totalSpan.textContent = `$${total.toFixed(2)}`;

function eliminar(index) {
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  location.reload();
}
