document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Custom Cursor & Card Spotlight Glow
    // ==========================================================================
    const cursorGlow = document.getElementById('cursor-glow');
    const glassPanels = document.querySelectorAll('.glass-panel');

    document.addEventListener('mousemove', (e) => {
        // Move the global cursor glow
        if (cursorGlow) {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        }

        // Spotlight effect on each glass panel
        glassPanels.forEach(panel => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element

            // Calculate percentage
            const xPct = (x / rect.width) * 100;
            const yPct = (y / rect.height) * 100;

            panel.style.setProperty('--mouse-x', `${xPct}%`);
            panel.style.setProperty('--mouse-y', `${yPct}%`);
        });
    });

    // ==========================================================================
    // Navbar Scroll Effect & Active Section Spy
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Shrink navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // ==========================================================================
    // Mobile Navigation Menu Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ==========================================================================
    // Projects Filter Functionality
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all filters
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                // Get the category of the card
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger fade in animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        card.style.transition = 'all 0.5s ease-out';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================================================
    // Scroll-Triggered Progress Bar Animations
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const progressFills = document.querySelectorAll('.skill-progress-fill');
    let skillAnimated = false;

    // Fetch the target width from the element's style attribute
    const progressTargets = Array.from(progressFills).map(fill => {
        return fill.style.width;
    });

    // Set initial widths to 0
    progressFills.forEach(fill => {
        fill.style.width = '0%';
    });

    function checkSkillsScroll() {
        if (!skillsSection) return;
        
        const rect = skillsSection.getBoundingClientRect();
        const isInView = (rect.top <= window.innerHeight - 150) && (rect.bottom >= 0);

        if (isInView && !skillAnimated) {
            progressFills.forEach((fill, index) => {
                fill.style.transition = 'width 1.5s cubic-bezier(0.1, 1, 0.1, 1)';
                // Apply the saved target width
                fill.style.width = progressTargets[index];
            });
            skillAnimated = true;
        }
    }

    // Call on load and on scroll
    window.addEventListener('scroll', checkSkillsScroll);
    checkSkillsScroll();

    // ==========================================================================
    // Contact Form Submission (Mocked API request)
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Highlight sending status
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const submitBtnIcon = submitBtn.querySelector('i');
            
            const originalText = submitBtnText.textContent;
            submitBtnText.textContent = 'Sending...';
            submitBtnIcon.className = 'fa-solid fa-circle-notch fa-spin';
            submitBtn.disabled = true;

            // Mock network call
            setTimeout(() => {
                // Restore button
                submitBtnText.textContent = originalText;
                submitBtnIcon.className = 'fa-solid fa-paper-plane';
                submitBtn.disabled = false;

                // Set success message
                formStatus.className = 'form-status success';
                formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Your message has been sent successfully.';
                
                // Reset form
                contactForm.reset();

                // Clear message after 5 seconds
                setTimeout(() => {
                    formStatus.innerHTML = '';
                    formStatus.className = 'form-status';
                }, 5000);
            }, 1500);
        });
    }
});
