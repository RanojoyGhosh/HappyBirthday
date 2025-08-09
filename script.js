document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const cardContainer = document.querySelector('.card-container');
    const card = document.querySelector('.card');
    const surpriseBtn = document.getElementById('surprise-btn');
    const videoBtn = document.getElementById('video-btn');
    const surpriseModal = document.getElementById('surprise-modal');
    const videoModal = document.getElementById('video-modal');
    const closeBtns = document.querySelectorAll('.close-btn');
    const musicBtn = document.getElementById('music-btn');
    const backgroundMusic = document.getElementById('background-music');
    const confettiContainer = document.getElementById('confetti-container');
    const balloonContainer = document.querySelector('.balloon-container');
    const heartsAnimation = document.querySelector('.hearts-animation');
    const specialMusic = document.getElementById('special-music');
    
    // Initialize confetti
    createConfetti();
    
    // Initialize balloons
    createBalloons();
    
    // Initialize music state
    let isMusicPlaying = true;
    
    // Try to play background music immediately
    let initialPlay = backgroundMusic.play();
    backgroundMusic.play();
    if (initialPlay !== undefined) {
        initialPlay.catch(error => {
            // If autoplay is blocked, we'll wait for user interaction
            isMusicPlaying = false;
        });
    }
    
    // Card flip functionality
    cardContainer.addEventListener('click', function() {
        card.classList.toggle('flipped');
        
        if (!card.classList.contains('flipped')) {
            return;
        }
        
        setTimeout(function() {
            if (card.classList.contains('flipped')) {
                surpriseModal.style.display = 'block';
                createHearts();
                
                // Switch music
                backgroundMusic.pause();
                specialMusic.currentTime = 0;
                specialMusic.play();
            }
        }, 800);
    });
    
    // Close modals when clicking the close button
    closeBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
            
            // Reset the card flip and music when closing the surprise modal
            if (modal === surpriseModal) {
                card.classList.remove('flipped');
                specialMusic.pause();
                specialMusic.currentTime = 0;
                backgroundMusic.play();
            }
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === surpriseModal) {
            surpriseModal.style.display = 'none';
            card.classList.remove('flipped');
            specialMusic.pause();
            specialMusic.currentTime = 0;
            backgroundMusic.play();
        }
        if (event.target === videoModal) {
            videoModal.style.display = 'none';
        }
    });
    
    // Music control
    
    musicBtn.addEventListener('click', function() {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            musicBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            isMusicPlaying = false;
        } else {
            let playPromise = backgroundMusic.play();
            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    isMusicPlaying = true;
                }).catch(error => {
                    console.log("Playback prevented: ", error);
                });
            }
        }
    });
    
    // Auto play music when user interacts with the page
    document.body.addEventListener('click', function() {
        if (!isMusicPlaying) {
            let playPromise = backgroundMusic.play();
            
            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    // Playback started successfully
                    musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
                    isMusicPlaying = true;
                })
            }
        }
    }, { once: false});
    
    // Create confetti function
    function createConfetti() {
        const colors = ['#ff69b4', '#6a5acd', '#87cefa', '#ffd700', '#ff6347'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random properties
            const size = Math.random() * 10 + 5;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 5;
            
            // Apply styles
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.backgroundColor = color;
            confetti.style.left = `${left}%`;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            // Random shape
            if (Math.random() > 0.5) {
                confetti.style.borderRadius = '50%';
            } else {
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            }
            
            confettiContainer.appendChild(confetti);
        }
    }
    
    // Create heart balloons
    function createBalloons() {
        const colors = ['#ff69b4', '#ff1493', '#db7093', '#c71585', '#ff69b4'];
        
        for (let i = 0; i < 20; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');
            
            // Random properties
            const size = Math.random() * 20 + 20;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 10;
            
            // Apply styles
            balloon.style.width = `${size}px`;
            balloon.style.height = `${size * 1.3}px`;
            balloon.style.backgroundColor = color;
            balloon.style.left = `${left}%`;
            balloon.style.animationDuration = `${duration}s`;
            balloon.style.animationDelay = `${delay}s`;
            
            // Make it heart-shaped
            balloon.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
            balloon.style.transform = 'rotate(45deg)';
            
            balloonContainer.appendChild(balloon);
        }
    }
    
    // Create hearts in the surprise modal
    function createHearts() {
        heartsAnimation.innerHTML = ''; // Clear previous hearts
        
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'absolute';
            heart.style.fontSize = `${Math.random() * 20 + 10}px`;
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.top = `${Math.random() * 100}%`;
            heart.style.opacity = '0';
            heart.style.animation = `fadeIn 0.5s forwards ${Math.random() * 2}s`;
            
            heartsAnimation.appendChild(heart);
        }
    }
});