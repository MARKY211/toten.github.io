document.addEventListener('DOMContentLoaded', function() {
    const heartContainer = document.querySelector('.heart-container');
    const heartColors = ['#ffc2d1', '#ffb3c1', '#ff94a2', '#ff69b4']; 
    const mainPhoto = document.getElementById('mainPhoto');
    const photoModal = document.getElementById('photoModal');
    const closeModal = document.querySelector('.close-button');

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        const symbols = ['💖', '❤️', '✨', '💕']; // Added another heart emoji
        heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + 'vw';
        const size = Math.random() * 25 + 15; 
        heart.style.fontSize = size + 'px';
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];

        const drift = (Math.random() - 0.5) * 50; 
        heart.style.setProperty('--travel-x', `${drift}vw`);

        heart.style.animationDelay = Math.random() * 8 + 's';
        const duration = Math.random() * 5 + 8; 
        heart.style.animationDuration = duration + 's';

        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, duration * 1000); 
    }

    setInterval(createHeart, 400); 
    for(let i = 0; i < 15; i++) {
        createHeart();
    }

    // --- Modal Logic ---

    // When the user clicks the main photo, open the modal 
    mainPhoto.onclick = function() {
        photoModal.style.display = "flex"; // Use flex to center the content
    }

    // When the user clicks on <span> (x), close the modal
    closeModal.onclick = function() {
        photoModal.style.display = "none";
    }

    // When the user clicks anywhere outside of the modal content, close it
    window.onclick = function(event) {
        if (event.target == photoModal) {
            photoModal.style.display = "none";
        }
    }
});