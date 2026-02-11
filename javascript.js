// ===============================================
// TAXI BÃŒNH MINH - PROFESSIONAL WEBSITE SCRIPT
// ===============================================
// Version: 2.0
// Last Updated: 2026

'use strict';

// ===== CONFIGURATION =====
const CONFIG = {
    sliderImages: [
        'img/img1.jpg',
        'img/img2.jpg', 
        'img/img3.jpg',
        'img/img4.jpg',
        'img/img5.jpg',
        'img/img6.jpg',
        'img/img7.jpg'
    ],
    autoSlideInterval: 5000,
    scrollTopThreshold: 300,
    navbarScrollThreshold: 50,
    animationDelay: 100
};

// ===== UTILITY FUNCTIONS =====
const Utils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Smooth scroll to element
    smoothScrollTo(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
};

// ===== IMAGE SLIDER MODULE =====
const ImageSlider = {
    currentIndex: 0,
    images: CONFIG.sliderImages,
    autoSlideTimer: null,

    init() {
        this.createDots();
        this.showImage(0);
        this.startAutoSlide();
        this.attachEventListeners();
    },

    createDots() {
        const dotsContainer = document.querySelector('.dots');
        if (!dotsContainer) return;
        
        dotsContainer.innerHTML = '';
        this.images.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dot.setAttribute('data-index', index);
            dot.addEventListener('click', () => this.goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    },

    updateDots() {
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
        });
    },

    showImage(index) {
        const sliderImage = document.getElementById('slider-image');
        if (!sliderImage) return;
        
        // Add fade effect
        sliderImage.style.opacity = '0';
        setTimeout(() => {
            sliderImage.src = this.images[index];
            sliderImage.style.opacity = '1';
            this.updateDots();
        }, 200);
    },

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.showImage(this.currentIndex);
    },

    prevImage() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.showImage(this.currentIndex);
    },

    goToSlide(index) {
        this.currentIndex = index;
        this.showImage(index);
        this.resetAutoSlide();
    },

    startAutoSlide() {
        this.autoSlideTimer = setInterval(() => {
            this.nextImage();
        }, CONFIG.autoSlideInterval);
    },

    resetAutoSlide() {
        clearInterval(this.autoSlideTimer);
        this.startAutoSlide();
    },

    attachEventListeners() {
        // Pause auto-slide on hover
        const sliderContainer = document.querySelector('.image-slider');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(this.autoSlideTimer);
            });
            sliderContainer.addEventListener('mouseleave', () => {
                this.startAutoSlide();
            });
        }
    }
};

// Make slider functions globally accessible for HTML onclick events
window.nextImage = () => ImageSlider.nextImage();
window.prevImage = () => ImageSlider.prevImage();

// ===== SCROLL TO TOP MODULE =====
const ScrollToTop = {
    button: null,

    init() {
        this.createButton();
        this.attachEventListeners();
    },

    createButton() {
        this.button = document.createElement('button');
        this.button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        this.button.className = 'scroll-top';
        this.button.setAttribute('aria-label', 'Scroll to top');
        this.button.onclick = () => this.scrollToTop();
        document.body.appendChild(this.button);
    },

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    },

    attachEventListeners() {
        const handleScroll = Utils.throttle(() => {
            if (window.pageYOffset > CONFIG.scrollTopThreshold) {
                this.button.style.display = 'flex';
                this.button.style.alignItems = 'center';
                this.button.style.justifyContent = 'center';
            } else {
                this.button.style.display = 'none';
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);
    }
};

// ===== NAVBAR MODULE =====
const Navbar = {
    navbar: null,

    init() {
        this.navbar = document.querySelector('.navbar');
        if (this.navbar) {
            this.attachEventListeners();
        }
    },

    attachEventListeners() {
        const handleScroll = Utils.throttle(() => {
            if (window.scrollY > CONFIG.navbarScrollThreshold) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 100);

        window.addEventListener('scroll', handleScroll);

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            const navbarToggler = document.querySelector('.navbar-toggler');
            
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                if (!navbarCollapse.contains(e.target) && !navbarToggler.contains(e.target)) {
                    navbarToggler.click();
                }
            }
        });
    }
};

// ===== SCROLL ANIMATIONS MODULE =====
const ScrollAnimations = {
    init() {
        this.setupIntersectionObserver();
        this.setupSmoothScrolling();
    },

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('fade-in-up');
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * CONFIG.animationDelay);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe animated elements
        const animatedElements = document.querySelectorAll(
            '.card, .service-card, .destination-card, .feature-card, ' +
            '.pricing-card, .stat-card, .admin-card'
        );
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    },

    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    Utils.smoothScrollTo(target);
                    
                    // Close mobile menu if open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        document.querySelector('.navbar-toggler').click();
                    }
                }
            });
        });
    }
};

// ===== PHONE TRACKING MODULE =====
const PhoneTracking = {
    init() {
        this.trackPhoneCalls();
    },

    trackPhoneCalls() {
        const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
        phoneLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const phoneNumber = this.getAttribute('href').replace('tel:', '');
                console.log('ðŸ“ž Phone call initiated:', phoneNumber);
                
                // Add analytics tracking here
                // Example: gtag('event', 'phone_call', { phone_number: phoneNumber });
                // Example: fbq('track', 'Contact', { phone_number: phoneNumber });
            });
        });
    }
};

// ===== LAZY LOADING MODULE =====
const LazyLoading = {
    init() {
        this.setupImageLazyLoading();
    },

    setupImageLazyLoading() {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.remove('lazy');
                        img.classList.add('lazy-loaded');
                    }
                    
                    observer.unobserve(img);
                }
            });
        });

        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
};

// ===== FORM VALIDATION MODULE =====
const FormValidation = {
    init() {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => this.setupFormValidation(form));
    },

    setupFormValidation(form) {
        form.addEventListener('submit', (e) => {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                    this.showError(input, 'TrÆ°á»ng nÃ y lÃ  báº¯t buá»™c');
                } else {
                    input.classList.remove('is-invalid');
                    this.removeError(input);
                }
            });

            // Validate email
            const emailInputs = form.querySelectorAll('input[type="email"]');
            emailInputs.forEach(input => {
                if (input.value && !this.isValidEmail(input.value)) {
                    isValid = false;
                    input.classList.add('is-invalid');
                    this.showError(input, 'Email khÃ´ng há»£p lá»‡');
                }
            });

            // Validate phone
            const phoneInputs = form.querySelectorAll('input[type="tel"]');
            phoneInputs.forEach(input => {
                if (input.value && !this.isValidPhone(input.value)) {
                    isValid = false;
                    input.classList.add('is-invalid');
                    this.showError(input, 'Sá»‘ Ä‘iá»‡n thoáº¡i khÃ´ng há»£p lá»‡');
                }
            });

            if (!isValid) {
                e.preventDefault();
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    input.classList.add('is-invalid');
                    this.showError(input, 'TrÆ°á»ng nÃ y lÃ  báº¯t buá»™c');
                } else {
                    input.classList.remove('is-invalid');
                    this.removeError(input);
                }
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid') && input.value.trim()) {
                    input.classList.remove('is-invalid');
                    this.removeError(input);
                }
            });
        });
    },

    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    isValidPhone(phone) {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    },

    showError(input, message) {
        let errorElement = input.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message text-danger small mt-1';
            input.parentNode.insertBefore(errorElement, input.nextSibling);
        }
        errorElement.textContent = message;
    },

    removeError(input) {
        const errorElement = input.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.remove();
        }
    }
};

// ===== PERFORMANCE MONITORING =====
const Performance = {
    init() {
        window.addEventListener('load', () => {
            this.logPerformanceMetrics();
        });
    },

    logPerformanceMetrics() {
        if (window.performance && window.performance.timing) {
            const timing = window.performance.timing;
            const loadTime = timing.loadEventEnd - timing.navigationStart;
            const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
            
            console.log('ðŸ“Š Performance Metrics:');
            console.log(`   Total Load Time: ${loadTime}ms`);
            console.log(`   DOM Ready: ${domReady}ms`);
            console.log(`   Page shown at: ${new Date().toLocaleTimeString()}`);
        }
    }
};

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('âŒ JavaScript Error:', e.error);
    // Send to error tracking service if needed
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('âŒ Unhandled Promise Rejection:', e.reason);
});

// ===== INITIALIZATION =====
const App = {
    init() {
        console.log('ðŸš• Taxi BÃ¬nh Minh Website - Initializing...');
        
        // Initialize all modules
        ImageSlider.init();
        ScrollToTop.init();
        Navbar.init();
        ScrollAnimations.init();
        PhoneTracking.init();
        LazyLoading.init();
        FormValidation.init();
        Performance.init();
        
        console.log('âœ… Website initialized successfully!');
    }
};

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => App.init());
} else {
    // DOM is already ready
    App.init();
}

// ===== ADDITIONAL UTILITIES =====

// Pricing calculator (can be expanded)
window.calculateTaxiFare = function(distance, serviceType = 'city') {
    const basePrices = {
        city: { base: 15000, perKm: 12000 },
        airport_cantho: 200000,
        airport_hcmc: 2500000,
        longDistance: 15000
    };
    
    if (serviceType === 'city') {
        return basePrices.city.base + (Math.max(0, distance - 1) * basePrices.city.perKm);
    }
    
    return basePrices[serviceType] || 0;
};

// WhatsApp integration (optional)
window.sendWhatsApp = function(phoneNumber, message = '') {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
};

// Zalo integration (optional)
window.sendZalo = function(phoneNumber) {
    const url = `https://zalo.me/${phoneNumber}`;
    window.open(url, '_blank');
};

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Utils, ImageSlider, ScrollAnimations };
}

console.log('ðŸ“± Taxi BÃ¬nh Minh - Script loaded successfully!');
