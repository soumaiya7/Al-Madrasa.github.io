(function () {
    'use strict';

    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const discoverDropdown = document.querySelector('.nav-dropdown');
    const dropdownToggle = discoverDropdown ? discoverDropdown.querySelector('.dropdown-toggle') : null;
    const isArabic = document.documentElement.lang.toLowerCase().startsWith('ar');
    const menuOpenLabel = isArabic ? 'إغلاق القائمة' : 'Close Menu';
    const menuClosedLabel = isArabic ? 'فتح القائمة' : 'Open Menu';

    function closeMobileMenu() {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', menuClosedLabel);
        document.body.classList.remove('menu-open');
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function () {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.textContent = isOpen ? '✕' : '☰';
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? menuOpenLabel : menuClosedLabel);
            document.body.classList.toggle('menu-open', isOpen);
        });
    }

    if (discoverDropdown && dropdownToggle) {
        dropdownToggle.addEventListener('click', function () {
            const isOpen = discoverDropdown.classList.toggle('open');
            dropdownToggle.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', function (event) {
            if (!discoverDropdown.contains(event.target)) {
                discoverDropdown.classList.remove('open');
                dropdownToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            if (discoverDropdown && dropdownToggle) {
                discoverDropdown.classList.remove('open');
                dropdownToggle.setAttribute('aria-expanded', 'false');
            }
            closeMobileMenu();
        }
    });

    document.querySelectorAll('.nav-links a').forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
    });

    const languageSwitch = document.querySelector('.language-switch');
    if (languageSwitch) {
        const hash = window.location.hash;
        const originalHref = languageSwitch.getAttribute('href');
        languageSwitch.setAttribute('href', originalHref + hash);
    }

    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('main section[id], header[id]');
    const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

    function updateScrollState() {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

        let current = '';
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) current = section.id;
        });

        navItems.forEach(function (item) {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) item.classList.add('active');
        });

        if (dropdownToggle) {
            dropdownToggle.classList.toggle('active', ['programs', 'activities', 'gallery', 'news'].includes(current));
        }
    }

    let scrollTicking = false;
    window.addEventListener('scroll', function () {
        if (!scrollTicking) {
            window.requestAnimationFrame(function () {
                updateScrollState();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });
    updateScrollState();

    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (item) {
                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');
            });
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            const filterValue = button.getAttribute('data-filter');
            galleryItems.forEach(function (item) {
                const visible = filterValue === 'all' || item.getAttribute('data-category') === filterValue;
                item.style.display = visible ? 'block' : 'none';
                if (visible && window.gsap) {
                    window.gsap.fromTo(item, { scale: .8, opacity: 0 }, { scale: 1, opacity: 1, duration: .4 });
                }
            });
        });
    });

    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const fields = contactForm.querySelectorAll('[required]');
            let firstInvalid = null;

            fields.forEach(function (field) {
                const invalid = !field.value.trim() || (field.type === 'email' && !field.checkValidity());
                field.classList.toggle('error', invalid);
                field.setAttribute('aria-invalid', String(invalid));
                if (invalid && !firstInvalid) firstInvalid = field;
            });

            if (firstInvalid) {
                formSuccess.textContent = 'يرجى استكمال الحقول المطلوبة وإدخال بريد إلكتروني صحيح.';
                formSuccess.style.background = '#FFE3E3';
                formSuccess.classList.add('show');
                firstInvalid.focus();
                return;
            }

            formSuccess.textContent = '✨ شكرًا لك! تم إرسال رسالتك بنجاح وسنرد عليك قريبًا.';
            formSuccess.style.background = '';
            formSuccess.classList.add('show');
            contactForm.reset();
            fields.forEach(function (field) {
                field.classList.remove('error');
                field.setAttribute('aria-invalid', 'false');
            });
        });

        contactForm.querySelectorAll('[required]').forEach(function (field) {
            field.addEventListener('input', function () {
                if (field.value.trim() && field.checkValidity()) {
                    field.classList.remove('error');
                    field.setAttribute('aria-invalid', 'false');
                }
            });
        });
    }

    if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.from('.gsap-hero-text', { y: 40, opacity: 0, duration: 1, stagger: .15, ease: 'back.out(1.7)', delay: .2 });
        window.gsap.from('.gsap-svg-elem', { scale: 0, transformOrigin: 'center center', duration: 1.2, stagger: .1, ease: 'elastic.out(1,.5)', delay: .5 });
        window.gsap.to('.gsap-float', { y: -15, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        window.gsap.to('.gsap-float-rev', { y: 15, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

        document.querySelectorAll('.gsap-fade-up').forEach(function (element) {
            window.gsap.from(element, { scrollTrigger: { trigger: element, start: 'top 85%' }, y: 50, opacity: 0, duration: .8, ease: 'power2.out' });
        });

        document.querySelectorAll('.grid-layout').forEach(function (grid) {
            const cards = grid.querySelectorAll('.gsap-stagger-card');
            if (cards.length) {
                window.gsap.from(cards, { scrollTrigger: { trigger: grid, start: 'top 80%' }, y: 80, opacity: 0, duration: .8, stagger: .2, ease: 'back.out(1.2)' });
            }
        });

        if (document.querySelector('.gallery-grid')) {
            window.gsap.from('.gsap-gallery', { scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' }, scale: .8, opacity: 0, duration: .6, stagger: .1, ease: 'power3.out' });
        }
    }
})();
