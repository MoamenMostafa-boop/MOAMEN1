window.addEventListener('scroll', () => {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;

    const scrolled =
        (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    bar.style.width = scrolled + '%';
});
