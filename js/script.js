    // Animate progress bars on load
    window.addEventListener('load', () => {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
    const progress = bar.getAttribute('data-progress');
    setTimeout(() => {
    bar.style.width = progress + '%';
}, 100);
});
});

    // Video "Ver más" functionality
    const videoMoreBtn = document.getElementById('videoMoreBtn');
    const videoCards = document.querySelectorAll('.video-card[data-more]');
    let videosExpanded = false;

    videoMoreBtn.addEventListener('click', () => {
    videosExpanded = !videosExpanded;
    videoCards.forEach(card => {
    card.classList.toggle('hidden');
});
    videoMoreBtn.textContent = videosExpanded ? 'Ver menos vídeos' : 'Ver más vídeos';
});

    // Design "Ver más" functionality
    const designMoreBtn = document.getElementById('designMoreBtn');
    const designCards = document.querySelectorAll('.design-card[data-more]');
    let designsExpanded = false;

    designMoreBtn.addEventListener('click', () => {
    designsExpanded = !designsExpanded;
    designCards.forEach(card => {
    card.classList.toggle('hidden');
});
    designMoreBtn.textContent = designsExpanded ? 'Ver menos diseños' : 'Ver más diseños';
});

    // Master details expand/collapse
    const masterExpandBtn = document.getElementById('masterExpandBtn');
    const masterDetails = document.getElementById('masterDetails');
    const masterExpandText = document.getElementById('masterExpandText');
    let masterExpanded = false;

    masterExpandBtn.addEventListener('click', () => {
    masterExpanded = !masterExpanded;
    masterDetails.classList.toggle('expanded');
    masterExpandText.textContent = masterExpanded ? 'Ocultar detalles ▲' : 'Ver detalles del máster ▼';
});

    // Design detail navigation
    function showDesign(id) {
    document.getElementById('mainPage').style.display = 'none';
    document.getElementById('designPage' + id).classList.add('active');
    window.scrollTo(0, 0);
}

    function showMain() {
    document.querySelectorAll('.design-detail-page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('mainPage').style.display = 'block';
    window.scrollTo(0, 0);
}