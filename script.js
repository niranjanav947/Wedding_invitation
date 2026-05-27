document.addEventListener("DOMContentLoaded", () => {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const mobileNav = document.getElementById("mobile-nav");

    // Toggle mobile menu
    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener("click", () => {
            mobileNav.classList.toggle("open");
            hamburgerBtn.classList.toggle("open");
        });

        // Close mobile menu when a link is clicked
        const links = mobileNav.querySelectorAll("a");
        links.forEach(link => {
            link.addEventListener("click", () => {
                mobileNav.classList.remove("open");
                hamburgerBtn.classList.remove("open");
            });
        });

        // Close when clicking outside
        document.addEventListener("click", (e) => {
            if (!mobileNav.contains(e.target) && !hamburgerBtn.contains(e.target) && mobileNav.classList.contains("open")) {
                mobileNav.classList.remove("open");
                hamburgerBtn.classList.remove("open");
            }
        });
    }

    // Interactive Countdown
    // Target date: June 25, 2026
    const weddingDate = new Date(2026, 5, 25); // Month is 0-indexed, so 5 = June

    // Update the count down every 1 second
    const x = setInterval(function () {
        // Compare calendar dates (ignore time of day)
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const distance = weddingDate - today;
        const days = Math.round(distance / (1000 * 60 * 60 * 24));

        // Update all elements with the 'countdown' class (for both desktop and mobile views)
        const countdownElements = document.querySelectorAll(".countdown");

        countdownElements.forEach(el => {
            if (distance >= 0) {
                el.innerHTML = days + " DAYS TO GO!";
            } else {
                el.innerHTML = "TODAY IS THE DAY!";
            }
        });

        if (distance < 0) {
            clearInterval(x);
        }
    }, 1000);

    // Scroll Reveal Animation
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));


});
