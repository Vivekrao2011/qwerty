document.addEventListener('DOMContentLoaded', () => {
    // Generate floating hearts
    const heartsContainer = document.getElementById('hearts-container');
    const colors = ['rgba(255, 255, 255, 0.4)', 'rgba(255, 77, 133, 0.3)', 'rgba(255, 154, 158, 0.5)'];

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Randomize size, position, and animation duration
        const size = Math.random() * 15 + 10; // 10px to 25px
        const left = Math.random() * 100;
        const duration = Math.random() * 5 + 5; // 5s to 10s
        const color = colors[Math.floor(Math.random() * colors.length)];

        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        heart.style.left = `${left}vw`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.background = color;

        heartsContainer.appendChild(heart);

        // Remove heart after animation to keep DOM clean
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Create a new heart every 300ms
    setInterval(createHeart, 300);

    // Initial batch of hearts
    for(let i = 0; i < 20; i++) {
        setTimeout(createHeart, Math.random() * 2000);
    }

    // View Transitions
    const thankYouBtn = document.getElementById('thank-you-btn');
    const surpriseBtn = document.getElementById('surprise-btn');
    
    const landingView = document.getElementById('landing-view');
    const surpriseView = document.getElementById('surprise-view');
    const bookContainer = document.getElementById('book-container');
    const book = document.querySelector('.book');

    thankYouBtn.addEventListener('click', () => {
        landingView.classList.remove('active');
        
        // Small delay to allow fade out
        setTimeout(() => {
            surpriseView.classList.add('active');
        }, 1000);
    });

    surpriseBtn.addEventListener('click', () => {
        surpriseBtn.classList.add('hidden');
        bookContainer.classList.remove('hidden');
        
        // Trigger book open animation after a tiny delay
        setTimeout(() => {
            book.classList.add('open');
        }, 100);
    });
});
