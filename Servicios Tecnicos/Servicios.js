document.addEventListener("DOMContentLoaded", () => {
    // Año actual en el pie de página
    const anioElemento = document.getElementById("anioActual");
    if (anioElemento) {
        anioElemento.textContent = new Date().getFullYear();
    }

    // Copiar correo electrónico
    const btnCopiar = document.getElementById("btnCopiarCorreo");
    const estadoCopia = document.getElementById("estadoCopia");
    const correoOficial = "jatza0522@gmail.com";

    if (btnCopiar && estadoCopia) {
        btnCopiar.addEventListener("click", () => {
            navigator.clipboard.writeText(correoOficial)
                .then(() => {
                    estadoCopia.textContent = "Correo copiado: " + correoOficial;
                    setTimeout(() => {
                        estadoCopia.textContent = "";
                    }, 3000);
                })
                .catch(() => {
                    estadoCopia.textContent = "Correo: " + correoOficial;
                });
        });
    }

    // Ampliar imágenes al hacer clic
    const modal = document.getElementById("visorModal");
    const modalImg = document.getElementById("visorImagen");
    const modalTexto = document.getElementById("visorTexto");
    const btnCerrar = document.getElementById("cerrarVisor");
    const fotos = document.querySelectorAll(".img-ampliable");

    fotos.forEach((foto) => {
        foto.addEventListener("click", () => {
            if (modal && modalImg && modalTexto) {
                modal.style.display = "flex";
                modalImg.src = foto.src;
                modalTexto.textContent = foto.alt;
            }
        });
    });

    if (btnCerrar && modal) {
        btnCerrar.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    if (modal) {
        modal.addEventListener("click", (evento) => {
            if (evento.target === modal) {
                modal.style.display = "none";
            }
        });
    }
});