// Register ScrollTrigger and ScrollToPlugin
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ============================================
// PAGE ENTRANCE ANIMATIONS
// ============================================

const tl = gsap.timeline();

// Enhanced header animation
tl.from(".site-header", {
    y: -120,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    filter: "blur(10px)"
}, 0);

// Animate logo with enhanced effects
tl.from(".logo", {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)"
}, 0.2);

// Animate nav links with stagger
tl.from(".nav-links li", {
    y: -30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out"
}, 0.3);

// Animate resume button
tl.from(".resume-btn", {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    ease: "back.out(1.7)"
}, 0.4);

// Animate hero badge with bounce
tl.from(".hero-badge", {
    y: 40,
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    ease: "back.out(1.7)"
}, 0.2);

// Animate hero subtitle with slide
tl.from(".hero-subtitle", {
    x: -50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, 0.3);

// Animate hero title with enhanced stagger
tl.from(".hero-title", {
    y: 60,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
}, 0.4);

// Animate hero description
tl.from(".hero-description", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, 0.5);

// Animate location
tl.from(".location", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
}, 0.6);

// Animate buttons with enhanced effects
tl.from(".hero-buttons button", {
    y: 40,
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.7)"
}, 0.7);

// Animate contact links
tl.from(".contact-links a", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power3.out"
}, 0.8);

// Animate profile circle with rotation
tl.from(".profile-circle", {
    scale: 0.5,
    opacity: 0,
    rotation: -180,
    duration: 1.2,
    ease: "back.out(1.7)"
}, 0.4);

// Animate profile card
tl.from(".profile-card", {
    y: 50,
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    ease: "back.out(1.7)"
}, 0.5);

// Animate scroll indicator
tl.from(".scroll-indicator", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out"
}, 0.9);

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

// About section reveal with enhanced effects
gsap.from(".about-card", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    opacity: 0,
    scale: 0.9,
    rotationX: 15,
    duration: 1,
    ease: "power3.out",
    transformOrigin: "center bottom"
});

// Enhanced stat boxes animation
gsap.utils.toArray(".stat-box").forEach((box, index) => {
    gsap.from(box, {
        scrollTrigger: {
            trigger: ".about-stats",
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        scale: 0.8,
        rotationY: -15,
        duration: 0.8,
        delay: index * 0.15,
        ease: "back.out(1.7)",
        transformOrigin: "center bottom"
    });
});

// Skills grid reveal with 3D effects
gsap.from(".skill-card", {
    scrollTrigger: {
        trigger: ".skills",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    y: 60,
    opacity: 0,
    scale: 0.9,
    rotationX: 20,
    duration: 0.8,
    stagger: {
        each: 0.12,
        from: "start"
    },
    ease: "power3.out",
    transformOrigin: "center bottom"
});

// Enhanced animated skill progress bars
gsap.utils.toArray(".skill-progress").forEach((progress) => {
    const width = progress.style.width;
    progress.style.width = "0%";

    gsap.to(progress, {
        scrollTrigger: {
            trigger: progress.parentElement,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        width: width,
        duration: 2,
        ease: "power2.out"
    });
});

// Projects grid reveal with premium effects
gsap.from(".project-card", {
    scrollTrigger: {
        trigger: ".projects",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    opacity: 0,
    scale: 0.9,
    rotationY: 25,
    duration: 0.9,
    stagger: {
        each: 0.18,
        from: "start"
    },
    ease: "power3.out",
    transformOrigin: "center bottom"
});

// Timeline items reveal with slide effects
gsap.from(".timeline-item", {
    scrollTrigger: {
        trigger: ".experience",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    x: -60,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    stagger: {
        each: 0.2,
        from: "start"
    },
    ease: "power3.out"
});

// Education cards reveal with bounce
gsap.from(".edu-card", {
    scrollTrigger: {
        trigger: ".education",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    y: 60,
    opacity: 0,
    scale: 0.9,
    rotationX: -15,
    duration: 0.8,
    stagger: {
        each: 0.15,
        from: "start"
    },
    ease: "back.out(1.7)",
    transformOrigin: "center top"
});

// Contact section reveal
gsap.from(".contact-form-panel, .contact-info-panel", {
    scrollTrigger: {
        trigger: ".contact",
        start: "top 70%",
        toggleActions: "play none none reverse"
    },
    y: 70,
    opacity: 0,
    scale: 0.95,
    duration: 0.9,
    stagger: 0.3,
    ease: "power3.out"
});

// ============================================
// ENHANCED HOVER EFFECTS
// ============================================

// Skill cards premium hover effect
document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("mouseenter", function() {
        gsap.to(this, {
            scale: 1.08,
            rotationY: 5,
            y: -15,
            duration: 0.4,
            ease: "power2.out",
            boxShadow: "0 20px 40px rgba(96, 165, 250, 0.3), 0 0 60px rgba(96, 165, 250, 0.2)"
        });
    });

    card.addEventListener("mouseleave", function() {
        gsap.to(this, {
            scale: 1,
            rotationY: 0,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
        });
    });
});

// Project cards enhanced 3D tilt effect
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 12;
        const rotateY = (centerX - x) / 12;

        gsap.to(this, {
            rotationX: rotateX,
            rotationY: rotateY,
            transformPerspective: 1000,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    card.addEventListener("mouseleave", function() {
        gsap.to(this, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});

// Enhanced stat boxes hover
document.querySelectorAll(".stat-box").forEach(box => {
    box.addEventListener("mouseenter", function() {
        gsap.to(this, {
            y: -12,
            scale: 1.05,
            rotationY: 5,
            duration: 0.3,
            ease: "back.out(1.7)",
            boxShadow: "0 20px 40px rgba(96, 165, 250, 0.4), 0 0 60px rgba(6, 182, 212, 0.2)"
        });
    });

    box.addEventListener("mouseleave", function() {
        gsap.to(this, {
            y: 0,
            scale: 1,
            rotationY: 0,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
        });
    });
});

// Education cards hover effect
document.querySelectorAll(".edu-card").forEach(card => {
    card.addEventListener("mouseenter", function() {
        gsap.to(this, {
            y: -15,
            scale: 1.03,
            rotationX: -5,
            duration: 0.4,
            ease: "power2.out",
            boxShadow: "0 25px 50px rgba(167, 139, 250, 0.3), 0 0 80px rgba(167, 139, 250, 0.2)"
        });
    });

    card.addEventListener("mouseleave", function() {
        gsap.to(this, {
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 0.4,
            ease: "power2.out",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
        });
    });
});

// Timeline items hover
document.querySelectorAll(".timeline-item").forEach(item => {
    item.addEventListener("mouseenter", function() {
        gsap.to(this, {
            x: 10,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 15px 30px rgba(6, 182, 212, 0.2), 0 0 50px rgba(6, 182, 212, 0.15)"
        });
    });

    item.addEventListener("mouseleave", function() {
        gsap.to(this, {
            x: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
        });
    });
});

// Contact info cards hover
document.querySelectorAll(".contact-info-card").forEach(card => {
    card.addEventListener("mouseenter", function() {
        gsap.to(this, {
            x: 12,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 15px 30px rgba(6, 182, 212, 0.25), 0 0 50px rgba(6, 182, 212, 0.15)"
        });
    });

    card.addEventListener("mouseleave", function() {
        gsap.to(this, {
            x: 0,
            scale: 1,
            duration: 0.3,
            ease: "power2.out",
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)"
        });
    });
});

// ============================================
// ENHANCED SCROLL PROGRESS INDICATOR
// ============================================

const progressBar = document.createElement("div");
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, #60a5fa 0%, #06b6d4 30%, #a78bfa 60%, #f472b6 100%);
    z-index: 999;
    width: 0%;
    box-shadow: 0 0 20px rgba(96, 165, 250, 0.5);
    border-radius: 0 2px 2px 0;
`;
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const progress = (scrollTop / scrollHeight) * 100;

    gsap.to(progressBar, {
        width: progress + "%",
        duration: 0.1,
        ease: "none"
    });
});

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================

document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                gsap.to(window, {
                    scrollTo: {
                        y: target,
                        autoKill: false
                    },
                    duration: 0.75,
                    ease: "power3.inOut"
                });

                if (navLinks && navLinks.classList.contains('open')) {
                    navLinks.classList.remove('open');
                    if (mobileToggle) {
                        mobileToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        }
    });
});

const mobileToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (event) => {
        if (!navLinks.contains(event.target) && !mobileToggle.contains(event.target)) {
            navLinks.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// ============================================
// ANIMATED NUMBER COUNTER
// ============================================

function animateCounters() {
    gsap.utils.toArray(".stat-number").forEach((element) => {
        const finalValue = element.innerText.replace(/\D/g, "");
        
        if (finalValue) {
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element.closest(".stat-box"),
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                duration: 2,
                textContent: "0",
                ease: "power2.out",
                snap: { textContent: 1 },
                onUpdate: function() {
                    const currentValue = Math.floor(this.targets()[0].textContent);
                    element.textContent = currentValue + (element.innerText.match(/[^\d]/g) ? element.innerText.match(/[^\d]/g)[0] : "");
                }
            });
        }
    });
}

animateCounters();

// ============================================
// PARALLAX SCROLL EFFECT
// ============================================

gsap.utils.toArray("section").forEach((section) => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top center",
            end: "bottom center",
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
            }
        },
        y: 30 * (1 - window.scrollY / window.innerHeight),
        opacity: 1 - Math.max(0, (window.scrollY - section.offsetTop) / window.innerHeight) * 0.3,
        ease: "none"
    });
});

// ============================================
// NAVIGATION SCROLL HIGHLIGHT
// ============================================

window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });
    
    navLinks.forEach((link) => {
        const targetId = link.getAttribute("href").replace('#', '');
        link.classList.toggle("active", targetId === current);
    });
});

// ============================================
// ENHANCED PARALLAX EFFECTS
// ============================================

gsap.utils.toArray(".hero-content").forEach((element) => {
    gsap.to(element, {
        scrollTrigger: {
            trigger: ".hero",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        },
        y: -50,
        ease: "none"
    });
});

gsap.utils.toArray(".profile-circle").forEach((element) => {
    gsap.to(element, {
        scrollTrigger: {
            trigger: ".hero",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        },
        y: -30,
        rotation: 10,
        ease: "none"
    });
});

// ============================================
// STAGGERED TEXT ANIMATION
// ============================================

function animateTextOnScroll() {
    gsap.utils.toArray(".section-heading").forEach((heading) => {
        const text = heading.textContent;
        heading.innerHTML = text.split("").map(char => 
            char === " " ? "<span>&nbsp;</span>" : `<span>${char}</span>`
        ).join("");
        
        gsap.from(heading.querySelectorAll("span"), {
            scrollTrigger: {
                trigger: heading,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 20,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out"
        });
    });
}

animateTextOnScroll();

// ============================================
// MOUSE FOLLOW CURSOR GLOW EFFECT
// ============================================

// ============================================
// FLOATING PARTICLES ANIMATION
// ============================================

// ============================================
// PAGE UNLOAD ANIMATION
// ============================================

window.addEventListener("beforeunload", () => {
    gsap.to("body", {
        opacity: 0,
        duration: 0.5,
        ease: "power2.in"
    });
});

// ============================================
// FORM VALIDATION AND ANIMATION
// ============================================

const contactForm = document.querySelector(".contact-form-panel form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll("input, textarea");
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                gsap.to(input, {
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    borderColor: "rgba(239, 68, 68, 0.5)",
                    duration: 0.3
                });
            }
        });
        
        if (isValid) {
            const submitBtn = this.querySelector(".contact-submit-btn");
            gsap.to(submitBtn, {
                scale: 0.95,
                duration: 0.2,
                yoyo: true,
                repeat: 1
            });
            
            // Success message
            const message = document.createElement("div");
            message.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #06b6d4, #60a5fa);
                color: white;
                padding: 16px 24px;
                border-radius: 8px;
                font-weight: 600;
                z-index: 2000;
            `;
            message.textContent = "Message sent successfully!";
            document.body.appendChild(message);
            
            gsap.fromTo(message, 
                { opacity: 0, y: -20 },
                { opacity: 1, y: 0, duration: 0.3 }
            );
            
            gsap.to(message, {
                opacity: 0,
                y: -20,
                duration: 0.3,
                delay: 3,
                onComplete: () => message.remove()
            });
            
            this.reset();
        }
    });
}

// ============================================
// DYNAMIC BACKGROUND PARTICLES
// ============================================

gsap.to(".background-mesh", {
    backgroundPositionX: 100,
    backgroundPositionY: 100,
    duration: 20,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// ============================================
// LAZY LOAD IMAGES
// ============================================

if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const image = entry.target;
                image.src = image.dataset.src || image.src;
                gsap.from(image, {
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.out"
                });
                imageObserver.unobserve(image);
            }
        });
    });
    
    document.querySelectorAll("img").forEach(img => imageObserver.observe(img));
}

// ============================================
// SMOOTH PAGE LOAD
// ============================================

const pageLoader = document.querySelector('.page-loader');
let loaderHasHidden = false;

function hidePageLoader(delay = 0) {
    if (!pageLoader || loaderHasHidden) return;
    loaderHasHidden = true;

    document.body.style.overflow = '';

    const finishHide = () => {
        if (!pageLoader) return;
        pageLoader.classList.add('hidden');
        pageLoader.style.opacity = '0';
        pageLoader.style.visibility = 'hidden';
        pageLoader.style.pointerEvents = 'none';
        pageLoader.style.display = 'none';
        pageLoader.style.zIndex = '-1';

        document.documentElement.style.overflow = 'visible';
        document.body.style.overflow = 'visible';
        document.body.style.opacity = '1';
        document.body.style.visibility = 'visible';

        const header = document.querySelector('.site-header');
        if (header) {
            if (typeof gsap !== 'undefined') {
                gsap.killTweensOf(header);
                gsap.killTweensOf(document.body);
            }
            header.style.animation = 'none';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
            header.style.visibility = 'visible';
        }
    };

    pageLoader.style.transition = 'opacity 0.8s ease, visibility 0.8s ease';
    pageLoader.style.opacity = '0';

    window.setTimeout(finishHide, (delay * 1000) + 900);
}

function revealPageContent() {
    document.documentElement.style.overflow = 'visible';
    document.body.style.overflow = 'visible';
    document.body.style.opacity = '1';
    document.body.style.visibility = 'visible';

    const header = document.querySelector('.site-header');
    if (header) {
        header.style.opacity = '1';
        header.style.transform = 'translateY(0)';
        header.style.visibility = 'visible';
    }

    if (typeof gsap !== 'undefined') {
        const header = document.querySelector('.site-header');
        if (header) {
            gsap.killTweensOf(header);
            header.style.animation = 'none';
        }
        gsap.killTweensOf(document.body);

        gsap.fromTo(document.body, { opacity: 0 }, {
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out'
        });

        gsap.from('.floating-orb', {
            y: 20,
            opacity: 0,
            scale: 0.93,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out'
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    document.body.style.overflow = 'hidden';
});

window.addEventListener('load', () => {
    revealPageContent();
    hidePageLoader();
});

window.setTimeout(() => {
    revealPageContent();
    hidePageLoader();
}, 2800);

// ============================================
// PRECISE CLICKABLE MICRO-INTERACTIONS
// ============================================

const interactiveElements = document.querySelectorAll(
    '.btn-primary, .btn-secondary, .resume-btn, .contact-links a, .nav-links a, .contact-info-card'
);

interactiveElements.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        gsap.to(element, {
            scale: 1.02,
            boxShadow: '0 18px 42px rgba(96, 165, 250, 0.25)',
            duration: 0.25,
            ease: 'power2.out'
        });
    });

    element.addEventListener('mouseleave', () => {
        gsap.to(element, {
            scale: 1,
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
            duration: 0.25,
            ease: 'power2.out'
        });
    });
});

// ============================================
// FLOATING BACKGROUND ORB ANIMATION
// ============================================

gsap.utils.toArray('.floating-orb').forEach((orb, index) => {
    gsap.to(orb, {
        x: index % 2 === 0 ? '22px' : '-22px',
        y: index % 2 === 0 ? '-18px' : '18px',
        duration: 22 + index * 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
});

// ============================================
// RESIZE HANDLER FOR RESPONSIVE
// ============================================

let resizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        if (navLinks && window.innerWidth > 768) {
            navLinks.classList.remove('open');
            if (mobileToggle) {
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        }
    }, 250);
});

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    ScrollTrigger.refresh();
});
