class GameLoop {
    constructor(update, draw) {
        this.update = update;
        this.draw = draw;
        
        this.lastTime = 0;
        this.deltaTime = 0;
        this.isRunning = false;
        
        this.loop = this.loop.bind(this);
    }
    
    start() {
        this.isRunning = true;
        requestAnimationFrame(this.loop);
    }
    
    stop() {
        this.isRunning = false;
    }
    
    loop(timestamp) {
        if (!this.isRunning) return;
        
        this.deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        
        // Prevent huge jumps if the user leaves the tab
        if (this.deltaTime > 100) this.deltaTime = 100;
        
        this.update(this.deltaTime);
        this.draw();
        
        requestAnimationFrame(this.loop);
    }
}
