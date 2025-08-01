document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const nameInput = document.getElementById('name-input');
    const submitNameBtn = document.getElementById('submit-name');
    const nameDisplay = document.getElementById('name-display');
    const backgroundMusic = document.getElementById('background-music');
    const playMusicBtn = document.getElementById('play-music');
    const pauseMusicBtn = document.getElementById('pause-music');
    const audioNote = document.getElementById('audio-note');
    const confettiContainer = document.getElementById('confetti-container');
    const balloonContainer = document.getElementById('balloon-container');
    const popCountDisplay = document.getElementById('pop-count');
    
    // Pages
    const pages = {
        name: document.getElementById('name-page'),
        greeting: document.getElementById('greeting-page'),
        wish: document.getElementById('wish-page'),
        game: document.getElementById('game-page'),
        memory: document.getElementById('memory-page')
    };
    
    // Navigation buttons
    const nextToWishBtn = document.getElementById('next-to-wish');
    const nextToGameBtn = document.getElementById('next-to-game');
    const nextToMemoryBtn = document.getElementById('next-to-memory');
    
    // Memory Lane Elements
    const memoryPhoto = document.getElementById('memory-photo');
    const photoCaption = document.getElementById('photo-caption');
    
    let userName = "";
    
    // Memory data
    const memories = [
        { photo: "/images/memory/foto1.jpg", caption: "halo diks maba" },
        { photo: "/images/memory/foto2.jpg", caption: "motif mendekatkan kebaikan" },
        { photo: "/images/memory/foto3.jpg", caption: "masyaallah santriwati" },
        { photo: "/images/memory/foto4.jpg", caption: "hanya Allah yang bisa menguji kita" },
        { photo: "/images/memory/foto5.jpg", caption: "terlewat rajin nih" },
        { photo: "/images/memory/foto6.jpg", caption: "alhamdulillah cashback pulsa 25k" },
        { photo: "/images/memory/foto7.jpg", caption: "inpokan bl" },
        { photo: "/images/memory/foto8.jpg", caption: "#HidupUntukSholat" },
        { photo: "/images/memory/foto9.jpg", caption: "terpantau nakz malam juga ya kita" },
        { photo: "/images/memory/foto10.jpg", caption: "mwahhhh😘" },
        { photo: "/images/memory/foto11.jpg", caption: "kapan wis-udah mupon nya kak?" },
        { photo: "/images/memory/foto12.jpg", caption: "#NgodingHargaMati" },
        { photo: "/images/memory/foto13.jpg", caption: "gemas ya kita kaya iput kotak" },
        { photo: "/images/memory/foto14.jpg", caption: "hihi, ini bonus🫰" }
    ];
    let currentMemoryIndex = 0;
    let memoryInterval;
    let balloonsPopped = 0;
    const totalBalloons = 10;
    const balloonsToPop = 5;

    // Initialize the app
    init();
    
    function init() {
        // Create falling stars background
        createFallingStars();
        
        // Event listeners
        submitNameBtn.addEventListener('click', validateName);
        nameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') validateName();
        });
        
        nextToWishBtn.addEventListener('click', () => navigateTo('wish'));
        nextToGameBtn.addEventListener('click', () => {
            navigateTo('game');
            createBalloons();
        });
        nextToMemoryBtn.addEventListener('click', () => {
            navigateTo('memory');
            startMemorySlideShow();
        });
        
        // Audio control listeners
        playMusicBtn.addEventListener('click', playMusic);
        pauseMusicBtn.addEventListener('click', pauseMusic);
    }
    
    function createFallingStars() {
        const starfield = document.getElementById('starfield');
        starfield.innerHTML = '';
        const starCount = 50;
        
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'falling-star';
            const duration = 5 + Math.random() * 10;
            const delay = Math.random() * 5;
            star.style.left = `${Math.random() * 100}%`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            starfield.appendChild(star);
        }
    }
    
    function createConfetti() {
        confettiContainer.innerHTML = '';
        
        const colors = [
            '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', 
            '#0000FF', '#4B0082', '#9400D3', '#FF1493',
            '#00FFFF', '#FF00FF', '#FFD700', '#FF69B4',
            '#7CFC00', '#FF4500', '#DA70D6', '#00BFFF'
        ];
        const confettiCount = 300;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Position
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -20 + 'px';
            
            // Color and shape
            const colorIndex = Math.floor(Math.random() * colors.length);
            confetti.style.backgroundColor = colors[colorIndex];
            
            const shapeType = Math.floor(Math.random() * 3);
            if (shapeType === 0) {
                confetti.style.borderRadius = '50%';
            } else if (shapeType === 1) {
                confetti.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
            }
            
            // Size
            const size = Math.random() * 15 + 10;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            
            // Animation
            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            // Add glow effect
            confetti.style.boxShadow = `0 0 8px ${colors[colorIndex]}`;
            
            // Random rotation animation
            confetti.style.animationName = Math.random() > 0.5 ? 'confetti-fall' : 'confetti-fall-rotate';
            
            confettiContainer.appendChild(confetti);
        }
    }

    function clearConfetti() {
        confettiContainer.innerHTML = '';
    }
    
    function validateName() {
        userName = nameInput.value.trim();
        if (userName) {
            navigateTo('greeting');
        } else {
            nameInput.focus();
        }
    }
    
    function navigateTo(pageName) {
        Object.values(pages).forEach(page => {
            page.classList.remove('active');
        });
        
        pages[pageName].classList.add('active');
        
        if (pageName === 'greeting') {
            nameDisplay.textContent = userName;
            createConfetti();
        } else if (pageName === 'memory') {
            startMemorySlideShow();
        } else {
            clearConfetti();
        }
    }
    
    function createBalloons() {
        balloonContainer.innerHTML = '';
        balloonsPopped = 0;
        popCountDisplay.textContent = '0';
        nextToMemoryBtn.style.display = 'none';
        
        for (let i = 0; i < totalBalloons; i++) {
            const balloon = document.createElement('div');
            balloon.className = 'balloon';
            
            // Random balloon properties
            const size = Math.random() * 60 + 70;
            const left = Math.random() * 80 + 10;
            const animationDuration = Math.random() * 15 + 10;
            const hue = Math.floor(Math.random() * 360);
            
            balloon.style.width = `${size}px`;
            balloon.style.height = `${size * 1.1}px`;
            balloon.style.left = `${left}%`;
            balloon.style.animationDuration = `${animationDuration}s`;
            balloon.style.animationDelay = `${Math.random() * 5}s`;
            balloon.style.filter = `hue-rotate(${hue}deg) brightness(1.2)`;
            
            // Balloon string
            const stringLength = size * 0.8;
            balloon.innerHTML = `
                <img src="images/hbdara.jpg" alt="Balloon">
                <div class="balloon-string" style="height:${stringLength}px"></div>
            `;
            
            balloon.addEventListener('click', function() {
                popBalloon(this);
            });
            
            balloonContainer.appendChild(balloon);
        }
    }
    
    function popBalloon(balloon) {
        if (balloon.classList.contains('popped')) return;
        
        balloon.classList.add('popped');
        createBalloonExplosion(balloon);
        playPopSound();
        
        balloonsPopped++;
        popCountDisplay.textContent = balloonsPopped;
        
        // Update progress color when close to target
        if (balloonsPopped >= balloonsToPop - 2) {
            popCountDisplay.style.color = '#ffeb3b';
            popCountDisplay.style.fontWeight = 'bold';
        }
        
        if (balloonsPopped >= balloonsToPop) {
            setTimeout(() => {
                nextToMemoryBtn.style.display = 'inline-block';
                createConfetti();
                
                // Add success message
                const successMsg = document.createElement('div');
                successMsg.className = 'success-message';
                successMsg.textContent = '🎉 Congratulations! 🎉';
                balloonContainer.appendChild(successMsg);
                
                setTimeout(() => {
                    successMsg.style.opacity = '0';
                    setTimeout(() => successMsg.remove(), 500);
                }, 2000);
            }, 500);
        }
    }
    
    function createBalloonExplosion(balloon) {
        const rect = balloon.getBoundingClientRect();
        const colors = [
            '#FF0000', '#FF7F00', '#FFFF00', '#00FF00', 
            '#0000FF', '#4B0082', '#9400D3', '#FF1493',
            '#00FFFF', '#FF00FF', '#FFD700', '#FF69B4',
            '#7CFC00', '#FF4500', '#DA70D6', '#00BFFF'
        ];
        
        // Create confetti explosion
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'mini-confetti';
            
            const colorIndex = Math.floor(Math.random() * colors.length);
            const size = Math.random() * 15 + 8;
            const shapeType = Math.floor(Math.random() * 3);
            
            confetti.style.backgroundColor = colors[colorIndex];
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.left = `${rect.left + rect.width/2}px`;
            confetti.style.top = `${rect.top + rect.height/2}px`;
            confetti.style.boxShadow = `0 0 8px ${colors[colorIndex]}`;
            
            if (shapeType === 0) {
                confetti.style.borderRadius = '50%';
            } else if (shapeType === 1) {
                confetti.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
            }
            
            document.body.appendChild(confetti);
            
            // Animate with random trajectories
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 10 + 8;
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity;
            const rotationSpeed = (Math.random() - 0.5) * 30;
            
            let posX = 0;
            let posY = 0;
            let opacity = 1;
            let rotation = 0;
            
            const animate = () => {
                posX += x;
                posY += y + 0.8;
                opacity -= 0.005;
                rotation += rotationSpeed;
                
                confetti.style.transform = `translate(${posX}px, ${posY}px) rotate(${rotation}deg)`;
                confetti.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    confetti.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
        
        // Add sparkle effect
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${rect.left + rect.width/2}px`;
        sparkle.style.top = `${rect.top + rect.height/2}px`;
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
    
    function playPopSound() {
        const popSound = new Audio();
        popSound.src = 'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...';
        popSound.volume = 0.3;
        popSound.play().catch(e => console.log("Audio play prevented:", e));
    }
    
    function startMemorySlideShow() {
        if (memoryInterval) {
            clearInterval(memoryInterval);
        }
        
        // Reset ke index pertama
        currentMemoryIndex = 0;
        
        // Preload semua gambar terlebih dahulu
        preloadMemoryImages().then(() => {
            console.log('All images preloaded successfully');
            
            // Tampilkan gambar pertama
            showMemory(currentMemoryIndex);
            
            // Mulai slideshow dengan interval 3 detik
            memoryInterval = setInterval(() => {
                currentMemoryIndex++;
                
                // Jika sudah mencapai akhir, hentikan slideshow
                if (currentMemoryIndex >= memories.length) {
                    clearInterval(memoryInterval);
                    console.log('Slideshow completed');
                    return;
                }
                
                showMemory(currentMemoryIndex);
            }, 3000);
        }).catch(error => {
            console.error('Error preloading images:', error);
        });
    }

    function showMemory(index) {
        console.log(`Showing memory ${index + 1}: ${memories[index].photo}`);
        
        // Fade out gambar saat ini
        memoryPhoto.style.transition = 'opacity 0.8s ease-in-out';
        photoCaption.style.transition = 'opacity 0.8s ease-in-out';
        memoryPhoto.style.opacity = 0;
        photoCaption.style.opacity = 0;
        
        // Setelah fade out selesai
        const onFadeOutComplete = () => {
            memoryPhoto.removeEventListener('transitionend', onFadeOutComplete);
            
            // Update gambar dan caption baru
            memoryPhoto.src = memories[index].photo;
            photoCaption.textContent = memories[index].caption;
            
            // Fade in gambar baru
            memoryPhoto.style.opacity = 1;
            photoCaption.style.opacity = 1;
        };
        
        memoryPhoto.addEventListener('transitionend', onFadeOutComplete);
    }

    function preloadMemoryImages() {
        return new Promise((resolve, reject) => {
            let loadedCount = 0;
            let hasError = false;
            
            memories.forEach((memory, index) => {
                const img = new Image();
                img.src = memory.photo;
                
                img.onload = () => {
                    loadedCount++;
                    console.log(`Loaded: ${memory.photo}`);
                    
                    if (loadedCount === memories.length && !hasError) {
                        resolve();
                    }
                };
                
                img.onerror = () => {
                    console.error(`Failed to load: ${memory.photo}`);
                    hasError = true;
                    reject(`Failed to load image: ${memory.photo}`);
                };
            });
        });
    }

    function playMusic() {
        backgroundMusic.play().then(() => {
            playMusicBtn.style.display = 'none';
            pauseMusicBtn.style.display = 'inline-block';
            audioNote.style.display = 'none';
        }).catch(error => {
            console.log("Error playing audio:", error);
        });
    }
    
    function pauseMusic() {
        backgroundMusic.pause();
        pauseMusicBtn.style.display = 'none';
        playMusicBtn.style.display = 'inline-block';
        audioNote.style.display = 'block';
    }
});