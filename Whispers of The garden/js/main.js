window.onload = () => {
    const canvas = document.getElementById('gameCanvas');
    const input = new InputHandler();
    
    const level1 = new Level1(canvas, input);
    
    // Core GameLoop instatiation injected with scene update/draw
    const game = new GameLoop(
        (deltaTime) => {
            level1.update(deltaTime);
        },
        () => {
            level1.draw();
        }
    );
    
    game.start();
};
