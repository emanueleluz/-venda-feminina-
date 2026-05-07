const slides = document.querySelectorAll(".slide");
let slideAtual = 0;

function mostrarSlide(indice) {
  slides.forEach((slide, posicao) => {
    slide.classList.toggle("active", posicao === indice);
  });
}

function avancarSlide() {
  if (!slides.length) {
    return;
  }

  slideAtual = (slideAtual + 1) % slides.length;
  mostrarSlide(slideAtual);
}

if (slides.length > 1) {
  setInterval(avancarSlide, 4000);
}
