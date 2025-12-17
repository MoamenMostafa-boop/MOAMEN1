function initMatrixRain() {
    const canvas = document.getElementById('matrixCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    const chars = '01アイウエオ';
    const font = 14;
    const cols = Math.floor(canvas.width / font);
    const drops = Array(cols).fill(1);

    setInterval(() => {
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle = '#0ea5e9';
        ctx.font = font + 'px monospace';

        drops.forEach((y, i) => {
            const t = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(t, i * font, y * font);
            drops[i] = y * font > canvas.height && Math.random() > 0.97 ? 0 : y + 1;
        });
    }, 33);
}
