// Power-up Component - Enhanced Visuals
class PowerUpRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.powerUpTypes = {
            rapid_fire: {
                color: '#ffd700',
                accent: '#ffaa00',
                symbol: '⚡',
                name: 'RAPID FIRE',
                size: { width: 35, height: 35 }
            },
            plasma: {
                color: '#ff00ff',
                accent: '#8800ff',
                symbol: '🔮',
                name: 'PLASMA',
                size: { width: 40, height: 40 }
            },
            shield: {
                color: '#00ffff',
                accent: '#0088ff',
                symbol: '🛡️',
                name: 'SHIELD',
                size: { width: 38, height: 38 }
            },
            bomb: {
                color: '#ff4444',
                accent: '#ff8800',
                symbol: '💣',
                name: 'BOMB',
                size: { width: 36, height: 36 }
            }
        };
    }

    // Draw rapid fire power-up
    drawRapidFire(powerUp) {
        const { x, y, width, height } = powerUp;
        const config = this.powerUpTypes.rapid_fire;
        
        // Outer glow
        this.ctx.shadowColor = config.color;
        this.ctx.shadowBlur = 15;
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Inner core
        this.ctx.fillStyle = config.accent;
        this.ctx.fillRect(x + 3, y + 3, width - 6, height - 6);
        
        // Symbol
        this.ctx.fillStyle = '#000000';
        this.ctx.font = '20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(config.symbol, x + width/2, y + height/2 + 7);
        
        // Pulsing effect
        this.addPulseEffect(x + width/2, y + height/2, config.color);
    }

    // Draw plasma power-up
    drawPlasma(powerUp) {
        const { x, y, width, height } = powerUp;
        const config = this.powerUpTypes.plasma;
        
        // Plasma glow
        this.ctx.shadowColor = config.color;
        this.ctx.shadowBlur = 20;
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Plasma core
        this.ctx.fillStyle = config.accent;
        this.ctx.fillRect(x + 4, y + 4, width - 8, height - 8);
        
        // Symbol
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '18px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(config.symbol, x + width/2, y + height/2 + 6);
        
        // Plasma energy
        this.addPlasmaEnergy(x + width/2, y + height/2, config.color);
    }

    // Draw shield power-up
    drawShield(powerUp) {
        const { x, y, width, height } = powerUp;
        const config = this.powerUpTypes.shield;
        
        // Shield glow
        this.ctx.shadowColor = config.color;
        this.ctx.shadowBlur = 12;
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Shield core
        this.ctx.fillStyle = config.accent;
        this.ctx.fillRect(x + 3, y + 3, width - 6, height - 6);
        
        // Symbol
        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(config.symbol, x + width/2, y + height/2 + 5);
        
        // Shield effect
        this.addShieldEffect(x + width/2, y + height/2, config.color);
    }

    // Draw bomb power-up
    drawBomb(powerUp) {
        const { x, y, width, height } = powerUp;
        const config = this.powerUpTypes.bomb;
        
        // Bomb glow
        this.ctx.shadowColor = config.color;
        this.ctx.shadowBlur = 10;
        this.ctx.fillStyle = config.color;
        this.ctx.fillRect(x, y, width, height);
        this.ctx.shadowBlur = 0;
        
        // Bomb core
        this.ctx.fillStyle = config.accent;
        this.ctx.fillRect(x + 2, y + 2, width - 4, height - 4);
        
        // Symbol
        this.ctx.fillStyle = '#000000';
        this.ctx.font = '18px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(config.symbol, x + width/2, y + height/2 + 6);
        
        // Explosion effect
        this.addExplosionEffect(x + width/2, y + height/2, config.color);
    }

    // Add pulse effect
    addPulseEffect(x, y, color) {
        const time = Date.now() * 0.005;
        const pulseSize = Math.sin(time) * 3 + 8;
        
        this.ctx.globalAlpha = 0.4;
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, pulseSize, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
    }

    // Add plasma energy effect
    addPlasmaEnergy(x, y, color) {
        const time = Date.now() * 0.008;
        
        for (let i = 0; i < 3; i++) {
            const angle = time + (i * Math.PI * 2 / 3);
            const radius = 12 + i * 3;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            
            this.ctx.globalAlpha = 0.6 - i * 0.2;
            this.ctx.fillStyle = color;
            this.ctx.fillRect(px - 2, py - 2, 4, 4);
        }
        this.ctx.globalAlpha = 1;
    }

    // Add shield effect
    addShieldEffect(x, y, color) {
        const time = Date.now() * 0.003;
        const shieldSize = Math.sin(time) * 2 + 15;
        
        this.ctx.globalAlpha = 0.3;
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, shieldSize, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.globalAlpha = 1;
    }

    // Add explosion effect
    addExplosionEffect(x, y, color) {
        const time = Date.now() * 0.01;
        
        for (let i = 0; i < 4; i++) {
            const angle = time + (i * Math.PI / 2);
            const distance = 8 + Math.sin(time * 2) * 3;
            const px = x + Math.cos(angle) * distance;
            const py = y + Math.sin(angle) * distance;
            
            this.ctx.globalAlpha = 0.7;
            this.ctx.fillStyle = color;
            this.ctx.fillRect(px - 1, py - 1, 2, 2);
        }
        this.ctx.globalAlpha = 1;
    }

    // Main draw method
    draw(powerUp) {
        const powerUpType = powerUp.type || 'rapid_fire';
        const config = this.powerUpTypes[powerUpType];
        
        if (!config) return;
        
        // Apply power-up type size
        powerUp.width = config.size.width;
        powerUp.height = config.size.height;
        
        switch (powerUpType) {
            case 'rapid_fire':
                this.drawRapidFire(powerUp);
                break;
            case 'plasma':
                this.drawPlasma(powerUp);
                break;
            case 'shield':
                this.drawShield(powerUp);
                break;
            case 'bomb':
                this.drawBomb(powerUp);
                break;
        }
        
        // Add floating animation
        this.addFloatingAnimation(powerUp);
    }

    // Add floating animation
    addFloatingAnimation(powerUp) {
        const { x, y, width, height } = powerUp;
        const time = Date.now() * 0.002;
        const floatOffset = Math.sin(time) * 2;
        
        // Floating glow
        this.ctx.globalAlpha = 0.2;
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x, y + height + floatOffset, width, 3);
        this.ctx.globalAlpha = 1;
    }

    // Create power-up collection effect
    createCollectionEffect(x, y, powerUpType) {
        const config = this.powerUpTypes[powerUpType] || this.powerUpTypes.rapid_fire;
        
        // Collection flash
        this.ctx.globalAlpha = 0.8;
        this.ctx.fillStyle = config.color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 20, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Collection particles
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const distance = 25;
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
    module.exports = PowerUpRenderer;
} 