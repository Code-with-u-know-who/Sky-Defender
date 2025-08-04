// Player Component - Enhanced Visuals
class PlayerRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.engineParticles = [];
        this.shieldParticles = [];
    }

    // Draw enhanced player ship
    draw(player, powerUpActive = false) {
        const { x, y, width, height } = player;
        
        // Draw shield effect when power-up is active
        if (powerUpActive) {
            this.drawShield(x + width/2, y + height/2, width + 20, height + 20);
        }
        
        // Main ship body with advanced gradient
        const bodyGradient = this.ctx.createLinearGradient(x, y, x, y + height);
        bodyGradient.addColorStop(0, '#00ffff');
        bodyGradient.addColorStop(0.3, '#0088ff');
        bodyGradient.addColorStop(0.7, '#0066cc');
        bodyGradient.addColorStop(1, '#004499');
        
        this.ctx.fillStyle = bodyGradient;
        this.ctx.fillRect(x + 3, y + 8, width - 6, height - 16);
        
        // Ship details and panels
        this.drawShipDetails(x, y, width, height);
        
        // Engine effects
        this.drawEngines(x, y, width, height);
        
        // Cockpit with glow
        this.drawCockpit(x, y, width, height);
        
        // Weapon systems
        this.drawWeapons(x, y, width, height, powerUpActive);
        
        // Power-up glow effect
        if (powerUpActive) {
            this.drawPowerUpGlow(x, y, width, height);
        }
        
        // Update engine particles
        this.updateEngineParticles(x, y, width, height);
    }

    // Draw ship details and panels
    drawShipDetails(x, y, width, height) {
        // Top panel
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 8, y + 5, width - 16, 4);
        
        // Bottom panel
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 8, y + height - 9, width - 16, 4);
        
        // Side panels
        this.ctx.fillStyle = '#0088ff';
        this.ctx.fillRect(x + 5, y + 10, 3, height - 20);
        this.ctx.fillRect(x + width - 8, y + 10, 3, height - 20);
        
        // Center line
        this.ctx.fillStyle = '#00ffff';
        this.ctx.fillRect(x + width/2 - 1, y + 8, 2, height - 16);
    }

    // Draw enhanced engines with particles
    drawEngines(x, y, width, height) {
        // Engine exhaust
        this.ctx.fillStyle = '#ff4444';
        this.ctx.fillRect(x + 12, y + height - 3, 8, 3);
        this.ctx.fillRect(x + width - 20, y + height - 3, 8, 3);
        
        // Engine glow
        this.ctx.shadowColor = '#ff4444';
        this.ctx.shadowBlur = 8;
        this.ctx.fillRect(x + 12, y + height - 3, 8, 3);
        this.ctx.fillRect(x + width - 20, y + height - 3, 8, 3);
        this.ctx.shadowBlur = 0;
        
        // Engine particles
        this.addEngineParticle(x + 16, y + height);
        this.addEngineParticle(x + width - 16, y + height);
    }

    // Draw cockpit with glow effect
    drawCockpit(x, y, width, height) {
        // Cockpit base
        this.ctx.fillStyle = '#00ffff';
        this.ctx.fillRect(x + 15, y + 3, 10, 6);
        
        // Cockpit glow
        this.ctx.shadowColor = '#00ffff';
        this.ctx.shadowBlur = 6;
        this.ctx.fillRect(x + 15, y + 3, 10, 6);
        this.ctx.shadowBlur = 0;
        
        // Cockpit details
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 17, y + 4, 6, 4);
    }

    // Draw weapon systems
    drawWeapons(x, y, width, height, powerUpActive) {
        // Main weapon barrel
        this.ctx.fillStyle = '#ffd700';
        this.ctx.fillRect(x + width/2 - 2, y - 8, 4, 8);
        
        // Weapon glow
        this.ctx.shadowColor = '#ffd700';
        this.ctx.shadowBlur = 4;
        this.ctx.fillRect(x + width/2 - 2, y - 8, 4, 8);
        this.ctx.shadowBlur = 0;
        
        // Power-up weapons
        if (powerUpActive) {
            // Side weapons
            this.ctx.fillStyle = '#ffd700';
            this.ctx.fillRect(x + 8, y - 6, 3, 6);
            this.ctx.fillRect(x + width - 11, y - 6, 3, 6);
            
            // Side weapon glow
            this.ctx.shadowColor = '#ffd700';
            this.ctx.shadowBlur = 4;
            this.ctx.fillRect(x + 8, y - 6, 3, 6);
            this.ctx.fillRect(x + width - 11, y - 6, 3, 6);
            this.ctx.shadowBlur = 0;
        }
    }

    // Draw power-up glow effect
    drawPowerUpGlow(x, y, width, height) {
        // Outer glow
        this.ctx.strokeStyle = '#ffd700';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(x - 3, y - 3, width + 6, height + 6);
        
        // Inner glow
        this.ctx.strokeStyle = '#ffaa00';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x - 1, y - 1, width + 2, height + 2);
        
        // Power-up particles
        this.addPowerUpParticles(x + width/2, y + height/2);
    }

    // Draw shield effect
    drawShield(x, y, width, height) {
        const time = Date.now() * 0.003;
        const shieldSize = Math.sin(time) * 3 + width;
        
        this.ctx.globalAlpha = 0.3;
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, shieldSize, 0, Math.PI * 2);
        this.ctx.stroke();
        
        this.ctx.globalAlpha = 0.1;
        this.ctx.fillStyle = '#00ffff';
        this.ctx.beginPath();
        this.ctx.arc(x, y, shieldSize, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.globalAlpha = 1;
    }

    // Add engine particle
    addEngineParticle(x, y) {
        this.engineParticles.push({
            x: x + (Math.random() - 0.5) * 4,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 3 + 2,
            life: 20,
            color: Math.random() > 0.5 ? '#ff4444' : '#ff8800',
            size: Math.random() * 2 + 1
        });
    }

    // Add power-up particles
    addPowerUpParticles(x, y) {
        const time = Date.now() * 0.005;
        
        for (let i = 0; i < 4; i++) {
            const angle = time + (i * Math.PI / 2);
            const radius = 25;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            
            this.ctx.globalAlpha = 0.6;
            this.ctx.fillStyle = '#ffd700';
            this.ctx.fillRect(px - 1, py - 1, 2, 2);
        }
        this.ctx.globalAlpha = 1;
    }

    // Update engine particles
    updateEngineParticles(x, y, width, height) {
        // Update existing particles
        for (let i = this.engineParticles.length - 1; i >= 0; i--) {
            const particle = this.engineParticles[i];
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;
            
            // Draw particle
            this.ctx.globalAlpha = particle.life / 20;
            this.ctx.fillStyle = particle.color;
            this.ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
            
            // Remove dead particles
            if (particle.life <= 0) {
                this.engineParticles.splice(i, 1);
            }
        }
        this.ctx.globalAlpha = 1;
    }

    // Create player explosion effect
    createExplosion(x, y) {
        // Multiple explosion layers
        for (let i = 0; i < 5; i++) {
            const layerSize = 30 * (1 - i * 0.2);
            const alpha = 1 - i * 0.2;
            
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = i === 0 ? '#ff4444' : i === 1 ? '#ffd700' : '#ff8800';
            this.ctx.beginPath();
            this.ctx.arc(x, y, layerSize, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        this.ctx.globalAlpha = 1;
    }
}

// Export for use in main game
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PlayerRenderer;
} 