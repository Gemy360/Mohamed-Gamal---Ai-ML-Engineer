// Initialize the website
document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // Role rotation with smooth animation
    const roles = [
        "AI Engineer",
        "ML Engineer",
        "Data Analyst",
    ];

    let roleIndex = 0;
    const roleElements = document.querySelectorAll('.role-text');

    function rotateRoles() {
        // Remove active class from current role
        const currentActive = document.querySelector('.role-text.active');
        if (currentActive) {
            currentActive.classList.remove('active');
            currentActive.classList.add('exiting');

            // After exit animation, reset and show next role
            setTimeout(() => {
                currentActive.classList.remove('exiting');

                // Move to next role
                roleIndex = (roleIndex + 1) % roles.length;

                // Update all role texts (if you want them all to be the same)
                roleElements.forEach((element, index) => {
                    element.textContent = roles[roleIndex];
                });

                // Show the first role element
                roleElements[0].classList.add('active');

            }, 800); // Match this with CSS transition duration
        }
    }

    // Initialize roles
    if (roleElements.length > 0) {
        roleElements.forEach((element, index) => {
            element.textContent = roles[index % roles.length];
        });

        // Start rotation
        setInterval(rotateRoles, 1800); // Change every 3 seconds
    }

    // Animate skill bars when they come into view
    const skillBars = document.querySelectorAll('.progress');

    function animateSkillBars() {
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }
        });
    }

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initial check

    // Animate stats counter
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateStats() {
        statNumbers.forEach(stat => {
            const rect = stat.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100 && !stat.classList.contains('animated')) {
                const target = parseInt(stat.getAttribute('data-count'));
                let count = 0;
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                const timer = setInterval(() => {
                    count += increment;
                    if (count >= target) {
                        count = target;
                        clearInterval(timer);
                        stat.classList.add('animated');
                    }
                    stat.textContent = Math.floor(count);
                }, 16);
            }
        });
    }

    window.addEventListener('scroll', animateStats);
    animateStats(); // Initial check

    // Initialize charts
    function initializeCharts() {
        // Technology Usage Chart
        const techCtx = document.getElementById('techChart');
        if (techCtx) {
            new Chart(techCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Other'],
                    datasets: [{
                        data: [35, 25, 20, 15, 5],
                        backgroundColor: [
                            '#ff6b35',
                            '#3498db',
                            '#2ecc71',
                            '#f39c12',
                            '#95a5a6'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        },
                        title: {
                            display: true,
                            text: 'Technology Usage Distribution'
                        }
                    }
                }
            });
        }

        // Project Types Chart
        const projectCtx = document.getElementById('projectChart');
        if (projectCtx) {
            new Chart(projectCtx, {
                type: 'bar',
                data: {
                    labels: ['ML Models', 'NLP', ['Computer', 'Vision'], ['Reinforcement', 'Learning'], ['Data', 'Analysis'], ['Data', 'Science'], 'Robotics'],
                    datasets: [{
                        label: 'Projects Completed',
                        data: [10, 3, 3, 2, 5, 2, 2],
                        backgroundColor: '#ff6b35',
                        borderColor: '#e55a2b',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 2
                            }
                        },
                        x: {
                            ticks: {
                                autoSkip: false,
                                font: {
                                    size: 9
                                },
                                maxRotation: 0,
                                minRotation: 0
                            }
                        }
                    },
                    plugins: {
                        title: {
                            display: true,
                            text: 'Projects by Category'
                        }
                    }
                }
            });
        }
    }

    // Initialize charts when the page loads
    initializeCharts();

    // Form submission handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Store button to show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Get form data
            const formData = new FormData(contactForm);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Send data via FormSubmit.co AJAX
            fetch('https://formsubmit.co/ajax/gemy30403311701055@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            })
                .then(response => response.json())
                .then(result => {
                    if (result.success === "true" || result.success === true) {
                        alert(`Thank you! Your message has been sent successfully. I'll get back to you soon.`);
                        contactForm.reset();
                    } else {
                        alert('Something went wrong. Please try again or email me directly.');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('There was an error sending your message. Please try again or contact me via WhatsApp.');
                })
                .finally(() => {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;
                });
        });
    }

    // Navbar background change on scroll
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 1)';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 1)';
        } else {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 1)';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 1)';
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link highlighting
    function setActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Separator scroll effect
function handleSeparatorAnimation() {
    const separator = document.querySelector('.section-separator');
    const separatorRect = separator.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (separatorRect.top < windowHeight * 0.8) {
        separator.style.opacity = '1';
        separator.style.transform = 'translateY(0)';
    }
}

// Initialize separator animation
window.addEventListener('scroll', handleSeparatorAnimation);
window.addEventListener('load', handleSeparatorAnimation);

// Set initial styles for separator
document.addEventListener('DOMContentLoaded', function () {
    const separator = document.querySelector('.section-separator');
    if (separator) {
        separator.style.opacity = '0';
        separator.style.transform = 'translateY(20px)';
        separator.style.transition = 'all 0.6s ease-out';
    }
});

// Set active page in navigation
document.addEventListener('DOMContentLoaded', function () {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});