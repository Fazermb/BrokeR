// Landing Page JavaScript

function showLogin() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('signup-form').classList.add('hidden');
}

function showSignup() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.remove('hidden');
    scrollToForm();
}

function scrollToForm() {
    const formElement = document.getElementById('auth-form');
    if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function login(event) {
    event.preventDefault();
    // Hide landing page
    document.getElementById('landing-page').classList.add('hidden');
    // Show dashboard
    document.getElementById('dashboard-app').classList.remove('hidden');
    document.getElementById('dashboard-app').style.display = 'flex';
    // Initialize dashboard
    initDashboard();
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});
