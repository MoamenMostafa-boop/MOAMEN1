function wrapCharacters(el) {
    const text = el.textContent;
    el.textContent = '';
    el.classList.add('text-reveal');

    text.split('').forEach((c, i) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = c === ' ' ? '\u00A0' : c;
        span.style.animationDelay = `${i * 0.03}s`;
        el.appendChild(span);
    });
}

function initTextReveal() {
    document.querySelectorAll('.section-title').forEach(wrapCharacters);
}
