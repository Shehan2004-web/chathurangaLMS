window.onload = () => {
    // Init Isotope
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        const iso = new Isotope(galleryGrid, {
            itemSelector: '.gallery-item',
            layoutMode: 'masonry'
        });

        // Bind filter button click
        const filterButtonGroup = document.querySelector('.filter-button-group');
        if (filterButtonGroup) {
            filterButtonGroup.addEventListener('click', (event) => {
                if (event.target.matches('button')) {
                    const filterValue = event.target.getAttribute('data-filter');
                    iso.arrange({ filter: filterValue });

                    // Update active button
                    const buttons = filterButtonGroup.querySelectorAll('button');
                    buttons.forEach(button => button.classList.remove('active'));
                    event.target.classList.add('active');
                }
            });
        }
    }

    // Animated Stats Counter
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const counters = document.querySelectorAll('.stat-counter');
        const speed = 200; // The lower the slower

        const animateCounters = () => {
            counters.forEach(counter => {
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;

                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                    }
                };

                updateCount();
            });
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(statsSection);
    }

    // Scroll Animations
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1 
    });

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        scrollObserver.observe(element);
    });
};
