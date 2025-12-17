function initScrollToTop() {
    const scrollArrow = document.getElementById('scrollToTopArrow');
    if (!scrollArrow) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollArrow.classList.add('show');
        } else {
            scrollArrow.classList.remove('show');
        }
    });
    scrollArrow.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
