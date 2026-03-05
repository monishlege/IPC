/* Script for Photonic Society */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const setupMobileMenu = () => {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                mobileMenu.classList.toggle('flex');
                
                // Animate menu icon
                const icons = menuBtn.querySelectorAll('i');
                icons.forEach(icon => icon.classList.toggle('hidden'));
            });

            // Close menu on link click
            const mobileLinks = mobileMenu.querySelectorAll('a');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('flex');
                    menuBtn.querySelector('.fa-bars').classList.remove('hidden');
                    menuBtn.querySelector('.fa-times').classList.add('hidden');
                });
            });
        }
    };

    // 2. Scroll Reveal Animation
    const reveal = () => {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    // 3. Navbar Scroll Effect
    const handleNavbarScroll = () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('py-3', 'bg-photonic-dark/90');
            nav.classList.remove('py-5', 'bg-transparent');
        } else {
            nav.classList.add('py-5', 'bg-transparent');
            nav.classList.remove('py-3', 'bg-photonic-dark/90');
        }
    };

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Particle Background (Simplified Vanilla implementation)
    const createParticles = () => {
        const container = document.getElementById('particles-js');
        if (!container) return;

        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'absolute bg-photonic-blue rounded-full opacity-20 pointer-events-none';
            
            const size = Math.random() * 3 + 1;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            resetParticle(particle);
            container.appendChild(particle);
            animateParticle(particle);
        }
    };

    const resetParticle = (p) => {
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
    };

    const animateParticle = (p) => {
        const duration = Math.random() * 10000 + 5000;
        const xMove = (Math.random() - 0.5) * 100;
        const yMove = (Math.random() - 0.5) * 100;

        p.animate([
            { transform: 'translate(0, 0)', opacity: 0 },
            { transform: `translate(${xMove}px, ${yMove}px)`, opacity: 0.4, offset: 0.5 },
            { transform: `translate(${xMove * 2}px, ${yMove * 2}px)`, opacity: 0 }
        ], {
            duration: duration,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    };

    // 6. Gallery Filtering
    const setupGalleryFilter = () => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');

                // Update active button state
                filterBtns.forEach(b => {
                    b.classList.remove('border-photonic-blue', 'text-photonic-blue', 'active-filter');
                    b.classList.add('border-white/10', 'text-gray-500');
                });
                btn.classList.add('border-photonic-blue', 'text-photonic-blue', 'active-filter');
                btn.classList.remove('border-white/10', 'text-gray-500');

                // Filter items
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.classList.contains(filter)) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    };

    // Initializations
    window.addEventListener('scroll', reveal);
    window.addEventListener('scroll', handleNavbarScroll);
    
    setupMobileMenu();
    setupGalleryFilter();
    reveal(); // Initial check
    createParticles();
    
    // Form submission handling (prevent default for demo)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent successfully! (Demo Mode)');
            contactForm.reset();
        });
    }
});
