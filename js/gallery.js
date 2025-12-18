const gallery = document.querySelector('.gallery-grid');
const prevBtn = document.querySelector('.carousel-arrow.prev');
const nextBtn = document.querySelector('.carousel-arrow.next');

if (gallery && prevBtn && nextBtn) {
    let currentIndex = 0;
    const totalImages = 8;
    const imagesPerView = 4;
    const maxIndex = 1; // 0 = first 4, 1 = last 4

    function updateGallery() {
        const translatePercent = currentIndex * -50; // Move 50% (4 images)
        gallery.style.transform = `translateX(${translatePercent}%)`;
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === maxIndex;
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateGallery();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateGallery();
        }
    });

    updateGallery();
}
