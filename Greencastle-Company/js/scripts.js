/* =============================================
   Greencastle Company — Main Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ===== NAVIGATION SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 80) {
            navbar.classList.add('nav--scrolled');
        } else {
            navbar.classList.remove('nav--scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // ===== MOBILE MENU =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('nav__toggle--active');
        navLinks.classList.toggle('nav__links--open');
        document.body.style.overflow =
            document.body.style.overflow === 'hidden' ? '' : 'hidden';
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('nav__toggle--active');
            navLinks.classList.remove('nav__links--open');
            document.body.style.overflow = '';
        });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('nav__links--open') &&
            !navLinks.contains(e.target) &&
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('nav__toggle--active');
            navLinks.classList.remove('nav__links--open');
            document.body.style.overflow = '';
        }
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top +
                    window.pageYOffset - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== INTERSECTION OBSERVER (Scroll Animations) =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-section--visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-section').forEach(el => {
        observer.observe(el);
    });

    // ===== COUNTER ANIMATION =====
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stat = entry.target;
                const numberEl = stat.querySelector('.stat__number');
                if (!numberEl) return;

                const target = parseInt(numberEl.dataset.target, 10);
                if (isNaN(target)) return;

                animateCounter(numberEl, target);
                counterObserver.unobserve(stat);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat').forEach(stat => {
        counterObserver.observe(stat);
    });

    function animateCounter(element, target) {
        const duration = 2000;
        const startTime = performance.now();
        const startValue = 0;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);

            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTop.classList.add('back-to-top--visible');
        } else {
            backToTop.classList.remove('back-to-top--visible');
        }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Basic validation
        if (!name || !email || !message) {
            showFormFeedback('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormFeedback('Please enter a valid email address.', 'error');
            return;
        }

        // Success feedback
        showFormFeedback('Thank you! Your message has been sent. We\'ll be in touch soon.', 'success');
        contactForm.reset();
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormFeedback(message, type) {
        // Remove existing feedback
        const existing = contactForm.querySelector('.form__feedback');
        if (existing) existing.remove();

        const feedback = document.createElement('div');
        feedback.className = `form__feedback form__feedback--${type}`;
        feedback.textContent = message;
        feedback.style.cssText = `
            padding: 14px 18px;
            border-radius: 10px;
            margin-top: 16px;
            font-size: 0.85rem;
            font-weight: 500;
            animation: fadeUp 0.4s ease;
            background: ${type === 'success' ? '#E8F5E9' : '#FDE8E8'};
            color: ${type === 'success' ? '#2D5016' : '#C76B4A'};
            border: 1px solid ${type === 'success' ? '#A5D6A7' : '#F5C6C6'};
        `;

        contactForm.appendChild(feedback);

        // Auto-remove after 5s
        setTimeout(() => {
            feedback.style.opacity = '0';
            feedback.style.transition = 'opacity 0.3s';
            setTimeout(() => feedback.remove(), 300);
        }, 5000);
    }

});