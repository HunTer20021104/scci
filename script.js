(function() {
  // Mobile nav toggle (unchanged)
  const burger = document.getElementById('hamburger');
  const nav = document.getElementById('nav-links');
  if(burger && nav) {
    burger.addEventListener('click', ()=>{
      const open = nav.classList.toggle('show');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  // Active link by pathname (unchanged)
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) { 
      a.classList.add('is-active'); 
      a.setAttribute('aria-current','page'); 
    }
  });

  // 3D Carousel Functionality
  const carousel = document.querySelector('.carousel');
  const items = document.querySelectorAll('.carousel__item');
  const indicators = document.querySelectorAll('.carousel__indicator');
  let currentIndex = 0;
  let interval;

  function rotateCarousel() {
    const angle = currentIndex * -90;
    carousel.style.transform = `rotateY(${angle}deg)`;
    
    // Update indicators
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === currentIndex);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % items.length;
    rotateCarousel();
  }

  function startAutoRotation() {
    interval = setInterval(nextSlide, 5000);
  }

  function stopAutoRotation() {
    clearInterval(interval);
  }

  // Initialize carousel
  if (carousel) {
    startAutoRotation();
    
    // Pause on hover
    carousel.parentElement.addEventListener('mouseenter', stopAutoRotation);
    carousel.parentElement.addEventListener('mouseleave', startAutoRotation);
    
    // Indicator controls
    indicators.forEach(indicator => {
      indicator.addEventListener('click', () => {
        currentIndex = parseInt(indicator.dataset.index);
        rotateCarousel();
        stopAutoRotation();
        startAutoRotation();
      });
    });
  }

  // Touch support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  if (carousel) {
    carousel.parentElement.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoRotation();
    }, {passive: true});
    
    carousel.parentElement.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoRotation();
    }, {passive: true});
  }

  function handleSwipe() {
    const threshold = 50;
    if (touchEndX < touchStartX - threshold) {
      // Swipe left - next
      nextSlide();
    } else if (touchEndX > touchStartX + threshold) {
      // Swipe right - previous
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      rotateCarousel();
    }
  }
})();

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / 200; // Speed

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
}

// Trigger on scroll
let countersStarted = false;
window.addEventListener('scroll', () => {
  const statsSection = document.querySelector('.stats');
  const sectionTop = statsSection.offsetTop;
  if (!countersStarted && window.scrollY + window.innerHeight > sectionTop) {
    animateCounters();
    countersStarted = true;
  }
});
