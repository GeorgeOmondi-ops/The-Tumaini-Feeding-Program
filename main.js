// ===========================
// NAVBAR MENU TOGGLE
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuBtn.querySelector("i");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        } else {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    });
}

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});

// ===========================
// NAVBAR SCROLL EFFECT
// ===========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    // Update active nav link
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.clientHeight;

        if (window.scrollY >= sectionTop && window.scrollY <= sectionBottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`a[href="#${section.id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// ===========================
// ANIMATED COUNTER
// ===========================

const counters = document.querySelectorAll(".counter");

const startCounter = () => {
  counters.forEach(counter => {
        const target = +counter.dataset.target;
        const updateCounter = () => {
            const current = +counter.innerText;
            const increment = Math.ceil(target / 100);

            if (current < target) {
                counter.innerText = current + increment;
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target + "+";
            }
        };

        updateCounter();
    });
};

const statsSection = document.querySelector(".stats");
let started = false;

window.addEventListener("scroll", () => {
    if (statsSection) {
        const top = statsSection.getBoundingClientRect().top;

        if (top < window.innerHeight - 100 && !started) {
            started = true;
            startCounter();
        }
    }
});

// ===========================
// FORM VALIDATION & SUBMISSION
// ===========================

const contactForm = document.getElementById("contactForm");
const formStatus = document.querySelector(".form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Clear previous errors
        document.querySelectorAll(".form-error").forEach(error => {
            error.classList.remove("show");
            error.innerText = "";
        });

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Show loading state
        const submitBtn = contactForm.querySelector(".btn-submit");
        const btnText = submitBtn.querySelector(".btn-text");
        const btnLoader = submitBtn.querySelector(".btn-loader");

        submitBtn.disabled = true;
        btnText.style.display = "none";
        btnLoader.style.display = "inline-flex";

        // Prepare form data
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            service: formData.get("service"),
            message: formData.get("message")
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                // Success
                formStatus.classList.remove("error");
                formStatus.classList.add("success");
                formStatus.innerText = "✓ Message sent successfully! We'll be in touch soon.";
                contactForm.reset();

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formStatus.classList.remove("success");
                    formStatus.innerText = "";
                }, 5000);
            } else {
                // Error from server
                formStatus.classList.remove("success");
                formStatus.classList.add("error");
                formStatus.innerText = "✗ " + (result.message || "Failed to send message. Please try again.");
            }
        } catch (error) {
            console.error("Error:", error);
            formStatus.classList.remove("success");
            formStatus.classList.add("error");
            formStatus.innerText = "✗ Network error. Please check your connection and try again.";
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            btnText.style.display = "inline";
            btnLoader.style.display = "none";
        }
    });
}

// ===========================
// FORM VALIDATION FUNCTIONS
// ===========================

function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    let isValid = true;

    // Validate name
    if (name.length < 2) {
        showError("nameError", "Name must be at least 2 characters");
        isValid = false;
    }

    // Validate email
    if (!isValidEmail(email)) {
        showError("emailError", "Please enter a valid email address");
        isValid = false;
    }

    // Validate service
    if (!service) {
        showError("serviceError", "Please select an option");
        isValid = false;
    }

    // Validate message
    if (message.length < 10) {
        showError("messageError", "Message must be at least 10 characters");
        isValid = false;
    }

    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.innerText = message;
        errorElement.classList.add("show");
    }
}

// ===========================
// SCROLL TO TOP BUTTON
// ===========================

const scrollTopBtn = document.querySelector(".scroll-top");

if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = "flex";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===========================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===========================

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

// ===========================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with reveal class
document.querySelectorAll('.reveal, .card, .mission-card, .stat, .testimonial-card, .gallery-item').forEach(element => {
    observer.observe(element);
});

// ===========================
// PAGE LOAD ANIMATION
// ===========================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Set initial animation delays
document.querySelectorAll('.animate-slide-down').forEach((el, index) => {
    if (!el.style.animationDelay) {
        el.style.animationDelay = `${index * 0.1}s`;
    }
});