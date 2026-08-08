// ============================================
// 1. SIDEBAR TOGGLE
// ============================================
const menuIcon = document.querySelector('.menu-icon');
const sidebar = document.querySelector('.sidebar');
const closeIcon = document.querySelector('.close-icon');
const body = document.body;

function openSidebar() {
    sidebar.classList.add('open');
    body.style.overflow = 'hidden';
}

function closeSidebar() {
    sidebar.classList.remove('open');
    body.style.overflow = '';
}

if (menuIcon) {
    menuIcon.addEventListener('click', openSidebar);
}

if (closeIcon) {
    closeIcon.addEventListener('click', closeSidebar);
}

// Sidebar tashqarisiga bosganda yopish
document.addEventListener('click', (e) => {
    if (sidebar && sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        !menuIcon.contains(e.target)) {
        closeSidebar();
    }
});

// ESC tugmasi bilan yopish
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSidebar();
    }
});

// ============================================
// 2. HEADER SCROLL EFFECT
// ============================================
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// 3. VIDEO PLAY/PAUSE ON HOVER
// ============================================
document.querySelectorAll('.project-vidbox video').forEach(video => {
    const overlay = video.closest('.project-vidbox').querySelector('.play-overlay');

    video.addEventListener('mouseenter', () => {
        video.play();
        if (overlay) overlay.style.opacity = '0';
    });

    video.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
        if (overlay) overlay.style.opacity = '1';
    });

    // Touch devices uchun
    video.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            if (overlay) overlay.style.opacity = '0';
        } else {
            video.pause();
            if (overlay) overlay.style.opacity = '1';
        }
    });
});

// ============================================
// 4. SMOOTH SCROLL FOR NAV LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Sidebarni yopish (agar ochiq bo'lsa)
            closeSidebar();
        }
    });
});

// ============================================
// 5. SCROLL DOWN BUTTON
// ============================================
const scrollDown = document.querySelector('.scroll-down');
if (scrollDown) {
    scrollDown.addEventListener('click', () => {
        const aboutSection = document.querySelector('.info-section');
        if (aboutSection) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = aboutSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}

// ============================================
// 6. PROJECT VIDEO AUTOPLAY ON VIEW
// ============================================
const projectVideos = document.querySelectorAll('.project-vidbox video');

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;
        const overlay = video.closest('.project-vidbox').querySelector('.play-overlay');

        if (entry.isIntersecting) {
            // Faqat avtomatik o'ynatish, hoverdan tashqari
            if (!video.matches(':hover')) {
                video.play();
                if (overlay) overlay.style.opacity = '0';
            }
        } else {
            video.pause();
            if (overlay) overlay.style.opacity = '1';
        }
    });
}, { threshold: 0.3 });

projectVideos.forEach(video => {
    videoObserver.observe(video);
});

// ============================================
// 7. CONTACT BUTTONS
// ============================================
document.querySelectorAll('.btn-contact, .btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        const contactSection = document.querySelector('#contact');
        if (contactSection) {
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = contactSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 8. FORM SUBMISSION
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const inputs = this.querySelectorAll('input, textarea');
        let allFilled = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                allFilled = false;
                input.classList.add('error');
                setTimeout(() => {
                    input.classList.remove('error');
                }, 3000);
            } else {
                input.classList.remove('error');
            }
        });

        if (allFilled) {
            const submitBtn = this.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '✅ Message Sent!';
            submitBtn.style.background = 'rgba(0, 255, 100, 0.15)';
            submitBtn.style.borderColor = 'rgba(0, 255, 100, 0.3)';

            // Formani tozalash
            inputs.forEach(input => input.value = '');

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
            }, 4000);
        }
    });
}

// ============================================
// 9. PROJECT BUTTONS
// ============================================
document.querySelectorAll('.btn-project').forEach(btn => {
    btn.addEventListener('click', function() {
        // Demo: Project link
        const projectCard = this.closest('.project-card');
        const title = projectCard ? projectCard.querySelector('h1')?.textContent || 'Project' : 'Project';
        alert(`🔗 ${title.trim()} - Project link coming soon!`);
    });
});

// ============================================
// 10. SOCIAL ICONS
// ============================================
document.querySelectorAll('.social-icons a, .social-sidebar a, .box-icons p').forEach(icon => {
    icon.addEventListener('click', function() {
        const iconClass = this.querySelector('i')?.className || '';
        if (iconClass.includes('youtube')) {
            window.open('https://youtube.com', '_blank');
        } else if (iconClass.includes('github')) {
            window.open('https://github.com', '_blank');
        } else if (iconClass.includes('linkedin')) {
            window.open('https://linkedin.com', '_blank');
        } else if (iconClass.includes('twitter')) {
            window.open('https://twitter.com', '_blank');
        } else if (iconClass.includes('facebook')) {
            window.open('https://facebook.com', '_blank');
        }
    });
});

// ============================================
// 11. PARALLAX EFFECT ON SKILLS
// ============================================
const skillsImage = document.querySelector('.skills-image');

if (skillsImage) {
    window.addEventListener('scroll', () => {
        const rect = skillsImage.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            const scrollProgress = 1 - (rect.top / windowHeight);
            const translateY = scrollProgress * 40;
            skillsImage.style.transform = `translateY(${translateY}px)`;
        }
    });
}

// ============================================
// 12. PERFORMANCE: THROTTLE SCROLL EVENTS
// ============================================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Header scroll effect
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================
// 13. LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============================================
// 14. CONSOLE WELCOME
// ============================================
console.log('🚀 MiladiCode Portfolio loaded successfully!');
console.log('💻 Built with ❤️ using HTML, CSS & JavaScript');
console.log('📧 Contact: contact@example.com');