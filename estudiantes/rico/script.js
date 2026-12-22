document.addEventListener("DOMContentLoaded", () => {

  // ANIMACIÓN DEL CONTENEDOR
  const contenedor = document.querySelector(".contenedor");

  if (contenedor) {
    contenedor.classList.add("animar");
  }

  // EFECTO EN LA FOTO DE PERFIL
  const foto = document.querySelector(".foto-perfil");

  if (foto) {
    foto.addEventListener("mouseenter", () => {
      foto.style.transform = "scale(1.05)";
    });

    foto.addEventListener("mouseleave", () => {
      foto.style.transform = "scale(1)";
    });
  }

  // ACORDEÓN
  const botones = document.querySelectorAll(".acordeon-btn");

  botones.forEach(btn => {
    btn.addEventListener("click", () => {

      const contenido = btn.nextElementSibling;

      if (!contenido || !contenido.classList.contains("acordeon-contenido")) {
        return;
      }

      document.querySelectorAll(".acordeon-contenido").forEach(c => {
        if (c !== contenido) {
          c.classList.remove("activo");
        }
      });

      contenido.classList.toggle("activo");

    });
  });

  // CARRUSEL DE IMÁGENES
  const slides = document.querySelectorAll(".carousel-fade .slide");
  const anterior = document.querySelector(".carousel-fade .prev");
  const siguiente = document.querySelector(".carousel-fade .next");

  let indice = 0;

  function mostrarSlide(nuevoIndice) {

    slides[indice].classList.remove("active");

    indice = (nuevoIndice + slides.length) % slides.length;

    slides[indice].classList.add("active");

  }

  if (slides.length > 0 && anterior && siguiente) {

    anterior.addEventListener("click", () => {
      mostrarSlide(indice - 1);
    });

    siguiente.addEventListener("click", () => {
      mostrarSlide(indice + 1);
    });

  }

});

// FUNCIÓN DE LAS PESTAÑAS
function abrirEtapa(event, etapa) {

  const contenidos = document.querySelectorAll(".tab-content");
  const botones = document.querySelectorAll(".tab-btn");

  contenidos.forEach(contenido => {
    contenido.classList.remove("active");
  });

  botones.forEach(boton => {
    boton.classList.remove("active");
  });

  document.getElementById(etapa).classList.add("active");

  event.currentTarget.classList.add("active");

}