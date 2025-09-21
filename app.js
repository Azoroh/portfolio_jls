document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const images = document.querySelectorAll('img');
    const totalImages = images.length;
    let loadedImages = 0;

    // --- LOADER LOGIC ---
    function updateProgress() {
        loadedImages++;
        const percent = Math.round((loadedImages / totalImages) * 100);
        if (progressBar) {
            progressBar.style.width = `${percent}%`;
        }
        if (progressText) {
            progressText.textContent = `Loading... ${percent}%`;
        }
        if (loadedImages === totalImages) {
            // Give a slight delay for the 100% to be visible
            setTimeout(() => {
                if (loader) {
                    loader.classList.add('fade-out');
                }
            }, 500);
        }
    }

    if (totalImages > 0) {
        images.forEach(image => {
            if (image.complete) {
                updateProgress();
            } else {
                image.addEventListener('load', updateProgress);
                image.addEventListener('error', updateProgress); // Count errors as loaded to not block the page
            }
        });
    } else {
        if (loader) {
            loader.classList.add('fade-out');
        }
    }

    // --- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    // --- CONTACT FORM VALIDATION ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, you'd handle form submission here (e.g., via AJAX)
            // For this project, we'll just show a confirmation.
            alert('Thank you for your message!');
            contactForm.reset();
        });
    }

    // --- THEME SWITCHER ---
    const themeSwitcher = document.getElementById('theme-switcher');
    const body = document.body;

    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        body.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark') {
            themeSwitcher.textContent = '☀️';
        }
    }

    themeSwitcher.addEventListener('click', () => {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.removeItem('theme');
            themeSwitcher.textContent = '🌙';
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeSwitcher.textContent = '☀️';
        }
    });
});
