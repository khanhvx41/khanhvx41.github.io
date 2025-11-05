// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Project Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.5s ease-in';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.skill-category, .project-card, .about-content, .contact-content');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelector('input[placeholder="Subject"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Thank you for your message! I\'ll get back to you soon.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize skill items animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
});

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }
    
    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
`;
document.head.appendChild(style);

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    }
    
    updateCounter();
}

// Initialize counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3');
            stats.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const aboutStats = document.querySelector('.about-stats');
    if (aboutStats) {
        statsObserver.observe(aboutStats);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add CSS for loading animation
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyle);

// Simple i18n (VI default, toggle to EN)
const translations = {
    vi: {
        'nav.home': 'Trang chủ',
        'nav.skills': 'Kỹ năng',
        'nav.projects': 'Dự án',
        'nav.education': 'Học vấn',
        'nav.contact': 'Liên hệ',
        'hero.title': 'Data-driven insights that transform business performance',
        'hero.subtitle': 'I help businesses make data-driven decisions to boost their performance.',
        'hero.position': 'Vị trí',
        'hero.focus': 'Trọng tâm',
        'role.ba': 'Chuyên viên Phân tích Kinh doanh',
        'role.da': 'Chuyên viên Phân tích Dữ liệu',
        'focus.llm': 'Tích hợp mô hình LLM',
        'focus.dashboard': 'Phát triển Dashboard',
        'focus.automation': 'Tự động hoá quy trình',
        'focus.insight': 'Tạo Insight',
        'skills.title': 'Kỹ năng & Chuyên môn',
        'education.title': 'Học vấn & Chứng chỉ',
        'hero.viewWork': 'Xem dự án',
        'hero.getInTouch': 'Liên hệ',
        'projects.title': 'Dự án tiêu biểu',
        'projects.filter.all': 'Tất cả',
        'projects.filter.ba': 'Business Analysis',
        'projects.filter.da': 'Data Analysis',
        'projects.viewLive': 'Web Dashboard',
        'projects.viewDetails': 'Xem chi tiết',
        'contact.title': 'Liên hệ',
        'contact.subtitle': 'Cùng hợp tác',
        'contact.desc': 'Tôi luôn quan tâm tới các cơ hội và dự án thú vị. Nếu bạn cần Business Analysis, Data insights hoặc cả hai, hãy liên hệ với tôi.',
        'contact.name': 'Họ tên',
        'contact.email': 'Email',
        'contact.subject': 'Chủ đề',
        'contact.message': 'Nội dung',
        'contact.send': 'Gửi',
        'projects.viewLiveMedia': 'Media Dashboard',
        'projects.viewLiveSocial': 'Social Listening Dashboard',
    },
    en: {
        'nav.home': 'Home',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.education': 'Education',
        'nav.contact': 'Contact',
        'hero.title': 'Data-driven insights that transform business performance',
        'hero.subtitle': 'I help businesses make data-driven decisions to boost their performance.',
        'hero.position': 'Position',
        'hero.focus': 'Focus Areas',
        'role.ba': 'Business Analyst',
        'role.da': 'Data Analyst',
        'focus.llm': 'LLM Model Integration',
        'focus.dashboard': 'Dashboard Development',
        'focus.automation': 'Automate Workflows',
        'focus.insight': 'Insight Generation',
        'skills.title': 'Skills & Expertise',
        'education.title': 'Education & Certification',
        'hero.viewWork': 'View My Work',
        'hero.getInTouch': 'Get In Touch',
        'projects.title': 'Featured Projects',
        'projects.filter.all': 'All',
        'projects.filter.ba': 'Business Analysis',
        'projects.filter.da': 'Data Analysis',
        'projects.viewLive': 'Web Dashboard',
        'projects.viewDetails': 'View Details',
        'contact.title': 'Get In Touch',
        'contact.subtitle': "Let's Work Together",
        'contact.desc': "I'm always interested in new opportunities and exciting projects. Whether you need business analysis, data insights, or both, I'd love to hear from you.",
        'contact.name': 'Your Name',
        'contact.email': 'Your Email',
        'contact.subject': 'Subject',
        'contact.message': 'Your Message',
        'contact.send': 'Send Message',
        'projects.viewLiveMedia': 'Media Dashboard',
        'projects.viewLiveSocial': 'Social Listening Dashboard',
    }
};

function applyTranslations(lang) {
    const dict = translations[lang] || translations.vi;
    document.querySelectorAll('[data-i18n]')
        .forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
    // Handle placeholders
    document.querySelectorAll('[data-i18n-placeholder]')
        .forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.setAttribute('placeholder', dict[key]);
        });
    const switcher = document.getElementById('langSwitcher');
    if (switcher) {
        switcher.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }
}

function initLanguage() {
    const saved = localStorage.getItem('lang') || 'vi';
    applyTranslations(saved);
}

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    const switcher = document.getElementById('langSwitcher');
    if (switcher) {
        switcher.addEventListener('click', (e) => {
            const target = e.target.closest('.lang-btn');
            if (!target) return;
            const next = target.dataset.lang;
            localStorage.setItem('lang', next);
            applyTranslations(next);
        });
    }
});

// Dashboard Animation Effects
function animateDashboardMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    
    metricValues.forEach(metric => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    const isNumber = /[\d.%+$]/.test(text);
                    
                    if (isNumber) {
                        // Animate number counting
                        const finalValue = text;
                        const numericValue = parseFloat(text.replace(/[^\d.]/g, ''));
                        
                        if (!isNaN(numericValue)) {
                            let currentValue = 0;
                            const increment = numericValue / 50;
                            const timer = setInterval(() => {
                                currentValue += increment;
                                if (currentValue >= numericValue) {
                                    entry.target.textContent = finalValue;
                                    clearInterval(timer);
                                } else {
                                    if (text.includes('%')) {
                                        entry.target.textContent = Math.floor(currentValue) + '%';
                                    } else if (text.includes('$')) {
                                        entry.target.textContent = '$' + Math.floor(currentValue) + (text.includes('B') ? 'B' : '');
                                    } else if (text.includes('K')) {
                                        entry.target.textContent = Math.floor(currentValue) + 'K';
                                    } else if (text.includes('M')) {
                                        entry.target.textContent = Math.floor(currentValue) + 'M';
                                    } else if (text.includes('s')) {
                                        entry.target.textContent = currentValue.toFixed(1) + 's';
                                    } else {
                                        entry.target.textContent = Math.floor(currentValue);
                                    }
                                }
                            }, 30);
                        }
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(metric);
    });
}

// Initialize dashboard animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateDashboardMetrics, 1000);
});

// Add hover effects to dashboard cards
document.addEventListener('DOMContentLoaded', () => {
    const dashboardContainers = document.querySelectorAll('.dashboard-container');
    
    dashboardContainers.forEach(container => {
        container.addEventListener('mouseenter', () => {
            container.style.transform = 'translateY(-2px)';
            container.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        });
        
        container.addEventListener('mouseleave', () => {
            container.style.transform = 'translateY(0)';
            container.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
        });
    });
});
