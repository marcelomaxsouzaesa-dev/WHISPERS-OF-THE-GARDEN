class Boss {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 120;
        this.height = 140;
        
        this.hp = 5;
        this.isDead = false;
        this.hitColorTimer = 0;
    }
    
    update(deltaTime, player) {
        if (this.isDead) return;
        
        if (this.hitColorTimer > 0) {
            this.hitColorTimer -= deltaTime;
        }
        
        // Received Attack Logic
        if (player.isAttacking) {
            let hitbox = player.getAttackHitbox();
            if (hitbox) {
                // Check AABB collision between attack hitbox and boss
                if (hitbox.x < this.x + this.width &&
                    hitbox.x + hitbox.width > this.x &&
                    hitbox.y < this.y + this.height &&
                    hitbox.y + hitbox.height > this.y) {
                    
                    // We need to only take damage once per attack trigger
                    if (this.hitColorTimer <= 0) {
                        this.takeDamage();
                    }
                }
            }
        }
    }
    
    takeDamage() {
        this.hp -= 1;
        this.hitColorTimer = 300; // Flashes red for 300ms
        if (this.hp <= 0) {
            this.isDead = true;
        }
    }
    
    draw(ctx) {
        if (this.isDead) return;
        
        let hitColor = this.hitColorTimer > 0 ? '#ef4444' : null;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // Roots (Background)
        ctx.strokeStyle = hitColor || '#064e3b'; // dark green roots
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(20, 80);
        ctx.quadraticCurveTo(0, 120, -10, 140);
        ctx.moveTo(100, 80);
        ctx.quadraticCurveTo(120, 120, 130, 140);
        ctx.moveTo(60, 30);
        ctx.quadraticCurveTo(40, -10, 20, -30);
        ctx.stroke();

        // Main Body (Stone structure)
        ctx.fillStyle = hitColor || '#374151'; // Darker stone
        ctx.beginPath();
        ctx.ellipse(60, 90, 55, 50, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = hitColor || '#4b5563'; // Lighter stone header
        ctx.beginPath();
        ctx.ellipse(60, 50, 45, 45, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Glowing Magical Flowers/Crystals on Boss
        ctx.fillStyle = hitColor || '#8b5cf6'; // Purple magical stones
        ctx.shadowBlur = 10;
        ctx.shadowColor = hitColor || '#8b5cf6';
        ctx.beginPath();
        ctx.arc(80, 20, 6, 0, Math.PI * 2);
        ctx.arc(30, 90, 8, 0, Math.PI * 2);
        ctx.arc(90, 110, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // Glowing Eyes
        ctx.fillStyle = '#fbbf24'; // Yellow eyes
        ctx.shadowColor = '#fbbf24';
        ctx.beginPath();
        ctx.arc(45, 50, 6, 0, Math.PI * 2);
        ctx.arc(75, 50, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
        
        // Draw HP Bar
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(this.x, this.y - 20, this.width, 10);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(this.x, this.y - 20, (this.width / 5) * this.hp, 10);
    }
}
