/*
===========================================
    NETALYZE - JAVASCRIPT FUNCTIONALITY
    ملف الوظائف والتفاعلات
===========================================
*/
document.addEventListener('DOMContentLoaded', async () => {
    await loadAllSections();
    initializeAllScripts();
});

window.addEventListener('load', () => {
    initMatrixRain();
    setTimeout(initHeroParticles, 2000);
});
