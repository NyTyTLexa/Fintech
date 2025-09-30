// Common JavaScript for Финансовый менеджер

// FAQ Toggle Function
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// Toggle Password Visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.type = input.type === 'password' ? 'text' : 'password';
    }
}

// Show Error Message
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
        setTimeout(() => errorDiv.classList.remove('show'), 5000);
    }
}

// Show Success Message
function showSuccess(message) {
    const successDiv = document.getElementById('success-message');
    if (successDiv) {
        successDiv.textContent = message;
        successDiv.classList.add('show');
        setTimeout(() => successDiv.classList.remove('show'), 5000);
    }
}

// Hide Messages
function hideMessages() {
    const errorDiv = document.getElementById('error-message');
    const successDiv = document.getElementById('success-message');
    
    if (errorDiv) errorDiv.classList.remove('show');
    if (successDiv) successDiv.classList.remove('show');
}

// Switch Authentication Tabs
function switchTab(tab) {
    const loginTab = document.getElementById('login-form');
    const registerTab = document.getElementById('register-form');
    const tabBtns = document.querySelectorAll('.tab-btn');

    if (!loginTab || !registerTab) return;

    tabBtns.forEach(btn => btn.classList.remove('active'));

    if (tab === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        tabBtns[0].classList.add('active');
    } else {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        tabBtns[1].classList.add('active');
    }

    hideMessages();
}

// Handle Login Form Submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Here should be real API request
    // fetch('/api/auth/login', { ... })
    
    showSuccess('Вход выполнен успешно! Перенаправление...');
    
    setTimeout(() => {
        // Redirect to Blazor app
        window.location.href = '/dashboard';
    }, 1500);
}

// Handle Registration Form Submission
function handleRegister(event) {
    event.preventDefault();
    
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-password-confirm').value;

    if (password !== confirmPassword) {
        showError('Пароли не совпадают!');
        return;
    }

    if (password.length < 8) {
        showError('Пароль должен быть не менее 8 символов!');
        return;
    }

    // Here should be real API request
    // fetch('/api/auth/register', { ... })
    
    showSuccess('Регистрация успешна! Перенаправление...');
    
    setTimeout(() => {
        // Redirect to Blazor app
        window.location.href = '/dashboard';
    }, 1500);
}

// Social Login Handler
function socialLogin(provider) {
    showSuccess(`Перенаправление на ${provider}...`);
    
    // Here should be OAuth redirect
    setTimeout(() => {
        if (provider === 'google') {
            // window.location.href = '/api/auth/google';
        } else if (provider === 'telegram') {
            // window.location.href = '/api/auth/telegram';
        }
    }, 1000);
}

// Toggle Billing Period (Monthly/Yearly)
function toggleBilling(element) {
    element.classList.toggle('active');
    
    const monthlyElements = document.querySelectorAll('.monthly');
    const yearlyElements = document.querySelectorAll('.yearly');
    
    monthlyElements.forEach(el => {
        el.style.display = element.classList.contains('active') ? 'none' : 'inline';
    });
    
    yearlyElements.forEach(el => {
        el.style.display = element.classList.contains('active') ? 'inline' : 'none';
    });
}

// Handle Contact Form Submission
function handleContactForm(event) {
    event.preventDefault();
    
    const name = event.target.querySelector('input[name="name"]').value;
    const email = event.target.querySelector('input[name="email"]').value;
    const message = event.target.querySelector('textarea[name="message"]').value;
    
    // Here should be real API request
    // fetch('/api/contact', { method: 'POST', body: JSON.stringify({ name, email, message }) })
    
    showSuccess('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
    event.target.reset();
}

// Smooth Scroll for Navigation Links
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(10, 10, 10, 0.95)';
            nav.style.padding = '20px 50px';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.8)';
            nav.style.padding = '25px 50px';
        }
    }
});

// Mobile Menu Toggle (if needed)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('mobile-active');
    }
}

// Form Validation Helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        toggleFaq,
        togglePassword,
        showError,
        showSuccess,
        hideMessages,
        switchTab,
        handleLogin,
        handleRegister,
        socialLogin,
        toggleBilling,
        handleContactForm,
        toggleMobileMenu,
        validateEmail,
        validatePassword
    };
}