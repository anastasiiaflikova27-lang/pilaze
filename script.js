const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const bookingModal = document.getElementById('bookingModal');
const bookingTriggers = document.querySelectorAll('[data-booking]');
const bookingClose = document.querySelectorAll('[data-close-booking]');
const bookingForm = document.querySelector('.booking-form');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? 'Close' : 'Menu';
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = 'Menu';
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .14 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

bookingTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    bookingModal.classList.add('open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

bookingClose.forEach((button) => {
  button.addEventListener('click', () => closeBooking());
});

bookingModal.addEventListener('click', (e) => {
  if (e.target.classList.contains('booking-shade')) closeBooking();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && bookingModal.classList.contains('open')) closeBooking();
});

function closeBooking() {
  bookingModal.classList.remove('open');
  bookingModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const button = bookingForm.querySelector('.booking-submit');
    const oldText = button.textContent;
    button.textContent = 'Request prepared';
    setTimeout(() => {
      button.textContent = oldText;
      closeBooking();
    }, 1400);
  });
}
