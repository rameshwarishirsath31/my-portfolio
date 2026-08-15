/**
 * Rameshwari Shirsath - Java Full Stack Developer Portfolio
 * Interactive Script File
 */

document.addEventListener('DOMContentLoaded', () => {

    // ===== 1. Navbar Scroll Effect =====
    const header = document.getElementById('navbar-header');
    
    const handleScrollHeader = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScrollHeader, { passive: true });
    handleScrollHeader();

    // ===== 2. Mobile Navigation Toggle =====
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('open');
            if (isOpen) {
                navMenu.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            } else {
                navMenu.classList.add('open');
                mobileToggle.setAttribute('aria-expanded', 'true');
            }
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== 3. Active Nav Link Scrollspy =====
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (correspondingLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollSpy, { passive: true });

    // ===== 4. Code Window Tab Switcher =====
    const codeTabs = document.querySelectorAll('.code-tab');
    const codeContents = document.querySelectorAll('.code-content');

    codeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            codeTabs.forEach(t => t.classList.remove('active'));
            codeContents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetContent = document.getElementById(`tab-${targetTab}`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ===== 5. Certificate Lightbox Modal Data & Logic =====
    const certDetailsMap = {
        '1': {
            title: 'Python Data Science Workshop',
            issuer: 'FirstBit Solutions',
            tags: ['Python', 'Data Science', 'Data Analysis'],
            description: 'Interactive workshop on Python programming for Data Science. Gained practical experience in using Python libraries for data manipulation, structured data handling, and problem solving.'
        },
        '2': {
            title: 'Netflix Clone Bootcamp',
            issuer: 'DevTown & AWS Community',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
            description: 'Hands-on frontend development bootcamp focused on building a responsive Netflix UI clone using modern web development techniques, clean layout structures, and DOM manipulation.'
        },
        '3': {
            title: 'Backend Web Dev Bootcamp',
            issuer: 'AWS Community',
            tags: ['Backend Development', 'REST APIs', 'Server Concepts'],
            description: 'Intensive web development bootcamp covering backend software concepts, server architecture, HTTP protocols, and building robust web backend services.'
        },
        '4': {
            title: 'Industrial Training on Python',
            issuer: 'Infodeep Technologies Pvt. Ltd.',
            tags: ['Python', 'Object-Oriented Programming', 'Algorithms'],
            description: 'One-month industrial training program in Python Programming. Covered core syntax, control flow, functions, object-oriented concepts, and implementation of programming logic.'
        },
        '5': {
            title: 'Learning Full Stack Dev',
            issuer: 'Infosys Springboard',
            tags: ['Full Stack Development', 'Java', 'Web Development'],
            description: 'Comprehensive online learning pathway covering Full Stack Development fundamentals, multi-tier software architecture, frontend interfaces, and backend integration.'
        },
        '6': {
            title: 'Webinar: AI – From Breaking To Building The Black Box',
            issuer: 'IET K. K. Wagh EXPO’23',
            tags: ['Artificial Intelligence', 'Machine Learning', 'Tech Webinar'],
            description: 'Technical webinar session discussing Artificial Intelligence methodologies, machine learning model transparency, and modern applications of intelligent software systems.'
        }
    };

    const certModal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalIssuer = document.getElementById('modal-issuer');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalOkBtn = document.getElementById('modal-ok-btn');

    const openCertModal = (certId) => {
        const certData = certDetailsMap[certId];
        if (!certData || !certModal) return;

        modalTitle.textContent = certData.title;
        modalIssuer.textContent = `Issued by: ${certData.issuer}`;

        const tagsHtml = certData.tags.map(t => `<span class="cert-tag" style="margin-right: 4px;">${t}</span>`).join('');
        modalBody.innerHTML = `
            <div style="margin-bottom: 1rem;">${tagsHtml}</div>
            <p>${certData.description}</p>
        `;

        certModal.classList.add('active');
        certModal.setAttribute('aria-hidden', 'false');
    };

    const closeCertModal = () => {
        if (!certModal) return;
        certModal.classList.remove('active');
        certModal.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('.view-cert-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const certId = btn.getAttribute('data-cert');
            openCertModal(certId);
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeCertModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', closeCertModal);
    if (certModal) {
        certModal.addEventListener('click', (e) => {
            if (e.target === certModal) closeCertModal();
        });
    }

    // ===== 6. Contact Form Simulation =====
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span>Sending...</span>`;
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = `<span>Message Sent Successfully!</span>`;
                submitBtn.style.background = 'var(--accent-green)';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.innerHTML = originalBtnHtml;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1200);
        });
    }

    // ===== 7. Scroll Reveal Observer =====
    const fadeElements = document.querySelectorAll('.fade-in-element, .glass-card, .timeline-card, .project-card');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        fadeElements.forEach(el => {
            el.classList.add('fade-in-element');
            revealObserver.observe(el);
        });
    } else {
        fadeElements.forEach(el => el.classList.add('is-visible'));
    }

});
