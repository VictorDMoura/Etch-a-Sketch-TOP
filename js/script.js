const gridContainer = document.getElementById('grid-container');
const gridSize = 16;
const totalSquares = gridSize * gridSize;

// Create 16x16 grid of squares
for (let i = 0; i < totalSquares; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    gridContainer.appendChild(square);
}

console.log(`Grid created: ${gridSize}x${gridSize} = ${totalSquares} squares`);