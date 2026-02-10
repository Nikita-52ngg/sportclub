// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const headerNav = document.querySelector('.header__nav');

menuToggle.addEventListener('click', () => {
    headerNav.classList.toggle('header__nav--mobile');
});

// Booking Modal
const bookTourBtn = document.getElementById('bookTourBtn');
const bookingModal = document.getElementById('bookingModal');
const modalClose = document.querySelector('.modal__close');

bookTourBtn.addEventListener('click', () => {
    bookingModal.style.display = 'flex';
});

modalClose.addEventListener('click', () => {
    bookingModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        bookingModal.style.display = 'none';
    }
});

// FAQ Accordion
document.querySelectorAll('.faq__question').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const icon = button.querySelector('i');
        
        // Toggle current answer
        if (answer.style.display === 'block') {
            answer.style.display = 'none';
            icon.style.transform = 'rotate(0deg)';
        } else {
            answer.style.display = 'block';
            icon.style.transform = 'rotate(180deg)';
        }
    });
});

// Schedule Day Switching
document.querySelectorAll('.schedule__day').forEach(day => {
    day.addEventListener('click', () => {
        // Remove active class from all days
        document.querySelectorAll('.schedule__day').forEach(d => {
            d.classList.remove('schedule__day--active');
        });
        
        // Add active class to clicked day
        day.classList.add('schedule__day--active');
        
        // In a real app, here would be AJAX request to load new schedule
    });
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (headerNav.classList.contains('header__nav--mobile')) {
                headerNav.classList.remove('header__nav--mobile');
            }
        }
    });
});

// Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.');
    this.reset();
});

document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Вы успешно записались на бесплатный тур! Мы позвоним вам для подтверждения.');
    this.reset();
    bookingModal.style.display = 'none';
});

// Scroll Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .trust__item').forEach(el => {
    observer.observe(el);
});