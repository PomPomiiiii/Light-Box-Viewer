const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeBtn = document.getElementById('close-btn');

// OPEN LIGHTBOX
galleryItems.forEach(item => {
  item.addEventListener('click', () => {

    // replace thumbnail → full image
    lightboxImage.src = item.src.replace('-thumbnail', '');

    // show lightbox
    lightbox.style.display = 'flex';
  });
});

// CLOSE BUTTON
closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// CLICK OUTSIDE IMAGE CLOSES LIGHTBOX
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});