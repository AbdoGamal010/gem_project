document.addEventListener("DOMContentLoaded", function () {
    // 1. Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-xmark');
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.querySelector('i').classList.remove('fa-xmark');
            }
        });
    });

    // 4. Advanced Scroll Reveal Animations Strategy
    const sectionElements = document.querySelectorAll('.founders-section, .services-section, .values-section, .event-contact-section, .section-title');
    const cardElements = document.querySelectorAll('.founder-card, .service-card, .value-item, .event-details, .contact-form-wrapper');

    sectionElements.forEach(el => {
        el.classList.add('reveal', 'fade-bottom');
    });

    cardElements.forEach((el, index) => {
        el.classList.add('reveal', 'fade-bottom');
        // Mobile optimization: disable stagger on narrow screens to prevent jagged loading
        if (window.innerWidth > 768) {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
        }
    });

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal').forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 5. Back to Top Button logic
    const backToTopBtn = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 6. Typed.js Initialization
    if (document.querySelector('.typed-text')) {
        new Typed('.typed-text', {
            strings: [
                "إرساء قواعد العدل ونصرة المظلوم",
                "استشارات قانونية متخصصة",
                "سجل حافل بالنجاح",
                "شركاؤك الموثوقون"
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            startDelay: 500,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    // 7. Vanilla Tilt 3D Interactive Effect (Desktop Only)
    // Disable on mobile/tablet widths for performance and touch-friendliness
    if (window.innerWidth > 992 && typeof VanillaTilt !== 'undefined') {
        const tiltElements = document.querySelectorAll(".founder-card, .service-card");
        VanillaTilt.init(tiltElements, {
            max: 5,        // Subtle maximum tilt rotation (degrees)
            speed: 400,    // Speed of the enter/exit transition
            glare: true,   // Adds a glare effect
            "max-glare": 0.15, // Max opacity of the glare
            scale: 1.02    // Slight scale up on hover
        });
    }
});
