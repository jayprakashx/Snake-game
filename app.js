window.onload = function() {
    const board = document.querySelector('.board');
    const blockSize = 30;
    let cols = Math.floor(board.clientWidth / blockSize);
    let rows = Math.floor(board.clientHeight / blockSize);
    let totalBlocks = cols * rows;

    // 1. Factory Loop: Create the grid squares
    for (let i = 0; i < totalBlocks; i++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
    }
    
    const gridBlocks = document.querySelectorAll('.block');

    // 2. Snake Setup Data
    let snake = [
        { x: 10, y: 5 },
        { x: 9,  y: 5 },
        { x: 8,  y: 5 }
    ];

    // Starting direction: Moving Right
    let direction = { x: 1, y: 0 }; 

    // Food & Score Setup Data
    let food = { x: 5, y: 5 }; 
    let currentScore = 0;

    function generateFood() {
        food.x = Math.floor(Math.random() * cols);
        food.y = Math.floor(Math.random() * rows);
    }

    // 3. The Cleaning Function (Removes old green and red classes)
    function clearBoard() {
        gridBlocks.forEach(block => {
            block.classList.remove('snake-body', 'food');
        });
    }

    // 4. The Movement Function (Calculates coordinates + handles eating)
    function moveSnake() {
        // Create a new head position based on where the current head is + direction
        const newHead = { 
            x: snake[0].x + direction.x, 
            y: snake[0].y + direction.y 
        };

        

        function moveSnake() {

            const newHead = { 
                x: snake[0].x + direction.x, 
                y: snake[0].y + direction.y 
            };

            for (let i = 0; i < snake.length; i++) {
                if (newHead.x === snake[i].x && newHead.y === snake[i].y) {
                    alert('Game Over! You collided with yourself.');
                    location.reload(); // Restart the game
                    return; // Exit the function to prevent further execution
                }
            }
            
        }

        // Add the new head to the front of the array
        snake.unshift(newHead);

        // FIX: The eating check MUST live inside here where 'newHead' is defined!
        if (newHead.x === food.x && newHead.y === food.y) {
            generateFood(); // Move food to a new random location
            
            currentScore += 10;
            const scoreDisplay = document.getElementById('score');
            if (scoreDisplay) {
                scoreDisplay.innerText = currentScore;
            }
            // Notice: We don't pop the tail here, so the snake grows longer!
        } else {
            // No food eaten? Remove the tail segment to slide forward normally
            snake.pop();
        }

    }

    // 5. The Painting Function (Draws BOTH snake and food)
    function renderGame(){
        snake.forEach(segment => {
            let blockIndex = (segment.y * cols) + segment.x;
            if (gridBlocks[blockIndex]) {
                gridBlocks[blockIndex].classList.add('snake-body');
            }
        });

        let foodIndex = (food.y * cols) + food.x;
        if (gridBlocks[foodIndex]) {
            gridBlocks[foodIndex].classList.add('food');
        }
    }

    // 6. The Master Game Loop (Executes everything sequentially)
    function gameloop() {
        clearBoard();  
        moveSnake();   
        renderGame(); 
    }
    
    // Initial setups to get the arena ready
    generateFood();
    setInterval(gameloop, 200);

    // 7. Keyboard Input Controller
    window.addEventListener('keydown', event => {
        switch (event.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                if (direction.y !== 1) direction = { x: 0, y: -1 };
                break;
                
            case 'ArrowDown':
            case 's':
            case 'S':
                if (direction.y !== -1) direction = { x: 0, y: 1 };
                break;
                
            case 'ArrowLeft':
            case 'a':
            case 'A':
                if (direction.x !== 1) direction = { x: -1, y: 0 };
                break;
                
            case 'ArrowRight':
            case 'd':
            case 'D':
                if (direction.x !== -1) direction = { x: 1, y: 0 };
                break;
        }
    });

    
};