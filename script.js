// MOBILE MENU TOGGLE
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// CLOSE MENU WHEN CLICKING LINK (MOBILE)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
  });
});