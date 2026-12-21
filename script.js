// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(anchor.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Sticky header background change on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.background = '#fff';
    header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
  } else {
    header.style.background = 'transparent';
    header.style.boxShadow = 'none';
  }
});

// Carousel logic
const slides = document.querySelectorAll('.carousel__slide');
let current = 0;
const showSlide = index => {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
};
document.getElementById('prevBtn').addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
});
document.getElementById('nextBtn').addEventListener('click', () => {
  current = (current + 1) % slides.length;
  showSlide(current);
});
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 8000);

// Newsletter form submission (demo)
document.getElementById('newsletterForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.email.value;
  alert(`Thanks for subscribing, ${email}!`);
  e.target.reset();
});