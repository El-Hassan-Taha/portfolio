// =============== MOBILE MENU TOGGLE ===============
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    mobileMenuToggle.innerHTML = isActive
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    if (isActive) {
        const firstLink = navMenu.querySelector('.nav-link');
        if (firstLink) firstLink.focus();
    } else {
        mobileMenuToggle.focus();
    }
});

mobileMenuToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        mobileMenuToggle.click();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        mobileMenuToggle.focus();
    }
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

// =============== NAVBAR SCROLL EFFECT ===============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// =============== HIGHLIGHT ACTIVE NAV LINK ===============
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const id = entry.target.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${id}"]`);
        if (entry.isIntersecting) {
            navLinks.forEach(n => n.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        } else {
            if (navLink) navLink.classList.remove('active');
        }
    });
}, { root: null, rootMargin: '0px', threshold: 0.55 });

sections.forEach(section => sectionObserver.observe(section));

// =============== REVEAL ON SCROLL WITH STAGGER ===============
const revealElements = document.querySelectorAll('.fade-in, .fade-in-up, .reveal');

const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('revealed');
            }, index * 150); // stagger effect
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

revealElements.forEach(el => revealObserver.observe(el));

// =============== HERO PARALLAX EFFECT ===============
const heroImage = document.querySelector('.hero-image svg');
window.addEventListener('scroll', () => {
    if(heroImage) {
        const offset = window.scrollY * 0.05; // light parallax
        heroImage.style.transform = `translateY(${offset}px)`;
    }
});

// =============== CONTACT FORM HANDLING ===============
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        showTempMessage('Please fill all fields before sending.', true);
        return;
    }

    const to = 'elhassan@example.com'; // ضع بريدك الحقيقي هنا
    const subject = `Portfolio contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${encodeURIComponent(message)}`;

    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;
    showTempMessage('Opening your email client. Thanks — message prepared!', false);
    contactForm.reset();
});

function showTempMessage(text, isError = false, duration = 3500) {
    let existing = document.getElementById('tempMessage');
    if (existing) existing.remove();

    const div = document.createElement('div');
    div.id = 'tempMessage';
    div.textContent = text;
    div.setAttribute('role', 'status');
    div.style.position = 'fixed';
    div.style.right = '20px';
    div.style.bottom = '20px';
    div.style.padding = '12px 16px';
    div.style.borderRadius = '10px';
    div.style.zIndex = 2000;
    div.style.fontWeight = 600;
    div.style.boxShadow = '0 8px 20px rgba(2,12,27,0.6)';
    div.style.background = isError ? 'rgba(255,100,100,0.95)' : 'rgba(100,255,218,0.95)';
    div.style.color = isError ? '#fff' : '#062029';
    document.body.appendChild(div);

    setTimeout(() => {
        div.style.transition = 'opacity 300ms ease';
        div.style.opacity = '0';
        setTimeout(() => div.remove(), 300);
    }, duration);
}

// =============== THEME TOGGLE WITH ICON ROTATION ===============
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

function applyThemeFromStorage() {
    if(localStorage.getItem('theme') === 'light') {
        body.classList.add('light-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}
applyThemeFromStorage();

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');

    const icon = themeToggle.querySelector('i');
    icon.style.transition = 'transform 0.6s cubic-bezier(0.4,0.2,0.2,1), color 0.5s cubic-bezier(0.4,0.2,0.2,1)';
    icon.style.transform = 'scale(1.15) rotate(0deg)';

    setTimeout(() => {
        if(body.classList.contains('light-mode')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    icon.style.transform = 'scale(1.15) rotate(360deg)';
    }, 50);

    setTimeout(() => {
    icon.style.transform = 'scale(1)';
    }, 650);

    localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
});

// =============== KEYBOARD ACCESSIBILITY ===============
(function () {
    const handleFirstTab = (e) => {
        if (e.key === 'Tab') {
            document.documentElement.classList.add('user-is-tabbing');
            window.removeEventListener('keydown', handleFirstTab);
        }
    };
    window.addEventListener('keydown', handleFirstTab);
})();
