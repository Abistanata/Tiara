// ==========================================
// ROMANTIC ELEGANT WEBSITE - JAVASCRIPT
// Senior Frontend Motion Engineer
// ==========================================

// Scroll lock state
let scrollLocked = true;
let heartPageLocked = false;
let heartClicked = false;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);
    
    // Lock scroll initially
    lockScroll();
    
    // Initialize all animations
    initPageLoad();
    initCursorEffect();
    initScrollProgress();
    initSmoothScroll();
    initParticles();
    initHeroAnimation();
    initScrollReveal();
    initHeartPage();
    initBouquetPage();
    initGalleryAnimation();
    initScrollArrow();
    
});

// ==========================================
// SCROLL LOCK/UNLOCK FUNCTIONS
// ==========================================
function lockScroll() {
    // Allow scroll within page, but prevent jumping to next section
    scrollLocked = true;
    window.addEventListener('scroll', preventSectionScroll);
}

function preventSectionScroll() {
    if (scrollLocked) {
        const heroSection = document.querySelector('.hero-section');
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        
        // If user tries to scroll past hero, snap back
        if (window.scrollY > heroBottom - window.innerHeight + 50) {
            window.scrollTo({
                top: heroBottom - window.innerHeight + 50,
                behavior: 'auto'
            });
        }
    }
    
    // Guard heart page - prevent scrolling to bouquet page
    if (heartPageLocked && !heartClicked) {
        const heartPage = document.querySelector('.heart-page');
        const heartPageBottom = heartPage.offsetTop + heartPage.offsetHeight;
        
        // If user tries to scroll past heart page, snap back
        if (window.scrollY > heartPageBottom - window.innerHeight + 50) {
            window.scrollTo({
                top: heartPageBottom - window.innerHeight + 50,
                behavior: 'auto'
            });
        }
    }
}

function unlockScroll() {
    scrollLocked = false;
    window.removeEventListener('scroll', preventSectionScroll);
}

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================
function initPageLoad() {
    const pageWrapper = document.querySelector('.page-wrapper');
    
    gsap.to(pageWrapper, {
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
        delay: 0.3
    });
}

// ==========================================
// CURSOR GLOW EFFECT
// ==========================================
function initCursorEffect() {
    const cursorGlow = document.querySelector('.cursor-glow');
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor glow on first movement
        if (cursorGlow.style.opacity === '0' || cursorGlow.style.opacity === '') {
            gsap.to(cursorGlow, {
                opacity: 1,
                duration: 0.6,
                ease: 'power2.out'
            });
        }
    });
    
    // Smooth cursor follow animation
    function animateCursor() {
        // Smooth interpolation for elegant movement
        currentX += (mouseX - currentX) * 0.15;
        currentY += (mouseY - currentY) * 0.15;
        
        cursorGlow.style.left = currentX + 'px';
        cursorGlow.style.top = currentY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
}

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        progressBar.style.width = scrolled + '%';
    });
}

// ==========================================
// SMOOTH SCROLLING (Custom Implementation)
// ==========================================
function initSmoothScroll() {
    // Smooth scroll to sections on arrow click
    const scrollArrowContainer = document.querySelector('.scroll-arrow-container');
    const scrollArrow = document.querySelector('.scroll-arrow');
    const bgMusic = document.getElementById('bgMusic');
    
    if (scrollArrow && scrollArrowContainer) {
        scrollArrow.addEventListener('click', () => {
            // Unlock scroll
            if (scrollLocked) {
                unlockScroll();
                
                // Fade out the hint and arrow container
                gsap.to(scrollArrowContainer, {
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                });
                
                // Add visual feedback - pulse animation
                gsap.to(scrollArrow, {
                    scale: 1.15,
                    duration: 0.3,
                    ease: 'power2.out',
                    yoyo: true,
                    repeat: 1
                });
                
                // Play background music
                if (bgMusic && bgMusic.paused) {
                    bgMusic.play().then(() => {
                        console.log('Music started playing');
                        
                        // Smooth scroll to welcome section after a brief delay
                        setTimeout(() => {
                            const welcomeSection = document.getElementById('welcome');
                            welcomeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 500);
                        
                    }).catch(error => {
                        console.log('Audio play failed:', error);
                        // Still unlock scroll even if audio fails
                        setTimeout(() => {
                            const welcomeSection = document.getElementById('welcome');
                            welcomeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 500);
                    });
                } else {
                    // If music already playing or no music element, just scroll
                    setTimeout(() => {
                        const welcomeSection = document.getElementById('welcome');
                        welcomeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 500);
                }
            }
        });
        
        // Add pulsing hint when page loads to encourage clicking
        gsap.to(scrollArrow, {
            scale: 1.08,
            filter: 'drop-shadow(0 8px 25px rgba(249, 168, 212, 0.8))',
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 3 // Start pulsing after initial animations
        });
    }
}

// ==========================================
// FLOATING HEART PARTICLES
// ==========================================
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
            this.opacity = 0;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 50;
            this.size = Math.random() * 15 + 8;
            this.speedY = Math.random() * 0.5 + 0.3;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.15 + 0.05;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        }
        
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            // Reset when particle goes off screen
            if (this.y < -50) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.globalAlpha = this.opacity;
            
            // Draw heart shape
            const size = this.size;
            ctx.fillStyle = 'rgba(255, 182, 193, 0.8)';
            ctx.beginPath();
            ctx.moveTo(0, size / 4);
            ctx.bezierCurveTo(-size / 2, -size / 4, -size, size / 8, 0, size);
            ctx.bezierCurveTo(size, size / 8, size / 2, -size / 4, 0, size / 4);
            ctx.fill();
            
            ctx.restore();
        }
    }
    
    // Create particles
    const particles = [];
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// ==========================================
// HERO SECTION ANIMATION
// ==========================================
function initHeroAnimation() {
    const timeline = gsap.timeline({
        defaults: {
            ease: 'power3.out'
        }
    });
    
    // Animate greeting
    timeline.to('.hero-greeting', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.5
    });
    
    // Animate name lines with stagger
    timeline.to('.name-line', {
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.12,
        ease: 'expo.out'
    }, '-=0.6');
    
    // Animate hero text container
    timeline.to('.hero-text', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, '-=1.5');
    
    // Animate hearts
    timeline.to('.hero-hearts', {
        opacity: 1,
        duration: 1.2
    }, '-=1');
    
    timeline.to('.heart-icon', {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        stagger: 0.15,
        ease: 'back.out(1.4)'
    }, '-=0.8');
    
    // Animate image
    timeline.to('.hero-image-container', {
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out'
    }, '-=1.2');
    
    // Animate subtitle
    timeline.to('.hero-subtitle', {
        opacity: 1,
        y: 0,
        duration: 1.2
    }, '-=0.6');
    
    // Animate scroll arrow container
    timeline.to('.scroll-arrow-container', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, '-=0.4');
    
    // Continuous floating hearts animation
    gsap.to('.heart-1', {
        y: -20,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.heart-2', {
        y: -15,
        x: 10,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5
    });
    
    gsap.to('.heart-3', {
        y: -18,
        x: -8,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
    });
}

// ==========================================
// SCROLL ARROW ANIMATION
// ==========================================
function initScrollArrow() {
    const arrow = document.querySelector('.scroll-arrow');
    
    if (arrow) {
        // Gentle bounce animation
        gsap.to(arrow, {
            y: 10,
            duration: 1.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: 2
        });
    }
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================
function initScrollReveal() {
    
    // Welcome Section
    gsap.to('.welcome-content', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        filter: 'blur(0px)',
        scale: 1,
        duration: 2,
        ease: 'power2.out'
    });
    
    // Welcome hearts stagger animation
    gsap.to('.welcome-heart', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 60%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        scale: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: 'back.out(1.5)'
    });
    
    // Floating animation for welcome hearts
    gsap.to('.welcome-heart:nth-child(1)', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 60%'
        },
        y: -30,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.welcome-heart:nth-child(2)', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 60%'
        },
        y: -25,
        x: 15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.5
    });
    
    gsap.to('.welcome-heart:nth-child(3)', {
        scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 60%'
        },
        y: -20,
        x: -10,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1
    });
    
    // About Section - Image reveal with clip-path
    gsap.to('.about-image', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.8,
        ease: 'power3.out'
    });
    
    // About Section - Content with split animation
    const aboutTitle = document.querySelector('.about-title');
    const aboutText = document.querySelector('.about-text');
    
    if (aboutTitle && aboutText) {
        // Split title into words
        const titleWords = aboutTitle.textContent.split('<br>').join(' ').split(' ');
        aboutTitle.innerHTML = titleWords.map(word => 
            `<span style="display: inline-block; opacity: 0;">${word}</span>`
        ).join(' ');
        
        gsap.to('.about-title span', {
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top 65%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.08,
            ease: 'power2.out'
        });
        
        gsap.to('.about-content', {
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top 60%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out'
        });
    }
    
    // About Section - Parallax effect
    gsap.to('.about-image img', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        },
        y: -50,
        ease: 'none'
    });
    
    // Love Content inside About Section
    const loveTitle = document.querySelector('.love-title');
    const loveText = document.querySelector('.love-text');
    
    if (loveTitle && loveText) {
        // Split title into letters
        const titleLetters = loveTitle.textContent.split('');
        loveTitle.innerHTML = titleLetters.map(letter => 
            `<span style="display: inline-block; opacity: 0;">${letter === ' ' ? '&nbsp;' : letter}</span>`
        ).join('');
        
        gsap.to('.love-title span', {
            scrollTrigger: {
                trigger: '.love-content',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power2.out'
        });
        
        // Split text into words
        const textWords = loveText.textContent.split(' ');
        loveText.innerHTML = textWords.map(word => 
            `<span style="display: inline-block; opacity: 0;">${word}</span>`
        ).join(' ');
        
        gsap.to('.love-text span', {
            scrollTrigger: {
                trigger: '.love-content',
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.03,
            ease: 'power2.out',
            delay: 0.3
        });
        
        // Fade in love content container
        gsap.to('.love-content', {
            scrollTrigger: {
                trigger: '.love-content',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out'
        });
    }
}

// ==========================================
// HEART PAGE ANIMATION
// ==========================================
function initHeartPage() {
    const heartPage = document.querySelector('.heart-page-content');
    const interactiveHeart = document.getElementById('interactiveHeart');
    
    // Reveal heart page on scroll
    gsap.to(heartPage, {
        scrollTrigger: {
            trigger: '.heart-page',
            start: 'top 70%',
            toggleActions: 'play none none reverse',
            onEnter: () => {
                // Enable heart page scroll guard
                heartPageLocked = true;
                window.addEventListener('scroll', preventSectionScroll);
            }
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out'
    });
    
    // Heart click to navigate to bouquet page
    if (interactiveHeart) {
        interactiveHeart.addEventListener('click', () => {
            const bouquetPage = document.getElementById('bouquet-page');
            
            // Mark heart as clicked - unlock bouquet page
            heartClicked = true;
            heartPageLocked = false;
            
            // Add click animation
            gsap.to(interactiveHeart, {
                scale: 1.3,
                duration: 0.3,
                ease: 'back.out(2)',
                yoyo: true,
                repeat: 1,
                onComplete: () => {
                    // Scroll to bouquet page
                    bouquetPage.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }
}

// ==========================================
// BOUQUET PAGE ANIMATION
// ==========================================
function initBouquetPage() {
    
    // Create falling petals
    function createPetals() {
        const petalsContainer = document.getElementById('petals');
        if (!petalsContainer) return;
        
        const colors = [
            'linear-gradient(145deg, #d8a5a8 0%, #c98b8e 100%)',
            'linear-gradient(145deg, #e8c5c8 0%, #d8a5a8 100%)',
            'linear-gradient(145deg, #f0dfe0 0%, #e8c5c8 100%)',
            'linear-gradient(145deg, #fff0f0 0%, #ffe4e4 100%)'
        ];
        
        for (let i = 0; i < 60; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.background = colors[Math.floor(Math.random() * colors.length)];
            petal.style.animationDuration = (Math.random() * 10 + 12) + 's';
            petal.style.animationDelay = Math.random() * 5 + 's';
            petal.style.opacity = Math.random() * 0.4 + 0.2;
            
            const size = Math.random() * 8 + 8;
            petal.style.width = size + 'px';
            petal.style.height = size + 'px';
            
            petalsContainer.appendChild(petal);
        }
    }
    
    // Create floating hearts
    function createHearts() {
        const heartsContainer = document.getElementById('hearts');
        if (!heartsContainer) return;
        
        const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '🌸', '🌹'];
        
        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 10 + 12) + 'px';
            heart.style.animationDuration = (Math.random() * 8 + 12) + 's';
            heart.style.animationDelay = Math.random() * 10 + 's';
            heart.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
            heartsContainer.appendChild(heart);
        }
    }
    
    // Animate bouquet when scrolled into view
    gsap.to('.bouquet-display', {
        scrollTrigger: {
            trigger: '.bouquet-page',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: 'power3.out',
        onComplete: () => {
            bloomFlowers();
            animateWrapAndRibbon();
        }
    });
    
    // Animate message card
    gsap.to('.bouquet-page .message-card', {
        scrollTrigger: {
            trigger: '.bouquet-page',
            start: 'top 60%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 2.5,
        ease: 'power3.out'
    });
    
    // Bloom flowers function
    function bloomFlowers() {
        const flowers = document.querySelectorAll('.flower-item');
        flowers.forEach((flower, i) => {
            setTimeout(() => {
                flower.classList.add('bloom');
            }, 300 + (i * 200));
        });
    }
    
    // Animate wrap and ribbon
    function animateWrapAndRibbon() {
        gsap.to('.wrap', {
            opacity: 1,
            y: 0,
            duration: 1.5,
            delay: 1.5,
            ease: 'power3.out'
        });
        
        gsap.to('.ribbon', {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.2,
            delay: 1.8,
            ease: 'back.out(1.4)'
        });
    }
    
    // Initialize particles when bouquet page is in view
    ScrollTrigger.create({
        trigger: '.bouquet-page',
        start: 'top bottom',
        once: true,
        onEnter: () => {
            createPetals();
            createHearts();
        }
    });
}

// ==========================================
// GALLERY ANIMATION
// ==========================================
function initGalleryAnimation() {
    
    // Title reveal
    gsap.to('.galleries-title', {
        scrollTrigger: {
            trigger: '.galleries-section',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out'
    });
    
    // Cards stagger reveal
    gsap.to('.gallery-card', {
        scrollTrigger: {
            trigger: '.galleries-section',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: 'power3.out'
    });
    
    // 3D tilt effect on hover
    const cards = document.querySelectorAll('.gallery-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                rotationY: 5,
                rotationX: -5,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                rotationY: 0,
                rotationX: 0,
                duration: 0.6,
                ease: 'power2.out'
            });
        });
        
        // Advanced 3D tilt based on mouse position
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            gsap.to(this, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });
    
    // Parallax effect on gallery images
    gsap.utils.toArray('.card-image img').forEach((img, index) => {
        gsap.to(img, {
            scrollTrigger: {
                trigger: img.closest('.gallery-card'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            },
            y: -30,
            ease: 'none'
        });
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function for performance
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

// Performance optimization: Reduce animations on low-end devices
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(0.5);
}

// Log for debugging
console.log('%c✨ Romantic Elegant Website Loaded ✨', 'color: #f5a3b5; font-size: 16px; font-weight: bold;');
console.log('%cAnimations: GSAP + ScrollTrigger', 'color: #d97891; font-size: 12px;');
console.log('%cDesign: Premium Romantic Theme', 'color: #b8576d; font-size: 12px;');