/**
 * Apirak Sannok (nnontaro) Portfolio Script - Optimized Version
 */

document.addEventListener('DOMContentLoaded', () => {
    
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-links');
    const contactForm = document.getElementById('contact-form');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSection = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 300) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(currentSection)) {
                link.classList.add("active");
            }
        });

        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - 150) {
                el.classList.add('active');
            }
        });

        // --- Parallax Effect ---
        const hero = document.querySelector('.hero');
        if (hero) {
            let offset = window.pageYOffset;
            hero.style.backgroundPositionY = (offset * 0.5) + "px";
        }
    };

    window.addEventListener('scroll', handleScroll);

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpened = navMenu.classList.contains('open');
        hamburger.style.transform = isOpened ? 'rotate(90deg)' : 'rotate(0deg)';
        hamburger.style.transition = '0.3s ease';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            hamburger.style.transform = 'rotate(0deg)';
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');

            if (nameInput.value && emailInput.value && messageInput.value) {
                const submitBtn = contactForm.querySelector('button');
                const originalText = submitBtn.innerText;
                
                submitBtn.innerText = "Sending Message...";
                submitBtn.style.opacity = "0.7";
                submitBtn.disabled = true;

                setTimeout(() => {
                    alert(`Hi ${nameInput.value}! Your message has been sent to Apirak (nnontaro).`);
                    submitBtn.innerText = originalText;
                    submitBtn.style.opacity = "1";
                    submitBtn.disabled = false;
                    contactForm.reset();
                }, 1800);
            }
        });
    }

    handleScroll();
});