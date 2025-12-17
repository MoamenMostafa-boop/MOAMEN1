// تحميل الأقسام (HTML Sections)
async function loadSection(containerId, sectionFile) {
    try {
        const res = await fetch(`sections/${sectionFile}`);
        const html = await res.text();
        const container = document.getElementById(containerId);
        if (container) container.innerHTML = html;
    } catch (e) {
        console.error(`Error loading ${sectionFile}`, e);
    }
}

async function loadAllSections() {
    await Promise.all([
        loadSection('hero-container', 'hero.html'),
        loadSection('whatis-container', 'whatis.html'),
        loadSection('features-container', 'features.html'),
        loadSection('howitworks-container', 'howitworks.html'),
        loadSection('access-container', 'access.html'),
        loadSection('team-container', 'team.html'),
        loadSection('footer-container', 'footer.html')
    ]);
}
