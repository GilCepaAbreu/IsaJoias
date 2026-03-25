// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Update Scroll on raf
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Navbar Glassmorphism on Scroll
const navbar = document.querySelector('.navbar');
lenis.on('scroll', (e) => {
  if (e.animatedScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Intersection Observer for Reveal Animations
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealOptions = {
  root: null,
  rootMargin: '0px 0px -15% 0px', // Trigger when 15% of bottom viewport is reached
  threshold: 0
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target); // Stop observing once active
    }
  });
}, revealOptions);

revealElements.forEach(el => observer.observe(el));

// Parallax header effect with Lenis
const heroBg = document.querySelector('.hero-bg');
const heroVideo = document.querySelector('.hero-video');
const heroContent = document.querySelector('.hero-content');

lenis.on('scroll', (e) => {
  const scrolled = e.scroll;
  
  if (heroBg && scrolled < window.innerHeight) {
    // Parallax background
    heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  
  if (heroVideo && scrolled < window.innerHeight) {
      heroVideo.style.transform = `translateY(${scrolled * 0.2}px)`;
  }

  if (heroContent && scrolled < window.innerHeight) {
    // Fade out and translate content slightly
    heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
    heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 1.5;
  }
});
