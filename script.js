// Yuva Intern Week 3 - JavaScript interactivity

// 1. Dark/Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-theme');
  themeToggle.textContent = '☀️ Light mode';
  themeToggle.setAttribute('aria-label', 'Switch to light mode');
  themeToggle.setAttribute('aria-pressed', 'true');
}
themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  themeToggle.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

// 2. Contact form validation
const contactForm = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const formStatus = document.getElementById('form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener('input', () => {
  emailInput.classList.remove('invalid');
  emailError.textContent = '';
  formStatus.textContent = '';
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = emailInput.value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !message) {
    formStatus.textContent = 'Please complete your name and message.';
    formStatus.style.color = '#c0394b';
    return;
  }
  if (!emailPattern.test(email)) {
    emailInput.classList.add('invalid');
    emailError.textContent = 'Please enter a valid email address, for example name@example.com.';
    emailInput.focus();
    formStatus.textContent = '';
    return;
  }
  emailInput.classList.remove('invalid');
  emailError.textContent = '';
  formStatus.textContent = 'Thank you! Your details are valid. This demo does not send email.';
  formStatus.style.color = '#3b7b55';
  contactForm.reset();
});

// 3. Back-to-top button
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 300);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
