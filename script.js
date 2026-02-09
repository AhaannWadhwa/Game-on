// TGC Landing Page - Minimal Interactive Functionality

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Only prevent default if it's not just "#"
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all elements with fade-in-up class
document.querySelectorAll('.fade-in-up').forEach(element => {
  observer.observe(element);
});

// Animate progress bars on hero card visibility
const heroCard = document.querySelector('.hero-card');
const progressBars = document.querySelectorAll('.progress-fill');

if (heroCard) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Trigger progress bar animations after a short delay
        setTimeout(() => {
          progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.width = width;
            }, 100);
          });
        }, 300);
        
        heroObserver.unobserve(heroCard);
      }
    });
  }, { threshold: 0.3 });
  
  heroObserver.observe(heroCard);
}

// Add stagger effect to grid items
const addStaggerAnimation = (selector, baseDelay = 100) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.style.animationDelay = `${index * baseDelay}ms`;
  });
};

// Apply stagger to various grids
window.addEventListener('DOMContentLoaded', () => {
  addStaggerAnimation('.testimonial-card', 150);
  addStaggerAnimation('.step-card', 100);
  addStaggerAnimation('.audience-card', 150);
});

// Optional: Log page load for debugging
console.log('TGC Landing Page Loaded');
