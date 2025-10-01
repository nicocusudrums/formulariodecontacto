
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formulario-contacto");
    const mensajeExito = document.getElementById("mensaje-exito");

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const asunto = document.getElementById("asunto").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if (!nombre || !email || !asunto || !mensaje) {
            alert("Por favor, completa todos los campos.");
            return;
        }

        // Aquí podrías enviar los datos a un servidor con fetch()

        formulario.reset();
        mensajeExito.style.display = "block";

        setTimeout(() => {
            mensajeExito.style.display = "none";
        }, 4000);
    });
});