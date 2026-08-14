document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate hamburger icon (optional enhancement)
        const bars = mobileMenu.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.toggle('change'));
    });

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu if open
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth"
                });
            }
        });
    });

    // 4. Pre-fill booking form based on 'Book This' link clicked
    const serviceLinks = document.querySelectorAll('.service-link');
    const serviceSelect = document.getElementById('service');

    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const selectedService = link.getAttribute('data-service');
            if (selectedService && serviceSelect) {
                serviceSelect.value = selectedService;
            }
        });
    });

    // 5. Form Submission Handling (Mock for frontend)
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Basic validation check (html5 handles 'required', this is just fallback visual)
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;

        if (name && phone && service && date) {
            const btn = bookingForm.querySelector('.btn-submit');
            const originalText = btn.textContent;
            
            // UI Feedback
            btn.textContent = 'Booking Confirmed! ✓';
            btn.style.backgroundColor = '#10b981'; // Green color
            
            // Reset form
            setTimeout(() => {
                bookingForm.reset();
                btn.textContent = originalText;
                btn.style.backgroundColor = ''; // Restore original via CSS class
                alert(`Thank you, ${name}! Your ${service} cleaning is requested for ${date}. Our team will contact you shortly at ${phone} to confirm the appointment.`);
            }, 2000);
        }
    });

    // 6. Hero Slider
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;

    function nextSlide() {
        if(slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    
    // Change slide every 5 seconds
    if (slides.length > 0) {
        setInterval(nextSlide, 5000);
    }

    // 7. Scroll Animations for Cards & Features
    const animatedElements = document.querySelectorAll('.service-card, .feature-box');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on a small timeout to make them pop in one by one
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100); 
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
});
