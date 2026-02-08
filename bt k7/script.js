window.addEventListener('scroll', function() {
    let scrolled = window.pageYOffset;
    let bg = document.getElementById('p-section');
    // Tốc độ trôi ảnh nền bằng 0.5 tốc độ cuộn chuột
    bg.style.backgroundPositionY = (scrolled * 0.5) + 'px';
});