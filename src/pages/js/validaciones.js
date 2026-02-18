
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContacto");

  const nombre = document.getElementById("nombre");
  const telefono = document.getElementById("telefono");
  const correo = document.getElementById("correo");
  const mensaje = document.getElementById("mensaje");

  const mensajeExito = document.getElementById("mensajeExito");
  const btnEnviar = document.getElementById("btnEnviar");

  const bordeNormal = "border-2 border-[#8B1D1D]/40";
  const bordeError = "border-2 border-red-500";

  const setError = (input) => {
    input.classList.remove("border-[#8B1D1D]/40");
    input.classList.remove("border-[#8B1D1D]");
    input.classList.add("border-red-500");
    const span = input.parentElement.querySelector("span");
    if (span) span.classList.remove("hidden");
  };

  const clearError = (input) => {
    input.classList.remove("border-red-500");
    input.classList.add("border-[#8B1D1D]/40");
    const span = input.parentElement.querySelector("span");
    if (span) span.classList.add("hidden");
  };

  const validarNombre = () => {
    const v = nombre.value.trim();
    const ok = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]{3,40}$/.test(v);
    ok ? clearError(nombre) : setError(nombre);
    return ok;
  };

  const validarTelefono = () => {
    const v = telefono.value.trim();
    const ok = /^09\d{8}$/.test(v);
    ok ? clearError(telefono) : setError(telefono);
    return ok;
  };

  const validarCorreo = () => {
    const v = correo.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    ok ? clearError(correo) : setError(correo);
    return ok;
  };

  const validarMensaje = () => {
    const v = mensaje.value.trim();
    const ok = v.length >= 10;
    ok ? clearError(mensaje) : setError(mensaje);
    return ok;
  };

  nombre.addEventListener("input", validarNombre);
  telefono.addEventListener("input", validarTelefono);
  correo.addEventListener("input", validarCorreo);
  mensaje.addEventListener("input", validarMensaje);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    mensajeExito.classList.add("hidden");

    const okNombre = validarNombre();
    const okTelefono = validarTelefono();
    const okCorreo = validarCorreo();
    const okMensaje = validarMensaje();

    if (okNombre && okTelefono && okCorreo && okMensaje) {
      btnEnviar.disabled = true;
      btnEnviar.classList.add("opacity-80", "cursor-not-allowed");

      mensajeExito.classList.remove("hidden");

      form.reset();

      setTimeout(() => {
        location.reload();
      }, 700);
    }
  });
});
