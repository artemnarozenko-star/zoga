// ===== 1. Год в футере =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== 2. Крутящийся текст в заголовке =====
const words = ['круто', 'быстро', 'красиво', 'с огоньком'];
const rotator = document.getElementById('rotator');
let i = 0;

setInterval(() => {
  i = (i + 1) % words.length;
  rotator.style.opacity = 0;
  setTimeout(() => {
    rotator.textContent = words[i];
    rotator.style.opacity = 1;
  }, 250);
}, 2200);

rotator.textContent = words[0];
rotator.style.transition = 'opacity 0.3s';

// ===== 3. Плавный скролл по меню =====
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== 4. Обработка формы =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    status.textContent = 'Заполните все поля, пожалуйста 🙏';
    status.style.color = '#ff4d6d';
    return;
  }

  status.textContent = `Спасибо, ${name}! Мы свяжемся с вами в ближайшее время ✨`;
  status.style.color = '#7cffb2';
  form.reset();

  setTimeout(() => { status.textContent = ''; }, 5000);
});

// ===== 5. Появление блоков при скролле =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section, .card').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  observer.observe(el);
});