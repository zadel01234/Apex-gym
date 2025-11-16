
        // Mobile Menu
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuOverlay = document.getElementById('menuOverlay');

        mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    menuOverlay.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        menuOverlay.addEventListener('click', () => {
        closeMobileMenu();
        });

    function closeMobileMenu() {
        mobileMenuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
        }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
            } else {
        navbar.classList.remove('scrolled');
            }
        });

    // Intersection Observer
    const observerOptions = {
        threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate stats
                if (entry.target.id === 'stats') {
                    animateStats();
                }
            }
        });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.stat-card, .section-header, .program-card, .cta-content').forEach(el => {
        observer.observe(el);
        });

    // Animate statistics
    let statsAnimated = false;
    function animateStats() {
            if (statsAnimated) return;
    statsAnimated = true;

    const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

                const updateCount = () => {
        current += increment;
    if (current < target) {
                        if (target >= 1000) {
        stat.textContent = Math.floor(current).toLocaleString() + '+';
                        } else {
        stat.textContent = Math.floor(current) + '+';
                        }
    requestAnimationFrame(updateCount);
                    } else {
                        if (target >= 1000) {
        stat.textContent = target.toLocaleString() + '+';
                        } else {
        stat.textContent = target + '+';
                        }
                    }
                };

    updateCount();
            });
        }

    // Smooth scroll functions
    function scrollToJoin() {
        document.getElementById('join').scrollIntoView({ behavior: 'smooth' });
        }

    function scrollToPrograms() {
        document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
        }

    // Handle enrollment
    function handleEnroll(program) {
        alert(`🔥 Awesome choice! You're about to start the ${program} program. Our team will contact you within 24 hours to schedule your first session!`);
        }

    // Handle form submission
    function handleSubmit(event) {
        event.preventDefault();
    alert('🎉 Welcome to APEX Fitness! Check your email for your FREE WEEK pass and getting started guide!');
    event.target.reset();
        }

        // Add energetic hover effects to buttons
        document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });

    btn.addEventListener('mouseleave', function() {
        this.style.transform = '';
            });
        });

        // Add parallax effect to hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.transform = `translateY(calc(-50% + ${scrolled * 0.5}px))`;
            }
        });

        // Add staggered animation delays to program cards
        document.querySelectorAll('.program-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        });
