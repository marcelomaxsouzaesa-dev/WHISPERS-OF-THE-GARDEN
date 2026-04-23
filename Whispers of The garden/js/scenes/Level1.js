class Level1 {
    constructor(canvas, input) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        this.input = input;
        
        // Setup initial entities
        this.player = new Player(100, 300, input);
        this.sword = new Sword(300, 440);
        this.boss = new Boss(600, 340);
        
        this.grounds = [
            { x: 0, y: 480, width: 800, height: 120 }
        ];
        
        this.bgReady = false;
        this.bg = new Image();
        this.bg.src = 'assets/images/bg_level1.png';
        this.bg.onload = () => { this.bgReady = true; };
    }
    
    update(deltaTime) {
        this.player.update(deltaTime, this.grounds);
        this.sword.update(deltaTime, this.player);
        this.boss.update(deltaTime, this.player);
    }
    
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background
        if (this.bgReady) {
            this.ctx.drawImage(this.bg, 0, 0, this.canvas.width, this.canvas.height);
        } else {
            this.ctx.fillStyle = '#0c0b11';
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
        
        // Draw grounds over the background
        for (let g of this.grounds) {
            // Draw dark base
            this.ctx.fillStyle = '#11131a';
            this.ctx.fillRect(g.x, g.y, g.width, g.height);
            
            // Draw stone bricks pattern procedurally
            this.ctx.fillStyle = '#1a1d26';
            this.ctx.strokeStyle = '#0d0f14';
            this.ctx.lineWidth = 2;
            const brickWidth = 40;
            const brickHeight = 20;
            
            for (let y = g.y + 10; y < g.y + g.height; y += brickHeight) {
                // Offset every other row
                let offset = (Math.floor((y - g.y) / brickHeight) % 2 === 0) ? 0 : brickWidth / 2;
                for (let x = g.x - offset; x < g.x + g.width; x += brickWidth) {
                    this.ctx.fillRect(x, y, brickWidth, brickHeight);
                    this.ctx.strokeRect(x, y, brickWidth, brickHeight);
                }
            }
            
            // Draw a subtle dark green moss top
            this.ctx.fillStyle = '#1e3822';
            this.ctx.fillRect(g.x, g.y, g.width, 15);
            
            // Draw some floating particles/vines from the ground (grass blades)
            this.ctx.fillStyle = '#2d5432';
            for (let i = 0; i < g.width; i += 15) {
                let bladeHeight = 5 + Math.random() * 10;
                this.ctx.fillRect(g.x + i, g.y - bladeHeight, 3, bladeHeight);
            }
        }
        
        // Draw interactables UI text
        if (!this.player.hasSword) {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            this.ctx.font = '16px monospace';
            this.ctx.fillText("WASD to Move. Find the lost weapon...", 20, 40);
        } else {
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
            this.ctx.font = '16px monospace';
            this.ctx.fillText("Press Z or J to strike.", 20, 40);
        }
        
        if (this.boss.isDead) {
            this.ctx.fillStyle = '#fbbf24';
            this.ctx.font = 'bold 30px monospace';
            this.ctx.textAlign = 'center';
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = '#fbbf24';
            this.ctx.fillText("Guardian Defeated. Memory Recovered.", this.canvas.width / 2, 200);
            this.ctx.textAlign = 'left';
            this.ctx.shadowBlur = 0;
        }
        
        // Draw Entities
        this.sword.draw(this.ctx);
        this.boss.draw(this.ctx);
        this.player.draw(this.ctx);
    }
}
