// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons
    lucide.createIcons();
    
    // Initialize components
    initializeNavigation();
    initializeLanguageToggle();
    initializeScrollAnimations();
    initializeFloatingCTA();
    initializeFormHandling();
    initializeSmoothScrolling();
    initializeInteractiveFeatures();
    initializeProcessTimeline();
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Update icon
            const icon = this.querySelector('i');
            if (icon) {
                const currentIcon = icon.getAttribute('data-lucide');
                
                if (currentIcon === 'menu') {
                    icon.setAttribute('data-lucide', 'x');
                } else {
                    icon.setAttribute('data-lucide', 'menu');
                }
            }
            
            // Reinitialize icons
            lucide.createIcons();
        });
        
        // Close menu when clicking on links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            });
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Language toggle functionality
function initializeLanguageToggle() {
    const langToggle = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    const rtlStyles = document.getElementById('rtl-styles');
    const html = document.documentElement;
    
    let isArabic = false;
    
    if (langToggle) {
        langToggle.addEventListener('click', function() {
            isArabic = !isArabic;
            
            if (isArabic) {
                // Switch to Arabic
                html.dir = 'rtl';
                html.lang = 'ar';
                langText.textContent = 'English';
                rtlStyles.disabled = false;
                
                // Load Arabic font
                if (!document.getElementById('arabic-font')) {
                    const link = document.createElement('link');
                    link.id = 'arabic-font';
                    link.rel = 'stylesheet';
                    link.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&family=Amiri:wght@400;700&display=swap';
                    document.head.appendChild(link);
                }
                
                // Update all text content
                updateTextContent('ar');
            } else {
                // Switch to English
                html.dir = 'ltr';
                html.lang = 'en';
                langText.textContent = 'العربية';
                rtlStyles.disabled = true;
                
                // Update all text content
                updateTextContent('en');
            }
            
            // Add transition animation
            document.body.style.transition = 'all 0.3s ease';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 300);
        });
    }
}

// Update text content based on language
function updateTextContent(lang) {
    const elements = document.querySelectorAll('[data-en][data-ar]');
    
    elements.forEach(element => {
        const text = element.getAttribute(`data-${lang}`);
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update placeholders
    const inputs = document.querySelectorAll('input[placeholder], textarea[placeholder]');
    inputs.forEach(input => {
        const placeholder = input.getAttribute(`data-placeholder-${lang}`);
        if (placeholder) {
            input.placeholder = placeholder;
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Add staggered animation for grid items
                const gridItems = entry.target.querySelectorAll('.feature-card, .service-card, .step');
                gridItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .step, .contact-method');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
    
    // Counter animation
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Counter animation
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
    const suffix = element.textContent.replace(/[\d]/g, '');
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (target >= 1000) {
            element.textContent = Math.floor(current / 1000) + 'K' + suffix.replace('K', '').replace('+', '') + '+';
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// Floating CTA
function initializeFloatingCTA() {
    const floatingCTA = document.getElementById('floating-cta');
    const heroSection = document.querySelector('.hero');
    
    if (floatingCTA && heroSection) {
        window.addEventListener('scroll', function() {
            const heroHeight = heroSection.offsetHeight;
            const scrollY = window.scrollY;
            
            if (scrollY > heroHeight) {
                floatingCTA.classList.add('visible');
            } else {
                floatingCTA.classList.remove('visible');
            }
        });
        
        // Click handler
        const floatingBtn = floatingCTA.querySelector('.floating-btn');
        if (floatingBtn) {
            floatingBtn.addEventListener('click', function() {
                window.open('https://inzopay.com/auth/sginup', '_blank');
            });
        }
    }
}

// Form handling
function initializeFormHandling() {
    const form = document.querySelector('.contact .form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="loading-spinner"></i> <span>Sending...</span>';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual endpoint)
            setTimeout(() => {
                // Reset form
                form.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showNotification('Message sent successfully!', 'success');
                
            }, 2000);
        });
    }
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const href = this.getAttribute('href');
            if (href && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: type === 'success' ? '#48bb78' : '#4c51bf',
        color: 'white',
        padding: '16px 24px',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: '500'
    });
    
    document.body.appendChild(notification);
    lucide.createIcons();
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add loading styles
const loadingStyles = `
    .loading-spinner {
        width: 16px;
        height: 16px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    body.loaded {
        opacity: 1;
        transition: opacity 0.5s ease;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 8px;
    }
`;

// Inject loading styles
const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);

// Performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(function() {
    // Handle scroll events here if needed
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// Preload critical resources
function preloadResources() {
    const criticalImages = [
        // Add any critical images here
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

// Initialize preloading
preloadResources();

// Interactive Features Functionality
function initializeInteractiveFeatures() {
    const featureTabs = document.querySelectorAll('.feature-tab');
    const featurePanels = document.querySelectorAll('.feature-panel');
    
    featureTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetFeature = this.getAttribute('data-feature');
            
            // Remove active class from all tabs and panels
            featureTabs.forEach(t => t.classList.remove('active'));
            featurePanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            const targetPanel = document.getElementById(targetFeature + '-panel');
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
            
            // Add subtle animation
            setTimeout(() => {
                lucide.createIcons();
            }, 100);
        });
    });
    
    // Auto-rotate features every 8 seconds
    let currentFeature = 0;
    const features = ['global', 'security', 'speed'];
    
    setInterval(() => {
        currentFeature = (currentFeature + 1) % features.length;
        const nextTab = document.querySelector(`[data-feature="${features[currentFeature]}"]`);
        if (nextTab && !nextTab.classList.contains('active')) {
            nextTab.click();
        }
    }, 8000);
    
    // Interactive world map
    const continents = document.querySelectorAll('.continent');
    continents.forEach(continent => {
        continent.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.zIndex = '10';
        });
        
        continent.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
}

// Process Timeline Functionality
function initializeProcessTimeline() {
    const stepNavBtns = document.querySelectorAll('.step-nav-btn');
    const processSteps = document.querySelectorAll('.process-step');
    const timelineProgress = document.getElementById('timeline-progress');
    
    let currentStep = 1;
    
    stepNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetStep = parseInt(this.getAttribute('data-target'));
            switchToStep(targetStep);
        });
    });
    
    function switchToStep(stepNumber) {
        currentStep = stepNumber;
        
        // Update navigation buttons
        stepNavBtns.forEach(btn => {
            btn.classList.remove('active');
            if (parseInt(btn.getAttribute('data-target')) === stepNumber) {
                btn.classList.add('active');
            }
        });
        
        // Update process steps
        processSteps.forEach(step => {
            step.classList.remove('active');
            if (parseInt(step.getAttribute('data-step')) === stepNumber) {
                step.classList.add('active');
            }
        });
        
        // Update timeline progress
        const progressPercentage = ((stepNumber - 1) / (processSteps.length - 1)) * 100;
        if (timelineProgress) {
            timelineProgress.style.width = progressPercentage + '%';
        }
        
        // Reinitialize icons for the new content
        setTimeout(() => {
            lucide.createIcons();
        }, 100);
    }
    
    // Auto-advance steps every 10 seconds
    setInterval(() => {
        const nextStep = currentStep >= processSteps.length ? 1 : currentStep + 1;
        switchToStep(nextStep);
    }, 10000);
    
    // Initialize first step as active
    switchToStep(1);
    if (stepNavBtns.length > 0) {
        stepNavBtns[0].classList.add('active');
    }
}

// Enhanced scroll animations with intersection observer
function initializeEnhancedScrollAnimations() {
    const observerOptions = {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: '-50px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            const target = entry.target;
            const intersectionRatio = entry.intersectionRatio;
            
            if (entry.isIntersecting) {
                target.style.opacity = intersectionRatio;
                target.style.transform = `translateY(${(1 - intersectionRatio) * 20}px)`;
                
                // Special animations for specific elements
                if (target.classList.contains('feature-showcase')) {
                    setTimeout(() => {
                        target.querySelectorAll('.feature-tab').forEach((tab, index) => {
                            setTimeout(() => {
                                tab.style.opacity = '1';
                                tab.style.transform = 'translateY(0)';
                            }, index * 100);
                        });
                    }, 200);
                }
                
                if (target.classList.contains('process-timeline')) {
                    setTimeout(() => {
                        target.querySelectorAll('.process-step').forEach((step, index) => {
                            setTimeout(() => {
                                step.style.opacity = '1';
                                step.style.transform = 'translateY(0)';
                            }, index * 150);
                        });
                    }, 300);
                }
            }
        });
    }, observerOptions);
    
    // Observe new interactive elements (excluding process timeline to prevent transparency)
    const interactiveElements = document.querySelectorAll('.feature-showcase, .feature-card, .service-card');
    interactiveElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Add particle effect to hero section
function initializeParticleEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;
    
    hero.appendChild(particleContainer);
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 10 + 10}s infinite linear;
        `;
        particleContainer.appendChild(particle);
    }
    
    // Add CSS animation for particles
    const particleStyles = `
        @keyframes float {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = particleStyles;
    document.head.appendChild(styleSheet);
}

// Initialize enhanced animations
initializeEnhancedScrollAnimations();
initializeParticleEffect();

// Handle reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-fast', '0ms');
    document.documentElement.style.setProperty('--transition-normal', '0ms');
    document.documentElement.style.setProperty('--transition-slow', '0ms');
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send error reports to analytics service here
});

// Service worker registration (for future PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when service worker is ready
        // navigator.serviceWorker.register('/sw.js');
    });
}
