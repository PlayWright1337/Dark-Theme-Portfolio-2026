document.addEventListener('DOMContentLoaded', () => {

    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function (
        entries,
        observer
    ) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');

            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    const scrollSpyOptions = {
        threshold: 0.3,
        rootMargin: "-10% 0px -40% 0px"
    };

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                navLinks.forEach(link => link.classList.remove('active'));

                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, scrollSpyOptions);

    sections.forEach(section => {
        scrollSpyObserver.observe(section);
    });

    let lastScrollY = window.scrollY;
    const navWrapper = document.querySelector('.nav-wrapper');

    window.addEventListener('scroll', () => {

        if (window.scrollY < 0) return;

        if (window.scrollY > lastScrollY && window.scrollY > 100) {

            navWrapper.classList.add('hidden');
        } else {

            navWrapper.classList.remove('hidden');
        }
        lastScrollY = window.scrollY;
    }, { passive: true });

    const track = document.querySelector('.projects-track');
    const btnPrev = document.querySelector('.nav-prev');
    const btnNext = document.querySelector('.nav-next');

    let isDown = false;
    let startX;
    let scrollLeft;

    track.parentElement.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - track.parentElement.offsetLeft;
        scrollLeft = track.parentElement.scrollLeft;
    });

    track.parentElement.addEventListener('mouseleave', () => {
        isDown = false;
    });

    track.parentElement.addEventListener('mouseup', () => {
        isDown = false;
    });

    track.parentElement.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.parentElement.offsetLeft;
        const walk = (x - startX) * 2;
        track.parentElement.scrollLeft = scrollLeft - walk;
    });

    const scrollAmount = 530;

    btnPrev.addEventListener('click', () => {
        track.parentElement.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    btnNext.addEventListener('click', () => {
        track.parentElement.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    const hoverables = document.querySelectorAll('a, button, .project-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover');
        });
    });
});
