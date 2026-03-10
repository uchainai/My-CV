/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   ============================================
   
   This JavaScript file contains:
   - Theme Toggle (Dark/Light mode)
   - Language Switcher (English/Bangla)
   - Mobile Menu Toggle
   - Smooth Scroll Navigation
   - Typing Animation
   - Scroll Animations (IntersectionObserver)
   - Skill Bar Animations
   - Back to Top Button
   - Contact Form Handling
   - Dynamic Year Update
   
   Author: Your Name
   Date: 2024
   
   HOW TO EDIT:
   - Look for comments marked with "EDIT" to customize
   - Typing words can be changed in the typingWords array
   - Animation timings can be adjusted
   
============================================ */

// Wait for DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // INITIALIZE ALL FEATURES
    // ============================================
    
    initThemeToggle();
    initLanguageToggle();
    initMobileMenu();
    initTypingAnimation();
    initScrollAnimations();
    initSkillBarAnimations();
    initBackToTop();
    initNavbarScroll();
    initContactForm();
    updateCurrentYear();
    initSmoothScroll();
    initMobileSocialBar();
    initTouchFeedback();
    initGalleryLightbox();
    
    console.log('Portfolio website loaded successfully! 🚀');
});

// ============================================
// THEME TOGGLE (DARK/LIGHT MODE)
// ============================================

/**
 * Initialize theme toggle functionality
 * - Checks localStorage for saved theme preference
 * - Applies theme on page load
 * - Toggles theme on button click
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme');
    
    // Apply saved theme or check system preference
    if (savedTheme === 'dark') {
        html.classList.add('dark');
    } else if (savedTheme === 'light') {
        html.classList.remove('dark');
    } else {
        // Check system preference if no saved theme
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            html.classList.add('dark');
        }
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', function() {
        html.classList.toggle('dark');
        
        // Save preference to localStorage
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        // Add a nice transition effect
        document.body.style.transition = 'background-color 0.3s ease';
    });
}

// ============================================
// LANGUAGE TOGGLE (ENGLISH/BANGLA)
// ============================================

/**
 * Initialize language toggle functionality
 * - Switches between English and Bangla
 * - Saves preference to localStorage
 * - Updates all text with data-en and data-bn attributes
 */
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    let currentLang = localStorage.getItem('language') || 'en';
    
    // Apply saved language on load
    updateLanguage(currentLang);
    updateLangButton(currentLang);
    
    // Toggle language on button click
    langToggle.addEventListener('click', function() {
        currentLang = currentLang === 'en' ? 'bn' : 'en';
        updateLanguage(currentLang);
        updateLangButton(currentLang);
        localStorage.setItem('language', currentLang);
    });
}

/**
 * Update all text elements with language data attributes
 * @param {string} lang - Language code ('en' or 'bn')
 */
function updateLanguage(lang) {
    // Find all elements with data-en or data-bn attributes
    const elements = document.querySelectorAll('[data-en], [data-bn]');
    
    elements.forEach(function(element) {
        const text = element.getAttribute('data-' + lang);
        if (text) {
            element.textContent = text;
        }
    });
}

/**
 * Update the language toggle button text
 * @param {string} lang - Current language code
 */
function updateLangButton(lang) {
    const langToggle = document.getElementById('langToggle');
    langToggle.innerHTML = '<span class="text-sm font-medium">' + (lang === 'en' ? 'EN' : 'বাং') + '</span>';
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================

/**
 * Initialize mobile menu functionality
 * - Opens/closes mobile menu on hamburger click
 * - Closes menu when clicking a link
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu.querySelectorAll('a');
    
    // Toggle mobile menu on button click
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        // Animate hamburger icon
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
    
    // Close menu when clicking a link
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// ============================================
// TYPING ANIMATION
// ============================================

/**
 * Initialize typing animation in hero section
 * - Cycles through predefined words
 * - Types and deletes characters with animation
 * - Supports English and Bangla based on current language
 */
function initTypingAnimation() {
    const typingElement = document.getElementById('typingText');
    
    // EDIT: Change these words to your own titles/roles
    // English and Bangla versions
    const typingWordsEN = [
        'Student',
        'Web Developer',
        'Learner',
        'Problem Solver',
        'Tech Enthusiast',
        'Creative Coder'
    ];
    
    const typingWordsBN = [
        'শিক্ষার্থী',
        'ওয়েব ডেভেলপার',
        'শিক্ষানবিস',
        'সমস্যা সমাধানকারী',
        'প্রযুক্তি উৎসাহী',
        'সৃজনশীল কোডার'
    ];
    
    // Typing animation settings
    const typingSpeed = 100;    // Speed of typing (ms per character)
    const deletingSpeed = 50;   // Speed of deleting (ms per character)
    const pauseTime = 2000;     // Pause time after typing a word (ms)
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        // Get current language
        const currentLang = localStorage.getItem('language') || 'en';
        const typingWords = currentLang === 'bn' ? typingWordsBN : typingWordsEN;
        const currentWord = typingWords[wordIndex];
        
        if (isDeleting) {
            // Deleting characters
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % typingWords.length;
                setTimeout(type, 500);
                return;
            }
            
            setTimeout(type, deletingSpeed);
        } else {
            // Typing characters
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(type, pauseTime);
                return;
            }
            
            setTimeout(type, typingSpeed);
        }
    }
    
    // Start typing animation
    type();
}

// ============================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// ============================================

/**
 * Initialize scroll-based animations
 * - Uses IntersectionObserver for performance
 * - Adds 'visible' class when elements enter viewport
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    // Options for IntersectionObserver
    const observerOptions = {
        root: null,              // Use viewport as root
        rootMargin: '0px',       // No margin
        threshold: 0.1           // Trigger when 10% of element is visible
    };
    
    // Create observer
    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Add visible class with delay for staggered animation
                const delay = entry.target.dataset.delay || 0;
                
                setTimeout(function() {
                    entry.target.classList.add('visible');
                }, delay);
                
                // Optionally stop observing after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
}

// ============================================
// SKILL BAR ANIMATIONS
// ============================================

/**
 * Initialize animated skill progress bars
 * - Animates bars when they come into view
 * - Uses data-progress attribute for width
 */
function initSkillBarAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const progress = progressBar.getAttribute('data-progress');
                
                // Animate the width
                setTimeout(function() {
                    progressBar.style.width = progress + '%';
                }, 200);
                
                // Stop observing after animation
                observer.unobserve(progressBar);
            }
        });
    }, observerOptions);
    
    // Observe all skill bars
    skillBars.forEach(function(bar) {
        observer.observe(bar);
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================

/**
 * Initialize back to top button
 * - Shows button when scrolled down
 * - Smooth scrolls to top on click
 */
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

/**
 * Initialize navbar scroll effect
 * - Changes navbar background on scroll
 * - Adds shadow when scrolled
 */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================

/**
 * Initialize smooth scrolling for anchor links
 * - Smoothly scrolls to sections when clicking nav links
 * - Handles mobile bottom bar offset
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Get navbar height for offset
                const navbar = document.getElementById('navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                
                // Check if mobile social bar is visible (on mobile devices)
                const isMobile = window.innerWidth <= 768;
                const mobileBarHeight = isMobile ? 60 : 0; // Account for bottom bar when scrolling to contact
                
                // Calculate scroll position
                let targetPosition = target.offsetTop - navbarHeight;
                
                // If scrolling to contact on mobile, account for bottom bar
                if (href === '#contact' && isMobile) {
                    targetPosition -= mobileBarHeight;
                }
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobileMenu');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
}

// ============================================
// CONTACT FORM HANDLING
// ============================================

/**
 * Initialize contact form
 * - Validates form inputs
 * - Shows success message on submit
 * - Can be connected to backend or email service
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }
            
            // Email validation
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email!', 'error');
                return;
            }
            
            // Simulate form submission
            // EDIT: Connect this to your actual form handling service
            // You can use services like:
            // - Formspree (https://formspree.io)
            // - Netlify Forms
            // - EmailJS
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate sending (replace with actual submission)
            setTimeout(function() {
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Show success message
                showNotification('Message sent successfully! I will get back to you soon.', 'success');
                
                // Reset form
                contactForm.reset();
            }, 2000);
        });
    }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Whether email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification message
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 */
function showNotification(message, type) {
    // Check if notification already exists
    let notification = document.querySelector('.notification');
    
    if (notification) {
        notification.remove();
    }
    
    // Create notification element
    notification = document.createElement('div');
    notification.className = 'notification fixed top-24 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300';
    
    if (type === 'success') {
        notification.classList.add('bg-green-500', 'text-white');
        notification.innerHTML = '<i class="fas fa-check-circle mr-2"></i>' + message;
    } else {
        notification.classList.add('bg-red-500', 'text-white');
        notification.innerHTML = '<i class="fas fa-exclamation-circle mr-2"></i>' + message;
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(function() {
        notification.style.opacity = '0';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 5000);
}

// ============================================
// UPDATE CURRENT YEAR
// ============================================

/**
 * Update footer copyright year automatically
 */
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// ADDITIONAL UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function for performance optimization
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}

// ============================================
// EASTER EGG / CONSOLE MESSAGE
// ============================================

/**
 * Fun console message for fellow developers
 */
console.log('%c Welcome to my Portfolio! 🎉', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
console.log('%c Built with ❤️ using HTML, Tailwind CSS & JavaScript', 'color: #ec4899; font-size: 14px;');
console.log('%c Feel free to check out the code!', 'color: #3b82f6; font-size: 14px;');

// ============================================
// MOBILE SOCIAL BAR - Active State
// ============================================

/**
 * Initialize mobile social bar
 * - Highlights current section in bottom nav
 * - Updates active state on scroll
 */
function initMobileSocialBar() {
    const socialBar = document.querySelector('.mobile-social-bar');
    if (!socialBar) return;
    
    const links = socialBar.querySelectorAll('a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    
    // Update active link based on scroll position
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                links.forEach(function(link) {
                    link.classList.remove('text-purple-600', 'dark:text-purple-400');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('text-purple-600', 'dark:text-purple-400');
                    }
                });
            }
        });
    }
    
    // Throttled scroll handler for performance
    window.addEventListener('scroll', throttle(updateActiveLink, 100));
    
    // Initial check
    updateActiveLink();
}

// ============================================
// TOUCH FEEDBACK FOR MOBILE
// ============================================

/**
 * Initialize touch feedback for better mobile UX
 * - Adds visual feedback on touch
 * - Improves perceived responsiveness
 */
function initTouchFeedback() {
    // Check if touch device
    if (!('ontouchstart' in window)) return;
    
    // Add touch feedback to interactive elements
    const interactiveElements = document.querySelectorAll('.gradient-btn, .outline-btn, .project-card, .hobby-card, .glass-card, .social-link');
    
    interactiveElements.forEach(function(element) {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '1';
        }, { passive: true });
        
        element.addEventListener('touchcancel', function() {
            this.style.opacity = '1';
        }, { passive: true });
    });
    
    // Prevent 300ms delay on touch (if not already handled)
    document.addEventListener('touchstart', function() {}, { passive: true });
}

// ============================================
// VIEWPORT HEIGHT FIX FOR MOBILE
// ============================================

/**
 * Fix viewport height on mobile browsers
 * - Handles the address bar appearing/disappearing
 * - Sets correct vh value
 */
(function() {
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', debounce(setViewportHeight, 100));
    window.addEventListener('orientationchange', function() {
        setTimeout(setViewportHeight, 100);
    });
})();

// ============================================
// GALLERY LIGHTBOX FUNCTIONALITY
// ============================================

// Global variables for lightbox
let currentSlideIndex = 0;
let galleryItems = [];

/**
 * Initialize gallery lightbox
 * - Sets up keyboard navigation
 * - Handles swipe gestures on mobile
 */
function initGalleryLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    // Collect all gallery items
    galleryItems = document.querySelectorAll('.gallery-item');
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
        if (e.key === 'ArrowLeft') {
            changeSlide(-1);
        }
        if (e.key === 'ArrowRight') {
            changeSlide(1);
        }
    });
    
    // Add swipe gesture support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                changeSlide(1);
            } else {
                // Swipe right - previous image
                changeSlide(-1);
            }
        }
    }
}

/**
 * Open lightbox with the clicked image
 * @param {HTMLElement} element - The clicked gallery item
 */
function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    
    if (!lightbox || !lightboxImg) return;
    
    // Find the index of the clicked item
    const items = document.querySelectorAll('.gallery-item');
    items.forEach(function(item, index) {
        if (item === element) {
            currentSlideIndex = index;
        }
    });
    
    // Get image and info from the clicked element
    const img = element.querySelector('img');
    const title = element.querySelector('.gallery-info h4');
    const desc = element.querySelector('.gallery-info p');
    
    // Set lightbox content
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    
    if (title && lightboxTitle) {
        lightboxTitle.textContent = title.textContent;
    }
    if (desc && lightboxDesc) {
        lightboxDesc.textContent = desc.textContent;
    }
    
    // Show lightbox
    lightbox.classList.add('active');
    
    // Prevent body scroll when lightbox is open
    document.body.style.overflow = 'hidden';
}

/**
 * Close the lightbox
 */
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = '';
}

/**
 * Change to next/previous slide
 * @param {number} direction - 1 for next, -1 for previous
 */
function changeSlide(direction) {
    const items = document.querySelectorAll('.gallery-item');
    if (items.length === 0) return;
    
    // Calculate new index
    currentSlideIndex += direction;
    
    // Loop around
    if (currentSlideIndex >= items.length) {
        currentSlideIndex = 0;
    }
    if (currentSlideIndex < 0) {
        currentSlideIndex = items.length - 1;
    }
    
    // Get the new item and update lightbox
    const newItem = items[currentSlideIndex];
    const img = newItem.querySelector('img');
    const title = newItem.querySelector('.gallery-info h4');
    const desc = newItem.querySelector('.gallery-info p');
    
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    
    // Add fade animation
    if (lightboxImg) {
        lightboxImg.style.opacity = '0';
        setTimeout(function() {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxImg.style.opacity = '1';
        }, 150);
    }
    
    if (title && lightboxTitle) {
        lightboxTitle.textContent = title.textContent;
    }
    if (desc && lightboxDesc) {
        lightboxDesc.textContent = desc.textContent;
    }
}

// ============================================
// END OF JAVASCRIPT
// ============================================
