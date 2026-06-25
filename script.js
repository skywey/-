// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====

const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
}

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// ===== БУРГЕР-МЕНЮ =====

const burgerMenu = document.getElementById('burger-menu');
const navMenu = document.querySelector('.nav-menu');

burgerMenu.addEventListener('click', function() {
    navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
        navMenu.classList.remove('open');
    });
});

// ===== АКТИВНАЯ СТРАНИЦА =====

const currentPage = window.location.pathname.split('/').pop();
document.querySelectorAll('.nav-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});