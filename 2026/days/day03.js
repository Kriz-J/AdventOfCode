const input = await Bun.file('..\\inputs\\day03.txt').text();
const trees = input.trim().split(/\r?\n/);

console.log(`The answer to puzzle 1 is: ${puzzle1(trees)}`);
console.log(`The answer to puzzle 2 is: ${puzzle2(trees)}`);

function puzzle1(trees) {   
    let totalSquares = 0;

    for (let i = 0; i < trees.length - 1; i++){
        for (let j = 0; j < trees[0].length - 1; j++) {
            if (trees[i][j] === '.') {
                continue;
            }
            
            totalSquares += findRightSquares(trees, i, j); 
        }   
    }

    return totalSquares;
}

function puzzle2(trees) {
    let totalSquares = 0;

    for (let i = 0; i < trees.length - 1; i++){
        for (let j = 0; j < trees[0].length - 1; j++) {
            if (trees[i][j] === '.') {
                continue;
            }
            
            totalSquares += findRightSquares(trees, i, j);
            totalSquares += findRotatedSquares(trees, i, j);
        }   
    }

    return totalSquares;
}

function findRightSquares(trees, i, j) {
    let foundSquares = 0;

    let offset = 1;
    while (j + offset < trees[0].length) { 
        if (trees[i][j + offset] === '.'){
            offset++;
            continue;
        }
        
        foundSquares += evaluateCandidateRightSquare(trees, i, j, offset++);
    }
    
    return foundSquares;
}

function evaluateCandidateRightSquare(trees, i, j, offset) {
    if (i + offset >= trees.length){
        return 0;
    }

    if (trees[i + offset][j] === '#' && trees[i + offset][j + offset] === '#'){
        return 1;
    }
    
    return 0;
}

function findRotatedSquares(trees, i, j) {
    let foundSquares = 0;

    let iOffset = 1;
    let jOffset = 1;

    while (i + iOffset < trees.length) {
        while (j + jOffset < trees[0].length) {

            const easternTree = trees[i + iOffset][j + jOffset];

            if (easternTree === '.') {
                jOffset++;
                continue;
            }

            foundSquares += evaluateCandidateRotatedSquare(trees, i, j, iOffset, jOffset++);
        }

        iOffset++;
        jOffset = 1;
    }

    return foundSquares;
}

function evaluateCandidateRotatedSquare(trees, i, j, iOffset, jOffset) {
    if (i + iOffset + jOffset >= trees.length || 
        j + jOffset - iOffset < 0 ||
        i + jOffset >= trees.length ||
        j - iOffset < 0) {
        return 0;    
    }

    const westernTree = trees[i + jOffset][j - iOffset];
    const southernTree = trees[i + iOffset + jOffset][j + jOffset - iOffset];

    if (southernTree === '#' && westernTree === '#') {
        return 1;
    }

    return 0;
}
