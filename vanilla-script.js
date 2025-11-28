// Smooth scroll functionality
document.querySelectorAll('[data-scroll]').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = button.getAttribute('data-scroll');
    const targetSection = document.getElementById(targetId);
    
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Navbar scroll effect and active section tracking
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateNavbar() {
  // Add/remove scrolled class
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active section
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    
    if (window.scrollY >= sectionTop - 200) {
      currentSection = section.getAttribute('id');
    }
  });

  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-scroll') === currentSection) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateNavbar);

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in-scroll elements
document.querySelectorAll('.fade-in-scroll').forEach(element => {
  observer.observe(element);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Tack för ditt meddelande! Vi hör av oss snart.');
    contactForm.reset();
  });
}

// Hero CTA hover effect enhancement
const heroCta = document.querySelector('.hero-cta');
if (heroCta) {
  heroCta.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
  });
  
  heroCta.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
}

// Email link hover animation
const emailLink = document.querySelector('.email-link');
if (emailLink) {
  emailLink.addEventListener('mouseenter', function() {
    const arrow = this.querySelector('.arrow');
    arrow.style.transform = 'translateX(10px)';
  });
  
  emailLink.addEventListener('mouseleave', function() {
    const arrow = this.querySelector('.arrow');
    arrow.style.transform = 'translateX(0)';
  });
}

// Initialize navbar state on load
updateNavbar();

// Mobile menu functionality (basic structure)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    // You can add mobile menu functionality here
    alert('Mobile menu - implement fullscreen overlay here');
  });
}

// Log ready state
console.log('Studio website loaded successfully! 🎉');