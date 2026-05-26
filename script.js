// =====================
// NAVBAR — scroll shrink
// =====================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

// =====================
// MOBILE MENU TOGGLE
// =====================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.className = navLinks.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.querySelector('i').className = 'fas fa-bars';
  });
});

// =====================
// ACTIVE NAV LINK
// =====================
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

// =====================
// SCROLL REVEAL
// =====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skill bars when in view
      if (entry.target.classList.contains('skill-card')) {
        entry.target.classList.add('in-view');
        const bar = entry.target.querySelector('.skill-bar');
        const level = parseFloat(entry.target.dataset.level);
        if (bar) bar.style.width = (level * 100) + '%';
      }
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .skill-card').forEach(el => {
  revealObserver.observe(el);
});

// =====================
// TYPING EFFECT
// =====================
const words = ['ECE Student', 'Tech Enthusiast', 'AI & IoT Developer', 'Web Developer'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typingEl.textContent = currentWord.slice(0, ++charIndex);
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1400);
      return;
    }
  } else {
    typingEl.textContent = currentWord.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(type, isDeleting ? 45 : 95);
}

type();