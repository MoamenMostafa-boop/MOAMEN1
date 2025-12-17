function typeWriter() {
    const el = document.querySelector('.typing-text');
    if (!el) return;

    const text = el.dataset.text;
    let i = 0;
    let del = false;

    function loop() {
        el.textContent = text.slice(0, i);
        if (!del && i < text.length) i++;
        else if (del && i > 0) i--;
        else del = !del;

        setTimeout(loop, del ? 100 : 150);
    }
    loop();
}
