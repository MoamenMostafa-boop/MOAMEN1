let progress = 0;
let interval;

function updateProgress() {
    const bar = document.getElementById('cyberProgress');
    const percent = document.getElementById('progressPercent');
    if (!bar || !percent) return;

    bar.style.width = progress + '%';
    percent.textContent = progress + '%';
    progress++;
}
window.addEventListener('load', () => {
    interval = setInterval(updateProgress, 15);
    setTimeout(() => {
        document.getElementById('loadingScreen')?.classList.add('hidden');
        clearInterval(interval);
    }, 1500);
});
