function createRipple(e) {
    const btn = e.currentTarget;
    const ripple = document.createElement('span');
    const size = Math.max(btn.offsetWidth, btn.offsetHeight);

    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
}

function initRippleEffect() {
    document.querySelectorAll('.btn, .portal-btn')
        .forEach(btn => btn.addEventListener('click', createRipple));
}
