// Enhanced Plane Shooting Game v2 - Using Component Architecture

// Game constants
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const PLAYER_WIDTH = 50;
const PLAYER_HEIGHT = 40;

// Game state
let canvas, ctx;
let gameRunning = true;
let score = 0;
let lives = 3;
let level = 1;
let gameSpeed = 1;
let powerUpActive = false;
let powerUpTime = 0;
let combo = 0;
let maxCombo = 0;

// Statistics
let stats = {
    planesDestroyed: 0,
    bombsDestroyed: 0,
    powerUpsCollected: 0,
    maxCombo: 0
};

// Component renderers
let planeRenderer, bulletRenderer, powerUpRenderer, playerRenderer;

// Player
let player = {
    x: CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2,
    y: CANVAS_HEIGHT - PLAYER_HEIGHT - 20,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    speed: 6,
    health: 100
};

// Arrays for game objects
let bullets = [];
let planes = [];
let bombs = [];
let explosions = [];
let powerUps = [];
let particles = [];
let stars = [];

// Input handling
let keys = {};

// Sound effects (using Web Audio API)
let audioContext;
let sounds = {};

// Initialize audio
function initAudio() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create sound effects
        sounds.shoot = createSound(800, 0.1, 'sawtooth');
        sounds.explosion = createSound(200, 0.3, 'square');
        sounds.powerup = createSound(1200, 0.2, 'sine');
        sounds.hit = createSound(400, 0.15, 'triangle');
    } catch (e) {
        console.log('Audio not supported');
    }
}

function createSound(frequency, duration, type) {
    return function() {
        if (!audioContext) return;
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    };
}

// Initialize game
function init() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Initialize component renderers
    planeRenderer = new PlaneRenderer(ctx);
    bulletRenderer = new BulletRenderer(ctx);
    powerUpRenderer = new PowerUpRenderer(ctx);
    playerRenderer = new PlayerRenderer(ctx);
    
    // Event listeners
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    
    // Initialize audio
    initAudio();
    
    // Create background stars
    createStars();
    
    // Start game loop
    gameLoop();
}

// Create background stars
function createStars() {
    for (let i = 0; i < 100; i++) {
        stars.push({
            x: Math.random() * CANVAS_WIDTH,
            y: Math.random() * CANVAS_HEIGHT,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 2 + 1,
            brightness: Math.random() * 0.5 + 0.5
        });
    }
}

// Handle key down events
function handleKeyDown(e) {
    keys[e.key] = true;
    
    // Prevent default behavior for arrow keys and space
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
    }
}

// Handle key up events
function handleKeyUp(e) {
    keys[e.key] = false;
}

// Update player position
function updatePlayer() {
    if (keys['ArrowLeft'] && player.x > 0) {
        player.x -= player.speed;
    }
    if (keys['ArrowRight'] && player.x < CANVAS_WIDTH - player.width) {
        player.x += player.speed;
    }
    if (keys['ArrowUp']) {
        shoot();
    }
    if (keys[' ']) {
        activatePowerUp();
    }
}

// Shoot bullet
function shoot() {
    // Prevent rapid firing
    if (bullets.length > 0 && bullets[bullets.length - 1].y > CANVAS_HEIGHT - 100) {
        return;
    }
    
    const bulletCount = powerUpActive ? 3 : 1;
    const spread = powerUpActive ? 20 : 0;
    const bulletType = powerUpActive ? 'power' : 'normal';
    
    for (let i = 0; i < bulletCount; i++) {
        const offset = (i - (bulletCount - 1) / 2) * spread;
        bullets.push({
            x: player.x + player.width / 2 - 3 + offset,
            y: player.y,
            width: 6,
            height: 15,
            speed: 10,
            damage: powerUpActive ? 2 : 1,
            type: bulletType
        });
    }
    
    if (sounds.shoot) sounds.shoot();
    createParticles(player.x + player.width / 2, player.y, '#00ffff', 5);
}

// Activate power-up
function activatePowerUp() {
    if (!powerUpActive) {
        powerUpActive = true;
        powerUpTime = 300; // 5 seconds at 60fps
        document.getElementById('powerUpIndicator').style.display = 'block';
        if (sounds.powerup) sounds.powerup();
    }
}

// Update power-up
function updatePowerUp() {
    if (powerUpActive) {
        powerUpTime--;
        if (powerUpTime <= 0) {
            powerUpActive = false;
            document.getElementById('powerUpIndicator').style.display = 'none';
        }
    }
}

// Spawn planes with different types
function spawnPlanes() {
    if (Math.random() < 0.015 * gameSpeed) {
        const direction = Math.random() < 0.5 ? 1 : -1;
        const planeTypes = ['fighter', 'bomber', 'interceptor'];
        const randomType = planeTypes[Math.floor(Math.random() * planeTypes.length)];
        
        const plane = {
            x: direction === 1 ? -60 : CANVAS_WIDTH,
            y: Math.random() * 150 + 50,
            width: 60,
            height: 35,
            speed: (3 + Math.random() * 3) * direction,
            direction: direction,
            health: randomType === 'bomber' ? 3 : 1,
            type: randomType
        };
        planes.push(plane);
    }
}

// Spawn different power-ups
function spawnPowerUps() {
    if (Math.random() < 0.005 * gameSpeed) {
        const powerUpTypes = ['rapid_fire', 'plasma', 'shield', 'bomb'];
        const randomType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)];
        
        powerUps.push({
            x: Math.random() * (CANVAS_WIDTH - 40),
            y: -40,
            width: 35,
            height: 35,
            speed: 2,
            type: randomType
        });
    }
}

// Update planes
function updatePlanes() {
    for (let i = planes.length - 1; i >= 0; i--) {
        const plane = planes[i];
        plane.x += plane.speed;
        
        // Remove planes that are off screen
        if ((plane.direction === 1 && plane.x > CANVAS_WIDTH) || 
            (plane.direction === -1 && plane.x < -plane.width)) {
            planes.splice(i, 1);
            continue;
        }
        
        // Drop bombs randomly (more likely for bombers)
        if (Math.random() < (plane.type === 'bomber' ? 0.01 : 0.003) * gameSpeed) {
            bombs.push({
                x: plane.x + plane.width / 2 - 5,
                y: plane.y + plane.height,
                width: 10,
                height: 15,
                speed: 4 + Math.random() * 3
            });
        }
    }
}

// Update power-ups
function updatePowerUps() {
    for (let i = powerUps.length - 1; i >= 0; i--) {
        const powerUp = powerUps[i];
        powerUp.y += powerUp.speed;
        
        if (powerUp.y > CANVAS_HEIGHT) {
            powerUps.splice(i, 1);
            continue;
        }
        
        // Check collision with player
        if (checkCollision(powerUp, player)) {
            powerUps.splice(i, 1);
            activatePowerUp();
            stats.powerUpsCollected++;
            powerUpRenderer.createCollectionEffect(powerUp.x + powerUp.width / 2, powerUp.y + powerUp.height / 2, powerUp.type);
            createParticles(powerUp.x + powerUp.width / 2, powerUp.y + powerUp.height / 2, '#ffd700', 15);
        }
    }
}

// Update bullets
function updateBullets() {
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        bullet.y -= bullet.speed;
        
        if (bullet.y < -bullet.height) {
            bullets.splice(i, 1);
        }
    }
}

// Update bombs
function updateBombs() {
    for (let i = bombs.length - 1; i >= 0; i--) {
        const bomb = bombs[i];
        bomb.y += bomb.speed;
        
        if (bomb.y > CANVAS_HEIGHT) {
            bombs.splice(i, 1);
            continue;
        }
        
        // Check collision with player
        if (checkCollision(bomb, player)) {
            bombs.splice(i, 1);
            lives--;
            player.health = Math.max(0, player.health - 20);
            if (sounds.hit) sounds.hit();
            createParticles(bomb.x + bomb.width / 2, bomb.y + bomb.height / 2, '#ff4444', 20);
            updateUI();
            
            if (lives <= 0) {
                gameOver();
            }
        }
    }
}

// Update explosions
function updateExplosions() {
    for (let i = explosions.length - 1; i >= 0; i--) {
        const explosion = explosions[i];
        explosion.life--;
        
        if (explosion.life <= 0) {
            explosions.splice(i, 1);
        }
    }
}

// Update particles
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        
        if (particle.life <= 0) {
            particles.splice(i, 1);
        }
    }
}

// Update stars
function updateStars() {
    for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i];
        star.y += star.speed;
        
        if (star.y > CANVAS_HEIGHT) {
            star.y = -star.size;
            star.x = Math.random() * CANVAS_WIDTH;
        }
    }
}

// Create particles
function createParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            life: 30,
            color: color,
            size: Math.random() * 3 + 1
        });
    }
}

// Check collision between two objects
function checkCollision(obj1, obj2) {
    return obj1.x < obj2.x + obj2.width &&
           obj1.x + obj1.width > obj2.x &&
           obj1.y < obj2.y + obj2.height &&
           obj1.y + obj1.height > obj2.y;
}

// Check bullet collisions
function checkBulletCollisions() {
    for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        
        // Check collision with planes
        for (let j = planes.length - 1; j >= 0; j--) {
            const plane = planes[j];
            if (checkCollision(bullet, plane)) {
                plane.health -= bullet.damage;
                
                if (plane.health <= 0) {
                    // Create explosion
                    planeRenderer.createExplosion(plane.x + plane.width / 2, plane.y + plane.height / 2, 25);
                    
                    planes.splice(j, 1);
                    score += 10;
                    combo++;
                    stats.planesDestroyed++;
                    if (sounds.explosion) sounds.explosion();
                    createParticles(plane.x + plane.width / 2, plane.y + plane.height / 2, '#ff4444', 25);
                }
                
                bullets.splice(i, 1);
                break;
            }
        }
        
        // Check collision with bombs
        for (let j = bombs.length - 1; j >= 0; j--) {
            const bomb = bombs[j];
            if (checkCollision(bullet, bomb)) {
                planeRenderer.createExplosion(bomb.x + bomb.width / 2, bomb.y + bomb.height / 2, 15);
                
                bullets.splice(i, 1);
                bombs.splice(j, 1);
                score += 5;
                combo++;
                stats.bombsDestroyed++;
                if (sounds.explosion) sounds.explosion();
                createParticles(bomb.x + bomb.width / 2, bomb.y + bomb.height / 2, '#ff8800', 15);
                break;
            }
        }
    }
    
    // Update max combo
    if (combo > stats.maxCombo) {
        stats.maxCombo = combo;
    }
}

// Update game level and progress
function updateLevel() {
    const newLevel = Math.floor(score / 100) + 1;
    if (newLevel > level) {
        level = newLevel;
        gameSpeed = 1 + (level - 1) * 0.15;
        showAchievement(`LEVEL ${level} REACHED!`);
        combo = 0; // Reset combo on level up
    }
    
    // Update progress bar
    const progress = (score % 100) / 100 * 100;
    document.getElementById('levelProgress').style.width = progress + '%';
}

// Show achievement
function showAchievement(text) {
    const achievement = document.createElement('div');
    achievement.className = 'achievement';
    achievement.textContent = text;
    document.body.appendChild(achievement);
    
    setTimeout(() => {
        achievement.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        achievement.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(achievement);
        }, 500);
    }, 3000);
}

// Update UI
function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('lives').textContent = lives;
    document.getElementById('level').textContent = level;
    
    // Update statistics
    document.getElementById('maxCombo').textContent = stats.maxCombo;
    document.getElementById('planesDestroyed').textContent = stats.planesDestroyed;
    document.getElementById('bombsDestroyed').textContent = stats.bombsDestroyed;
    document.getElementById('powerUpsCollected').textContent = stats.powerUpsCollected;
}

// Draw functions using component renderers
function drawBackground() {
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    gradient.addColorStop(0, '#0a0a0a');
    gradient.addColorStop(0.3, '#1a1a2e');
    gradient.addColorStop(0.7, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    // Draw stars
    ctx.fillStyle = '#ffffff';
    stars.forEach(star => {
        ctx.globalAlpha = star.brightness;
        ctx.fillRect(star.x, star.y, star.size, star.size);
    });
    ctx.globalAlpha = 1;
}

function drawPlayer() {
    // Try to use the player renderer, fallback to simple drawing if it fails
    try {
        if (playerRenderer && typeof playerRenderer.draw === 'function') {
            playerRenderer.draw(player, powerUpActive);
        } else {
            // Fallback simple player drawing
            drawSimplePlayer();
        }
    } catch (error) {
        console.log('Player renderer error, using fallback:', error);
        drawSimplePlayer();
    }
}

// Fallback simple player drawing
function drawSimplePlayer() {
    const { x, y, width, height } = player;
    
    // Simple player ship
    ctx.fillStyle = '#00ffff';
    ctx.fillRect(x + 5, y + 10, width - 10, height - 20);
    
    // Ship details
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 10, y + 5, width - 20, 5);
    ctx.fillRect(x + 10, y + height - 10, width - 20, 5);
    
    // Engine glow
    ctx.fillStyle = '#ff4444';
    ctx.fillRect(x + 15, y + height - 5, 8, 5);
    ctx.fillRect(x + width - 23, y + height - 5, 8, 5);
    
    // Power-up glow
    if (powerUpActive) {
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - 3, y - 3, width + 6, height + 6);
    }
}

function drawBullets() {
    bullets.forEach(bullet => {
        try {
            if (bulletRenderer && typeof bulletRenderer.draw === 'function') {
                bulletRenderer.draw(bullet);
            } else {
                // Fallback simple bullet drawing
                ctx.fillStyle = '#00ffff';
                ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
            }
        } catch (error) {
            // Fallback simple bullet drawing
            ctx.fillStyle = '#00ffff';
            ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        }
    });
}

function drawPlanes() {
    planes.forEach(plane => {
        try {
            if (planeRenderer && typeof planeRenderer.draw === 'function') {
                planeRenderer.draw(plane);
            } else {
                // Fallback simple plane drawing
                ctx.fillStyle = '#ff4444';
                ctx.fillRect(plane.x, plane.y, plane.width, plane.height);
            }
        } catch (error) {
            // Fallback simple plane drawing
            ctx.fillStyle = '#ff4444';
            ctx.fillRect(plane.x, plane.y, plane.width, plane.height);
        }
    });
}

function drawBombs() {
    bombs.forEach(bomb => {
        // Bomb body with metallic look
        const gradient = ctx.createLinearGradient(bomb.x, bomb.y, bomb.x, bomb.y + bomb.height);
        gradient.addColorStop(0, '#333333');
        gradient.addColorStop(0.5, '#666666');
        gradient.addColorStop(1, '#222222');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(bomb.x, bomb.y, bomb.width, bomb.height);
        
        // Bomb fuse
        ctx.fillStyle = '#ff8800';
        ctx.fillRect(bomb.x + bomb.width / 2 - 1, bomb.y - 8, 2, 8);
        
        // Bomb glow
        ctx.shadowColor = '#ff8800';
        ctx.shadowBlur = 5;
        ctx.fillRect(bomb.x, bomb.y, bomb.width, bomb.height);
        ctx.shadowBlur = 0;
    });
}

function drawPowerUps() {
    powerUps.forEach(powerUp => {
        try {
            if (powerUpRenderer && typeof powerUpRenderer.draw === 'function') {
                powerUpRenderer.draw(powerUp);
            } else {
                // Fallback simple power-up drawing
                ctx.fillStyle = '#ffd700';
                ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
            }
        } catch (error) {
            // Fallback simple power-up drawing
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(powerUp.x, powerUp.y, powerUp.width, powerUp.height);
        }
    });
}

function drawExplosions() {
    explosions.forEach(explosion => {
        const alpha = explosion.life / 15;
        const size = explosion.size * (1 - alpha);
        
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#ff4444';
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ffd700';
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, size * 0.6, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.globalAlpha = 1;
    });
}

function drawParticles() {
    particles.forEach(particle => {
        ctx.globalAlpha = particle.life / 30;
        ctx.fillStyle = particle.color;
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    });
    ctx.globalAlpha = 1;
}

function clearCanvas() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function gameOver() {
    gameRunning = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalLevel').textContent = level;
    document.getElementById('finalCombo').textContent = stats.maxCombo;
    document.getElementById('gameOver').style.display = 'block';
}

function restartGame() {
    gameRunning = true;
    score = 0;
    lives = 3;
    level = 1;
    gameSpeed = 1;
    powerUpActive = false;
    powerUpTime = 0;
    combo = 0;
    
    // Reset statistics
    stats = {
        planesDestroyed: 0,
        bombsDestroyed: 0,
        powerUpsCollected: 0,
        maxCombo: 0
    };
    
    player.health = 100;
    
    // Clear arrays
    bullets = [];
    planes = [];
    bombs = [];
    explosions = [];
    powerUps = [];
    particles = [];
    
    // Reset player position
    player.x = CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2;
    player.y = CANVAS_HEIGHT - PLAYER_HEIGHT - 20;
    
    // Hide game over screen
    document.getElementById('gameOver').style.display = 'none';
    document.getElementById('powerUpIndicator').style.display = 'none';
    
    // Reset progress bar
    document.getElementById('levelProgress').style.width = '0%';
    
    // Update UI
    updateUI();
}

function gameLoop() {
    if (!gameRunning) return;
    
    // Update game state
    updatePlayer();
    updatePowerUp();
    updateBullets();
    spawnPlanes();
    spawnPowerUps();
    updatePlanes();
    updatePowerUps();
    updateBombs();
    updateExplosions();
    updateParticles();
    updateStars();
    checkBulletCollisions();
    updateLevel();
    
    // Draw everything
    clearCanvas();
    drawBackground();
    drawPlayer();
    drawBullets();
    drawPlanes();
    drawBombs();
    drawPowerUps();
    drawExplosions();
    drawParticles();
    
    // Update UI
    updateUI();
    
    // Continue game loop
    requestAnimationFrame(gameLoop);
}

// Start the game when page loads
window.addEventListener('load', init); 