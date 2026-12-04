/* ============================================
   SLIDER JS - Lucas Frete
   Slider simples para depoimentos
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var slider = document.querySelector('.testimonials-slider');
  if (!slider) return;

  var slides = slider.querySelectorAll('.testimonial');
  var dotsContainer = slider.querySelector('.slider-dots');
  var currentIndex = 0;
  var autoplayInterval;

  if (slides.length <= 1) return;

  // Create dots
  if (dotsContainer) {
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.classList.add('slider-dot');
      dot.setAttribute('aria-label', 'Depoimento ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function () {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    if (dotsContainer) {
      dotsContainer.children[currentIndex].classList.remove('active');
    }

    currentIndex = index;

    slides[currentIndex].classList.add('active');
    if (dotsContainer) {
      dotsContainer.children[currentIndex].classList.add('active');
    }
  }

  function nextSlide() {
    var next = (currentIndex + 1) % slides.length;
    goToSlide(next);
  }

  // Initialize: show first, hide rest
  slides.forEach(function (slide, i) {
    if (i === 0) {
      slide.classList.add('active');
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });

  // Override display with active class
  var style = document.createElement('style');
  style.textContent = '.testimonials-slider .testimonial { display: none; } .testimonials-slider .testimonial.active { display: block; } .slider-dot { width: 10px; height: 10px; border-radius: 50%; border: none; background: var(--color-light-gray); cursor: pointer; transition: background 0.3s; padding: 0; } .slider-dot.active { background: var(--color-accent); } .slider-dots { display: flex; justify-content: center; gap: 8px; margin-top: 1.5rem; }';
  document.head.appendChild(style);

  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  startAutoplay();

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
});
