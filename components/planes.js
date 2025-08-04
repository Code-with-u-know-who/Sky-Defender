// Plane Component - Enhanced Visuals
class PlaneRenderer {
    constructor(ctx) {
        this.ctx = ctx;
        this.planeTypes = {
            fighter: {
                color: '#ff4444',
                accent: '#ff6666',
                size: { width: 60, height: 35 },
                pattern: 'fighter'
            },
            bomber: {
                color: '#8b0000',
                accent: '#dc143c',
                size: { width: 70, height: 40 },
                pattern: 'bomber'
            },
            interceptor: {
                color: '#ff6b35',
                accent: '#ff8c42',
                size: { width: 50, height: 30 },
                pattern: 'interceptor'
            }
        };
    }

    // Draw fighter plane with sleek design
    drawFighter(plane) {
        const { x, y, width, height } = plane;
        
        // Main body with gradient
        const gradient = this.ctx.createLinearGradient(x, y, x, y + height);
        gradient.addColorStop(0, '#ff4444');
        gradient.addColorStop(0.5, '#ff6666');
        gradient.addColorStop(1, '#cc3333');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 5, y + 8, width - 10, height - 16);
        
        // Cockpit
        this.ctx.fillStyle = '#00ffff';
        this.ctx.fillRect(x + 15, y + 5, 12, 8);
        
        // Wings
        this.ctx.fillStyle = '#ff6666';
        this.ctx.fillRect(x + 8, y + 12, 8, 4);
        this.ctx.fillRect(x + width - 16, y + 12, 8, 4);
        
        // Engine exhaust
        this.ctx.fillStyle = '#ff8800';
        this.ctx.fillRect(x + 10, y + height - 3, 6, 3);
        this.ctx.fillRect(x + width - 16, y + height - 3, 6, 3);
        
        // Glow effect
        this.ctx.shadowColor = '#ff4444';
        this.ctx.shadowBlur = 8;
        this.ctx.fillRect(x + 5, y + 8, width - 10, height - 16);
        this.ctx.shadowBlur = 0;
        
        // Details
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(x + 12, y + 10, 4, 2);
        this.ctx.fillRect(x + width - 16, y + 10, 4, 2);
    }

    // Draw bomber plane with heavy design
    drawBomber(plane) {
        const { x, y, width, height } = plane;
        
        // Main body with metallic look
        const gradient = this.ctx.createLinearGradient(x, y, x, y + height);
        gradient.addColorStop(0, '#8b0000');
        gradient.addColorStop(0.3, '#dc143c');
        gradient.addColorStop(0.7, '#b22222');
        gradient.addColorStop(1, '#8b0000');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 8, y + 5, width - 16, height - 10);
        
        // Bomb bay
        this.ctx.fillStyle = '#333333';
        this.ctx.fillRect(x + 15, y + height - 8, 20, 6);
        
        // Cockpit
        this.ctx.fillStyle = '#00ffff';
        this.ctx.fillRect(x + 20, y + 3, 10, 6);
        
        // Wings
        this.ctx.fillStyle = '#dc143c';
        this.ctx.fillRect(x + 5, y + 10, 12, 6);
        this.ctx.fillRect(x + width - 17, y + 10, 12, 6);
        
        // Engine exhaust
        this.ctx.fillStyle = '#ff6600';
        this.ctx.fillRect(x + 12, y + height - 4, 8, 4);
        this.ctx.fillRect(x + width - 20, y + height - 4, 8, 4);
        
        // Glow effect
        this.ctx.shadowColor = '#dc143c';
        this.ctx.shadowBlur = 10;
        this.ctx.fillRect(x + 8, y + 5, width - 16, height - 10);
        this.ctx.shadowBlur = 0;
        
        // Health bar for bombers
        if (plane.health < 2) {
            this.ctx.fillStyle = '#ff0000';
            this.ctx.fillRect(x, y - 8, (width * plane.health) / 2, 4);
            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(x, y - 8, width, 4);
        }
    }

    // Draw interceptor with fast design
    drawInterceptor(plane) {
        const { x, y, width, height } = plane;
        
        // Main body with sleek gradient
        const gradient = this.ctx.createLinearGradient(x, y, x, y + height);
        gradient.addColorStop(0, '#ff6b35');
        gradient.addColorStop(0.5, '#ff8c42');
        gradient.addColorStop(1, '#e55a2b');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(x + 3, y + 6, width - 6, height - 12);
        
        // Sharp nose
        this.ctx.fillStyle = '#ff8c42';
        this.ctx.beginPath();
        this.ctx.moveTo(x + width, y + height / 2);
        this.ctx.lineTo(x + width - 8, y + 8);
        this.ctx.lineTo(x + width - 8, y + height - 8);
        this.ctx.closePath();
        this.ctx.fill();
        
        // Cockpit
        this.ctx.fillStyle = '#00ffff';
        this.ctx.fillRect(x + 8, y + 4, 8, 6);
        
        // Wings
        this.ctx.fillStyle = '#ff8c42';
        this.ctx.fillRect(x + 5, y + 10, 6, 3);
        this.ctx.fillRect(x + width - 11, y + 10, 6, 3);
        
        // Engine trails
        this.ctx.fillStyle = '#ffaa00';
        this.ctx.fillRect(x + 6, y + height - 2, 4, 2);
        this.ctx.fillRect(x + width - 10, y + height - 2, 4, 2);
        
        // Glow effect
        this.ctx.shadowColor = '#ff6b35';
        this.ctx.shadowBlur = 6;
        this.ctx.fillRect(x + 3, y + 6, width - 6, height - 12);
        this.ctx.shadowBlur = 0;
    }

    // Main draw method
    draw(plane) {
        const planeType = plane.type || 'fighter';
        const config = this.planeTypes[planeType];
        
        if (!config) return;
        
        // Apply plane type size
        plane.width = config.size.width;
        plane.height = config.size.height;
        
        switch (planeType) {
            case 'fighter':
                this.drawFighter(plane);
                break;
            case 'bomber':
                this.drawBomber(plane);
                break;
            case 'interceptor':
                this.drawInterceptor(plane);
                break;
        }
        
        // Add motion blur effect
        this.addMotionBlur(plane);
    }

    // Add motion blur effect
    addMotionBlur(plane) {
        const { x, y, width, height } = plane;
        const speed = Math.abs(plane.speed);
        
        if (speed > 2) {
            this.ctx.globalAlpha = 0.3;
            this.ctx.fillStyle = plane.type === 'bomber' ? '#dc143c' : '#ff4444';
            
            // Motion blur based on direction
            if (plane.direction > 0) {
                this.ctx.fillRect(x - speed * 2, y, speed * 2, height);
            } else {
                this.ctx.fillRect(x + width, y, speed * 2, height);
            }
            
            this.ctx.globalAlpha = 1;
        }
    }

    // Create explosion effect
    createExplosion(x, y, size = 25) {
        // Multiple explosion layers
        for (let i = 0; i < 3; i++) {
            const layerSize = size * (1 - i * 0.3);
            const alpha = 1 - i * 0.3;
            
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
    module.exports = PlaneRenderer;
} 