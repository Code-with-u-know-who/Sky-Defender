// Bullet Component - Enhanced Visuals
class BulletRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.bulletTypes = {
            normal: {
                color: '#00ffff',
                trail: '#0088ff',
                glow: '#00ffff',
                width: 6,
                height: 15
            },
            power: {
                color: '#ffd700',
                trail: '#ffaa00',
                glow: '#ffd700',
                width: 8,
                height: 18
            },
            plasma: {
                color: '#ff00ff',
                trail: '#8800ff',
                glow: '#ff00ff',
                width: 10,
                height: 20
            }
        };
    }

    // Draw normal bullet with energy trail
    drawNormal(bullet) {
        const { x, y, width, height } = bullet;
        const config = this.bulletTypes.normal;
        
        // Energy trail
        this.ctx.fillStyle = config.trail;
        this.ctx.fillRect(x, y + height, width, 15);
        
        // Main bullet body
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        
        // Bullet tip
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 1, y, width - 2, 4);
        
        // Glow effect
        this.ctx.shadowColor = config.glow;
        this.ctx.shadowBlur = 8;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Energy pulse
        this.addEnergyPulse(x + width/2, y + height/2, config.glow);
    }

    // Draw power bullet with enhanced effects
    drawPower(bullet) {
        const { x, y, width, height } = bullet;
        const config = this.bulletTypes.power;
        
        // Enhanced trail
        this.ctx.fillStyle = config.trail;
        this.ctx.fillRect(x, y + height, width, 20);
        
        // Main bullet with gradient
        const gradient = this.ctx.createLinearGradient(x, y, x, y + height);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.3, config.color);
        gradient.addColorStop(0.7, config.color);
        gradient.addColorStop(1, '#ffaa00');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x, y, width, height);
        
        // Power core
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 2, y + 2, width - 4, height - 4);
        
        // Glow effect
        this.ctx.shadowColor = config.glow;
        this.ctx.shadowBlur = 12;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Power pulse
        this.addPowerPulse(x + width/2, y + height/2, config.glow);
    }

    // Draw plasma bullet with energy effects
    drawPlasma(bullet) {
        const { x, y, width, height } = bullet;
        const config = this.bulletTypes.plasma;
        
        // Plasma trail
        this.ctx.fillStyle = config.trail;
        this.ctx.fillRect(x, y + height, width, 25);
        
        // Plasma core
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        
        // Plasma energy
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 1, y + 1, width - 2, height - 2);
        
        // Plasma glow
        this.ctx.shadowColor = config.glow;
        this.ctx.shadowBlur = 15;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Plasma pulse
        this.addPlasmaPulse(x + width/2, y + height/2, config.glow);
    }

    // Add energy pulse effect
    addEnergyPulse(x, y, color) {
        this.ctx.globalAlpha = 0.6;
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
    }

    // Add power pulse effect
    addPowerPulse(x, y, color) {
        for (let i = 0; i < 2; i++) {
            this.ctx.globalAlpha = 0.4 - i * 0.2;
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 10 + i * 5, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;
    }

    // Add plasma pulse effect
    addPlasmaPulse(x, y, color) {
        for (let i = 0; i < 3; i++) {
            this.ctx.globalAlpha = 0.3 - i * 0.1;
            this.ctx.fillStyle = color;
            this.ctx.beginPath();
            this.ctx.arc(x, y, 12 + i * 6, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1;
    }

    // Main draw method
    draw(bullet) {
        const bulletType = bullet.type || 'normal';
        
        switch (bulletType) {
            case 'normal':
                this.drawNormal(bullet);
                break;
            case 'power':
                this.drawPower(bullet);
                break;
            case 'plasma':
                this.drawPlasma(bullet);
                break;
        }
        
        // Add motion trail
        this.addMotionTrail(bullet);
    }

    // Add motion trail effect
    addMotionTrail(bullet) {
        const { x, y, width, height } = bullet;
        const speed = bullet.speed || 10;
        
        // Motion trail
        this.ctx.globalAlpha = 0.3;
        this.ctx.fillStyle = bullet.type === 'power' ? '#ffd700' : 
                           bullet.type === 'plasma' ? '#ff00ff' : '#00ffff';
        
        for (let i = 1; i <= 3; i++) {
            this.ctx.fillRect(x, y + height + (i * 5), width, height / 2);
        }
        
        this.ctx.globalAlpha = 1;
    }

    // Create bullet impact effect
    createImpact(x, y, bulletType = 'normal') {
        const config = this.bulletTypes[bulletType] || this.bulletTypes.normal;
        
        // Impact flash
        this.ctx.globalAlpha = 0.8;
        this.ctx.fillStyle = config.color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 15, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Impact particles
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const distance = 20;
            const px = x + Math.cos(angle) * distance;
            const py = y + Math.sin(angle) * distance;
            
            this.ctx.globalAlpha = 0.6;
            this.ctx.fillStyle = config.color;
            this.ctx.fillRect(px - 2, py - 2, 4, 4);
        }
        
        this.ctx.globalAlpha = 1;
    }
}

// Export for use in main game
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BulletRenderer;
} 