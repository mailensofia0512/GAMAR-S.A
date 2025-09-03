/* Carrusel 1 */
let indice = 0;
const carrusel = document.getElementById("carrusel");
const fotos = carrusel ? carrusel.children : [];
const total = fotos.length;

const indicadoresCont = document.getElementById("indicadores");

// Crear indicadores
for (let i = 0; i < total; i++) {
  const dot = document.createElement("span");
  dot.classList.add("indicador");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => moverCarrusel(i - indice));
  indicadoresCont.appendChild(dot);
}

const indicadores = document.querySelectorAll(".indicador");

function moverCarrusel(direccion) {
  indice = (indice + direccion + total) % total;
  carrusel.style.transform = `translateX(-${indice * 100}%)`;
  actualizarIndicadores();
}

function actualizarIndicadores() {
  indicadores.forEach((dot, i) => {
    dot.classList.toggle("active", i === indice);
  });
}

// Autoplay cada 4 segundos
setInterval(() => {
  moverCarrusel(1);
}, 4000);


/* Lightbox */
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const closeBtn = lightbox.querySelector('.close');
  const prevBtn = lightbox.querySelector('.prev');
  const nextBtn = lightbox.querySelector('.next');
  
  // Seleccionamos las imágenes, no los divs
  const thumbs = document.querySelectorAll('.thumb img');

  let index = 0;

  function showLightbox(i) {
    index = i;
    lightboxImg.src = thumbs[index].src;
    lightbox.style.display = 'flex';
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => showLightbox(i)));

  closeBtn.addEventListener('click', () => lightbox.style.display = 'none');

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + thumbs.length) % thumbs.length;
    lightboxImg.src = thumbs[index].src;
  });

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % thumbs.length;
    lightboxImg.src = thumbs[index].src;
  });

  // Cerrar si clickeas fuera de la imagen
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.style.display = 'none';
  });
});


