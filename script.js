// Current year for footer
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// Smooth scrolling for anchor links ("#" alone scrolls to the top)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const id = this.getAttribute('href');
        const target = id === '#' ? document.body : document.querySelector(id);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Highlight the nav link for the section in view
const navLinks = document.querySelectorAll('.nav-menu a');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
        }
    });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(sec => sectionObserver.observe(sec));

// Copy the mobile number shown on the page
function copyMobileNumber() {
    const number = document.getElementById('mobile-number').textContent.trim();
    const link = document.getElementById('mobile-link');
    const showTooltip = (message) => {
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip';
        tooltip.textContent = message;
        link.appendChild(tooltip);
        setTimeout(() => { tooltip.style.opacity = '1'; }, 10);
        setTimeout(() => {
            tooltip.style.opacity = '0';
            setTimeout(() => tooltip.remove(), 300);
        }, 2000);
    };
    navigator.clipboard.writeText(number)
        .then(() => showTooltip('Copied!'))
        .catch(() => showTooltip('Copy failed'));
}

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function setMenu(open) {
    hamburger.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
}
hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

// Resume download tracking (only if Google Analytics is loaded)
const resumeBtn = document.querySelector('.btn-resume');
if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
        if (typeof gtag === 'function') {
            gtag('event', 'download', { file_name: 'Resume.pdf' });
        }
    });
}
