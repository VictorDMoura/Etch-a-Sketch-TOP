const gridContainer = document.getElementById('grid-container');
const resizeBtn = document.getElementById('resize-btn');
const clearBtn = document.getElementById('clear-btn');
let gridSize = 16;

// Generate random RGB color
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// Darken RGB color by a percentage (0-1)
function darkenColor(rgbString, darkenPercent) {
    // Parse rgb(r, g, b) format
    const match = rgbString.match(/\d+/g);
    if (!match) return rgbString;
    
    let r = parseInt(match[0]);
    let g = parseInt(match[1]);
    let b = parseInt(match[2]);
    
    // Darken by reducing each component
    r = Math.floor(r * (1 - darkenPercent));
    g = Math.floor(g * (1 - darkenPercent));
    b = Math.floor(b * (1 - darkenPercent));
    
    return `rgb(${r}, ${g}, ${b})`;
}

// Clear the grid (reset all squares)
function clearGrid() {
    const squares = gridContainer.querySelectorAll('.square');
    squares.forEach(square => {
        square.style.backgroundColor = 'white';
        square.dataset.interactions = 0;
    });
    console.log('Grid cleared');
}

function createGrid(size) {
    // Clear existing grid
    gridContainer.innerHTML = '';
    
    // Update grid size and CSS variable
    gridSize = size;
    const containerSize = gridContainer.offsetWidth;
    const squareSize = 100 / size;
    
    // Create squares
    const totalSquares = size * size;
    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        square.style.flex = `1 1 calc(100% / ${size})`;
        
        // Initialize interaction count for darkening effect
        square.dataset.interactions = 0;
        
        // Add hover effect event listeners
        square.addEventListener('mouseover', function() {
            const interactions = parseInt(this.dataset.interactions);
            
            // Generate random color
            let color = getRandomColor();
            
            // Apply progressive darkening (10% per interaction, 10 interactions = fully black)
            const darkenLevel = interactions * 0.1;
            color = darkenColor(color, darkenLevel);
            
            // Apply the color
            this.style.backgroundColor = color;
            
            // Increment interaction counter
            this.dataset.interactions = interactions + 1;
        });
        
        gridContainer.appendChild(square);
    }
    
    console.log(`Grid created: ${size}x${size} = ${totalSquares} squares`);
}

// Add click handler to button
resizeBtn.addEventListener('click', function() {
    let userInput = prompt('Enter number of squares per side (max 100):', '16');
    
    // Check if user canceled
    if (userInput === null) {
        return;
    }
    
    // Convert to number and validate
    let newSize = parseInt(userInput);
    
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        alert('Please enter a number between 1 and 100.');
        return;
    }
    
    createGrid(newSize);
});

// Add click handler to clear button
clearBtn.addEventListener('click', clearGrid);

// Initialize with default 16x16 grid
createGrid(gridSize);