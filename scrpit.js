// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// 2. Interactive Form Handling
const signupForm = document.getElementById('signupForm');
const emailInput = document.getElementById('emailInput');
const formMessage = document.getElementById('formMessage');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (email) {
    formMessage.textContent = `Thanks! We've registered ${email}.`;
    emailInput.value = '';
  }
});

// 3. Dynamic Copyright Year
document.getElementById('year').textContent = new Date().getFullYear();
