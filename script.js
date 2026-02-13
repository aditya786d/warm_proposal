// Mouse Trail Effect
document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = e.pageX + 'px';
    trail.style.top = e.pageY + 'px';

    // Randomize trail element (heart or spark)
    const symbols = ['❤️', '✨', '💖'];
    trail.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    trail.style.fontSize = Math.random() * 10 + 10 + 'px';
    trail.style.position = 'fixed';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex = '9999';
    trail.style.animation = 'trailAnim 0.8s linear forwards';

    document.body.appendChild(trail);

    setTimeout(() => {
        trail.remove();
    }, 800);
});

// Generate Floating Hearts Background
function createHearts() {
    const heartContainer = document.querySelector('.background-hearts');
    const heartSymbols = ['❤️', '💖', '💕', '🌸', '💌', '✨', '💎'];

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 8 + 7) + 's';
        heart.style.fontSize = (Math.random() * 2 + 1) + 'rem';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        heartContainer.appendChild(heart);
    }
}
createHearts();

// Screen Navigation
function nextScreen(screenNumber) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Show target screen after transition
    setTimeout(() => {
        const targetScreen = document.getElementById(`screen-${screenNumber}`);
        if (targetScreen) {
            targetScreen.classList.remove('hidden');
            targetScreen.classList.add('active');
        }

        // Trigger celebration if it's the last screen
        if (screenNumber === 4) {
            triggerConfetti();
        }
    }, 600);
}

// No Button Mischief
const noBtn = document.getElementById('no-btn');
const noTexts = ["Are you sure? 🥺", "Think again 😭", "That button is broken 😌", "Try the other one! 😉", "Nope, can't click me! 🏃‍♂️", "Wait, what? 😂"];
let clickCount = 0;

function moveNoButton() {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Button dimensions
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Calculate random position
    const newX = Math.random() * (viewportWidth - btnWidth - 100) + 50;
    const newY = Math.random() * (viewportHeight - btnHeight - 100) + 50;

    // Apply new position
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;

    // Change text randomly
    noBtn.innerText = noTexts[Math.floor(Math.random() * noTexts.length)];

    // Shrink slightly and rotate
    clickCount++;
    const scale = Math.max(0.5, 1 - clickCount * 0.05);
    const rotation = (Math.random() - 0.5) * 30;
    noBtn.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
}

// Celebration Confetti
function triggerConfetti() {
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 1000 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 70 * (timeLeft / duration);

        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#ff4757', '#ff6b81', '#ffffff', '#ffd1ff']
        }));
        confetti(Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#ff4757', '#ff6b81', '#ffffff', '#ffd1ff']
        }));
    }, 300);
}
