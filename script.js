document.addEventListener('DOMContentLoaded', () => {
    const bentoItems = document.querySelectorAll('.bento-item');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Fade-in animation on load using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    bentoItems.forEach((item, index) => {
        // Initial state for animation
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        
        observer.observe(item);
    });

    // Smooth scroll for nav links (though it's a grid, we can just highlight)
    const activeIndicator = document.querySelector('.active-indicator');
    
    function updateIndicator(linkElement) {
        if(!activeIndicator || !linkElement) return;
        const liItem = linkElement.parentElement;
        const topPos = liItem.offsetTop;
        const liHeight = liItem.offsetHeight;
        const indicatorHeight = liHeight + 24; // dynamically match the text length + 24px padding
        activeIndicator.style.height = `${indicatorHeight}px`;
        const targetY = topPos + (liHeight / 2) - (indicatorHeight / 2);
        activeIndicator.style.transform = `translateX(-50%) translateY(${targetY}px)`;

        // Highlight active section block
        document.querySelectorAll('.bento-item').forEach(b => b.classList.remove('highlight-active'));
        const targetId = linkElement.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if(targetSection) targetSection.classList.add('highlight-active');
    }

    let isClickScrolling = false;

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            isClickScrolling = true;

            navLinks.forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
            updateIndicator(e.currentTarget);

            const targetId = e.currentTarget.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Re-enable scroll spy after scrolling animation finishes
                setTimeout(() => {
                    isClickScrolling = false;
                }, 800);
            }

            // Click Pulse Animation
            const sectionMap = {
                '#about': ['.profile-box', '.visual-box'],
                '#experience': ['.exp-box', '.cert-box'],
                '#projects': ['.project-box'],
                '#education': ['.education-box'],
                '#skills': ['.skills-box'],
                '#contact': ['.contact-box']
            };
            const selectors = sectionMap[targetId];
            if (selectors) {
                selectors.forEach(sel => {
                    document.querySelectorAll(sel).forEach(el => {
                        el.classList.remove('click-pulse');
                        void el.offsetWidth; // trigger reflow
                        el.classList.add('click-pulse');
                    });
                });
            }
        });
    });

    // Bulletproof Scroll spy for sections based on middle of the screen
    const navLinksArray = Array.from(document.querySelectorAll('.nav-links a:not(.active-indicator)'));
    const sections = navLinksArray.map(link => {
        const href = link.getAttribute('href');
        return href && href.startsWith('#') ? document.querySelector(href) : null;
    }).filter(Boolean);
    
    window.addEventListener('scroll', () => {
        if (isClickScrolling) return;

        let closestSection = null;
        let minDistance = Infinity;
        const middleOfScreen = window.innerHeight / 2;

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // Calculate the distance from the middle of the section to the middle of the screen
            const sectionMiddle = rect.top + (rect.height / 2);
            const distance = Math.abs(middleOfScreen - sectionMiddle);

            if (distance < minDistance) {
                minDistance = distance;
                closestSection = section;
            }
        });

        if (closestSection) {
            const id = closestSection.getAttribute('id');
            const matchingLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            const currentActive = document.querySelector('.nav-links a.active');
            
            if (matchingLink && matchingLink !== currentActive) {
                if (currentActive) currentActive.classList.remove('active');
                matchingLink.classList.add('active');
                updateIndicator(matchingLink);
            }
        }
    });

    // Initial position
    setTimeout(() => {
        const activeLink = document.querySelector('.nav-links a.active');
        if(activeLink) updateIndicator(activeLink);
    }, 100);

    // Add subtle mouse move parallax effect to project images
    const projectBoxes = document.querySelectorAll('.project-box');
    projectBoxes.forEach(box => {
        box.addEventListener('mousemove', (e) => {
            const img = box.querySelector('.project-img');
            if(img) {
                const rect = box.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const xPercent = x / rect.width;
                const yPercent = y / rect.height;
                
                const moveX = (xPercent - 0.5) * 20; // max 10px move
                const moveY = (yPercent - 0.5) * 20;
                
                img.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
            }
        });

        box.addEventListener('mouseleave', () => {
            const img = box.querySelector('.project-img');
            if(img) {
                img.style.transform = `scale(1) translate(0px, 0px)`;
                img.style.transition = `transform 0.5s ease-out`;
                setTimeout(() => {
                    img.style.transition = `var(--transition-smooth)`;
                }, 500);
            }
        });
    });
});
