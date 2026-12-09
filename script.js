// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Mobile: Program dropdown accordion toggle
    const isMobileNav = () => window.matchMedia('(max-width: 992px)').matches;
    document.querySelectorAll('.has-dropdown > a').forEach(link => {
        link.addEventListener('click', function(e) {
            if (isMobileNav()) {
                e.preventDefault();
                this.parentElement.classList.toggle('open');
            }
        });
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (isMobileNav() && link.parentElement.classList.contains('has-dropdown') && !link.closest('.dropdown-menu')) {
                return;
            }
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.querySelectorAll('.has-dropdown').forEach(d => d.classList.remove('open'));
        });
    });

    // Home popup (index only)
    const homePopup = document.getElementById('homePopup');
    if (homePopup) {
        setTimeout(() => homePopup.classList.add('show'), 700);
        homePopup.querySelector('.home-popup-close').addEventListener('click', () => {
            homePopup.classList.remove('show');
        });
    }

    // Header scroll effect
    const header = document.querySelector('.header');
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Facilities Carousel
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    function showSlide(index) {
        carouselSlides.forEach(slide => slide.classList.remove('active'));
        carouselSlides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % carouselSlides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + carouselSlides.length) % carouselSlides.length;
        showSlide(currentSlide);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);

        // Auto-play carousel
        setInterval(nextSlide, 3000);
    }

    // Registration Form Handling
    const registrationForm = document.querySelector('.registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {
                nama: this.querySelector('input[type="text"]').value,
                email: this.querySelector('input[type="email"]').value,
                whatsapp: this.querySelector('input[type="tel"]').value,
                asalSekolah: this.querySelectorAll('input[type="text"]')[1].value,
                program: this.querySelector('select').value
            };

            // Basic validation
            if (!data.nama || !data.email || !data.whatsapp || !data.asalSekolah || !data.program) {
                showNotification('Mohon lengkapi semua field yang diperlukan!', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Format email tidak valid!', 'error');
                return;
            }

            // WhatsApp validation (Indonesian format)
            const whatsappRegex = /^(\+62|62|0)[0-9]{9,13}$/;
            if (!whatsappRegex.test(data.whatsapp.replace(/\s/g, ''))) {
                showNotification('Format nomor WhatsApp tidak valid!', 'error');
                return;
            }

            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                showNotification('Pendaftaran berhasil dikirim! Kami akan menghubungi Anda segera.', 'success');
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                // Redirect to WhatsApp with pre-filled message
                const message = `Halo, saya ingin mendaftar di Ma'had Abdullah Bin Mas'ud.%0A%0ANama: ${data.nama}%0AEmail: ${data.email}%0AAsal Sekolah: ${data.asalSekolah}%0AProgram: ${data.program}%0A%0AMohon informasi lebih lanjut. Terima kasih.`;
                const whatsappUrl = `https://wa.me/6287781802161?text=${message}`;
                
                setTimeout(() => {
                    window.open(whatsappUrl, '_blank');
                }, 2000);
            }, 2000);
        });
    }

    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
        `;

        notification.querySelector('.notification-content').style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
        `;

        notification.querySelector('.notification-close').style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            line-height: 1;
        `;

        // Add to DOM
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Close functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }

    // YouTube facade: load iframe only after user clicks play
    document.querySelectorAll('.video-facade').forEach(facade => {
        facade.addEventListener('click', function() {
            const videoId = this.dataset.video;
            const iframe = document.createElement('iframe');
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
            iframe.title = "Video Profil Ma'had Abdullah Bin Mas'ud";
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            this.innerHTML = '';
            this.appendChild(iframe);
            this.classList.remove('video-facade');
        });
    });

    // Jenjang program tabs
    document.querySelectorAll('.jenjang-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const jenjang = this.dataset.jenjang;
            const tabsWrap = this.closest('.jenjang-tabs');
            if (tabsWrap) {
                tabsWrap.querySelectorAll('.jenjang-tab').forEach(t => t.classList.remove('active'));
            }
            document.querySelectorAll('.jenjang-panel').forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            const panel = document.querySelector(`.jenjang-panel[data-panel="${jenjang}"]`);
            if (panel) {
                panel.classList.add('active');
                panel.querySelectorAll('.reveal').forEach(el => {
                    el.classList.add('revealed');
                    el.style.opacity = '';
                    el.style.transform = '';
                });
            }
        });
    });

    // Scroll arrows for single-row tab bars
    document.querySelectorAll('.tabs-scroll').forEach(wrap => {
        const scroller = wrap.querySelector('.jenjang-tabs');
        const prevBtn = wrap.querySelector('.tabs-prev');
        const nextBtn = wrap.querySelector('.tabs-next');
        if (!scroller || !prevBtn || !nextBtn) return;

        const updateArrows = () => {
            const max = scroller.scrollWidth - scroller.clientWidth;
            const scrollable = max > 8;
            prevBtn.classList.toggle('hidden', !scrollable || scroller.scrollLeft <= 4);
            nextBtn.classList.toggle('hidden', !scrollable || scroller.scrollLeft >= max - 4);
        };

        prevBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: -260, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: 260, behavior: 'smooth' });
        });
        scroller.addEventListener('scroll', updateArrows, { passive: true });
        window.addEventListener('resize', updateArrows);
        updateArrows();
    });

    // Testimonials carousel + filter
    const testimonialSlides = Array.from(document.querySelectorAll('.testimonial-slide'));
    const tPrevBtn = document.querySelector('.t-prev');
    const tNextBtn = document.querySelector('.t-next');
    let currentTestimonial = 0;
    let visibleTestimonials = testimonialSlides;

    function showTestimonial(index) {
        visibleTestimonials.forEach(slide => slide.classList.remove('active'));
        visibleTestimonials[index].classList.add('active');
    }

    function setTestimonialFilter(filter) {
        testimonialSlides.forEach(slide => {
            const match = filter === 'all' || slide.dataset.category === filter;
            slide.classList.toggle('filtered-out', !match);
        });
        visibleTestimonials = testimonialSlides.filter(s => !s.classList.contains('filtered-out'));
        currentTestimonial = 0;
        if (visibleTestimonials.length) showTestimonial(0);
    }

    document.querySelectorAll('.testimonial-filters .jenjang-tab').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.testimonial-filters .jenjang-tab').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            setTestimonialFilter(this.dataset.filter);
        });
    });

    if (testimonialSlides.length && tPrevBtn && tNextBtn) {
        tNextBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial + 1) % visibleTestimonials.length;
            showTestimonial(currentTestimonial);
        });
        tPrevBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial - 1 + visibleTestimonials.length) % visibleTestimonials.length;
            showTestimonial(currentTestimonial);
        });
    }

    // Facility showcase slider
    const facilitySlides = document.querySelectorAll('.facility-slide');
    const facilityDots = document.querySelectorAll('.facility-dot');
    const facilityPrev = document.querySelector('.facility-prev');
    const facilityNext = document.querySelector('.facility-next');
    let currentFacility = 0;

    function showFacility(index) {
        const total = facilitySlides.length;
        facilitySlides.forEach((s, i) => {
            s.classList.remove('active', 'peek-left', 'peek-right');
            const offset = (i - index + total) % total;
            if (i === index) s.classList.add('active');
            else if (offset === 1) s.classList.add('peek-right');
            else if (offset === total - 1) s.classList.add('peek-left');
        });
        facilityDots.forEach(d => d.classList.remove('active'));
        facilityDots[index].classList.add('active');
    }

    if (facilitySlides.length) {
        const goFacility = dir => {
            currentFacility = (currentFacility + dir + facilitySlides.length) % facilitySlides.length;
            showFacility(currentFacility);
        };
        if (facilityPrev) facilityPrev.addEventListener('click', () => goFacility(-1));
        if (facilityNext) facilityNext.addEventListener('click', () => goFacility(1));
        facilityDots.forEach((dot, i) => dot.addEventListener('click', () => { currentFacility = i; showFacility(i); }));
        showFacility(0);
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.style.opacity = '';
                entry.target.style.transform = '';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const revealSelectors = [
        '.section-title',
        '.about-text', '.about-logo',
        '.program-card', '.achievement-item', '.testimonial-card',
        '.step', '.roadmap-step', '.contact-item', '.social-media', '.whatsapp-btn',
        '.map-container', '.registration-form', '.registration-steps',
        '.slide-content'
    ];

    const revealElements = document.querySelectorAll(revealSelectors.join(','));
    revealElements.forEach((el, index) => {
        // Stagger delay based on position within its parent
        const siblings = el.parentElement ? el.parentElement.querySelectorAll(revealSelectors.join(',')) : [el];
        const delay = Math.min(Array.from(siblings).indexOf(el) * 0.08, 0.5);
        el.classList.add('reveal');
        el.style.transitionDelay = `${delay}s`;
        observer.observe(el);
    });

    // Counter animation for achievements
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Add counter elements if needed (can be added to achievements section)
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // Loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Add loading styles
        const style = document.createElement('style');
        style.textContent = `
            body:not(.loaded) {
                overflow: hidden;
            }
            
            body:not(.loaded)::before {
                content: '';
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--primary-color);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            body:not(.loaded)::after {
                content: '';
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 50px;
                height: 50px;
                border: 3px solid var(--secondary-color);
                border-top: 3px solid transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                z-index: 10001;
            }
            
            @keyframes spin {
                0% { transform: translate(-50%, -50%) rotate(0deg); }
                100% { transform: translate(-50%, -50%) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    });

    // Form input animations
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // WhatsApp integration for quick contact
    function initWhatsAppIntegration() {
        const whatsappButtons = document.querySelectorAll('.whatsapp-btn, .whatsapp-float');
        
        whatsappButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const defaultMessage = "Halo, saya tertarik dengan Ma'had Abdullah Bin Mas'ud. Mohon informasi lebih lanjut.";
                const whatsappNumber = '6287781802161';
                const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
                
                window.open(url, '_blank');
            });
        });
    }

    initWhatsAppIntegration();

    // Search functionality (if search box is added later)
    function initSearch() {
        const searchInput = document.querySelector('#search-input');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase();
                const sections = document.querySelectorAll('section[id]');
                
                sections.forEach(section => {
                    const text = section.textContent.toLowerCase();
                    const isMatch = text.includes(query);
                    section.style.display = isMatch || query === '' ? 'block' : 'none';
                });
            });
        }
    }

    // Initialize all features
    initSearch();

    // Add custom cursor effect for interactive elements
    document.querySelectorAll('a, button, .program-card, .achievement-item').forEach(el => {
        el.addEventListener('mouseenter', function() {
            document.body.style.cursor = 'pointer';
        });
        
        el.addEventListener('mouseleave', function() {
            document.body.style.cursor = 'default';
        });
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
        
        // Enter key on carousel navigation
        if (e.key === 'Enter' && e.target.classList.contains('carousel-nav')) {
            e.target.click();
        }
    });

    // Performance optimization: Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Registration form -> WhatsApp admin
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const val = id => {
                const el = document.getElementById(id);
                return el ? el.value.trim() : '';
            };
            const programSelect = document.getElementById('reg-program');
            const programText = programSelect && programSelect.selectedIndex > 0
                ? programSelect.options[programSelect.selectedIndex].text
                : '-';

            const message = [
                "Assalamu'alaikum, saya ingin mendaftar santri baru di Ma'had Abdullah Bin Mas'ud Subang.",
                '',
                `Nama: ${val('reg-nama')}`,
                `Email: ${val('reg-email')}`,
                `No. WhatsApp: ${val('reg-wa')}`,
                `Asal Sekolah: ${val('reg-sekolah')}`,
                `Program: ${programText}`
            ].join('\n');

            window.open(`https://wa.me/6285161280194?text=${encodeURIComponent(message)}`, '_blank');
        });
    }
});


