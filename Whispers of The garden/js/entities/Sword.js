class Sword {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;
        this.isPickedUp = false;
        this.floatY = 0;
        this.time = 0;
    }
    
    update(deltaTime, player) {
        if (this.isPickedUp) return;
        
        // Floating animation
        this.time += deltaTime * 0.005;
        this.floatY = Math.sin(this.time) * 5;
        
        // Check collision with player
        if (player.x < this.x + this.width &&
            player.x + player.width > this.x &&
            player.y < this.y + this.height + this.floatY &&
            player.y + player.height > this.y + this.floatY) {
            
            this.isPickedUp = true;
            player.hasSword = true;
        }
    }
    
    draw(ctx) {
        if (this.isPickedUp) return;
        
        // A mystical glowing sword representation
        ctx.fillStyle = '#60a5fa'; // Light blue glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#60a5fa';
        
        ctx.beginPath();
        // Desenha uma forma de espada simples
        ctx.rect(this.x + 10, this.y + this.floatY, 10, 40); // lâmina
        ctx.rect(this.x, this.y + this.floatY + 30, 30, 5); // guarda
        ctx.fill();
        
        ctx.shadowBlur = 0; // Reset
    }
}
