class Player {
    constructor(x, y, inputHandler) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 80;
        
        this.velocity = { x: 0, y: 0 };
        this.speed = 0.3; // pixels per ms
        this.jumpForce = -0.7;
        this.gravity = 0.002;
        
        this.input = inputHandler;
        this.isGrounded = false;
        
        this.hasSword = false;
        this.isAttacking = false;
        this.attackTimer = 0;
        this.attackCooldown = 500; // ms
        this.attackDuration = 150; // ms
        this.facingRight = true;
        
        // Setup sprite
        this.sprite = new Image();
        this.sprite.src = 'assets/images/player_ethan_idle.png';
        this.isReady = false;
        this.sprite.onload = () => { this.isReady = true; };
    }
    
    update(deltaTime, grounds) {
        this.handleInput(deltaTime);
        this.applyGravity(deltaTime);
        this.handleCollisions(grounds);
        this.updateAttack(deltaTime);
        
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
        
        // Keep within bounds
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > 800) this.x = 800 - this.width;
    }
    
    handleInput(deltaTime) {
        this.velocity.x = 0;
        
        if (this.input.isKeyPressed('KeyA') || this.input.isKeyPressed('ArrowLeft')) {
            this.velocity.x = -this.speed;
            this.facingRight = false;
        }
        if (this.input.isKeyPressed('KeyD') || this.input.isKeyPressed('ArrowRight')) {
            this.velocity.x = this.speed;
            this.facingRight = true;
        }
        
        if ((this.input.isKeyPressed('KeyW') || this.input.isKeyPressed('ArrowUp') || this.input.isKeyPressed('Space')) && this.isGrounded) {
            this.velocity.y = this.jumpForce;
            this.isGrounded = false;
        }
        
        // Attack input
        if (this.input.isKeyPressed('KeyJ') || this.input.isKeyPressed('KeyZ')) {
            this.attack();
        }
    }
    
    applyGravity(deltaTime) {
        if (!this.isGrounded) {
            this.velocity.y += this.gravity * deltaTime;
            if (this.velocity.y > 0.8) this.velocity.y = 0.8; // Terminal velocity
        }
    }
    
    handleCollisions(grounds) {
        this.isGrounded = false;
        for (let ground of grounds) {
            // Very simple AABB floor collision
            if (this.y + this.height <= ground.y + 15 && 
                this.y + this.height + this.velocity.y * 16 >= ground.y &&
                this.x + this.width > ground.x && 
                this.x < ground.x + ground.width) {
                
                this.y = ground.y - this.height;
                this.velocity.y = 0;
                this.isGrounded = true;
            }
        }
    }
    
    attack() {
        if (this.hasSword && !this.isAttacking && this.attackTimer <= 0) {
            this.isAttacking = true;
            this.attackTimer = this.attackCooldown;
        }
    }
    
    updateAttack(deltaTime) {
        if (this.attackTimer > 0) {
            this.attackTimer -= deltaTime;
        }
        if (this.isAttacking && this.attackCooldown - this.attackTimer > this.attackDuration) {
            this.isAttacking = false;
        }
    }
    
    getAttackHitbox() {
        if (!this.isAttacking) return null;
        return {
            x: this.facingRight ? this.x + this.width : this.x - 40,
            y: this.y + 20,
            width: 40,
            height: 40
        };
    }
    
    draw(ctx) {
        // Draw character
        if (this.isReady) {
            ctx.save();
            // Since sprite is full canvas, crop it down to a sensible aspect ratio.
            // Using placeholder logic if sprite fails to load decently.
            if (!this.facingRight) {
                ctx.scale(-1, 1);
                ctx.drawImage(this.sprite, -this.x - this.width - 20, this.y - 10, this.width + 40, this.height + 20); // slightly larger than hitbox
            } else {
                ctx.drawImage(this.sprite, this.x - 20, this.y - 10, this.width + 40, this.height + 20);
            }
            ctx.restore();
        } else {
            ctx.fillStyle = '#6b7280'; // Fallback color
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
        
        // Draw attack
        if (this.isAttacking) {
            let hitBox = this.getAttackHitbox();
            ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; // Slash effect
            ctx.fillRect(hitBox.x, hitBox.y, hitBox.width, hitBox.height);
        }
    }
}
