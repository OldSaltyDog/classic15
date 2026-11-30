const startStack = () => {
    const stack = [...Array(16).keys()];
    for (let i = stack.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        // Swap elements stack[i] and stack[j] using destructuring
        [stack[i], stack[j]] = [stack[j], stack[i]];
    }
    return stack;
}

const slotData = (slotid, size) => {
    const row = parseInt(slotid % 4)
    const col = parseInt(slotid / 4)

    const slotdata = {
        id: slotid,
        grid: {
            row: row,
            col: col
        },
        pos: {
            x: `${col * size}px`,
            y: `${row * size}px`
        }
    }

    return slotdata
}

const slotDistance = (s1, s2) => {
    const slotFrom = { 
        x: s1 % 4, 
        y: parseInt(s1 / 4)
    };

    const slotTo = { 
        x: s2 % 4, 
        y: parseInt(s2 / 4)
    };

    return Math.abs(slotFrom.x - slotTo.x) + Math.abs(slotFrom.y - slotTo.y);
} 

const getInversions = (arr) => {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                count++;
            }
        }
    }
    
    return count;
}

const getTileData = (arr) => {
    let moves = 0;
    let oop = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 15) {
            const dist = slotDistance(arr[i], i);
            moves += dist

            if (dist > 0) {
                oop++
            }
        }
    }

    return {
        distance: moves,
        misplaced: oop
    }
}

const isSolvable = (arr, inv) => {
    const floatRow = (4 - Math.floor( arr.indexOf(15) / 4)) - 1;
    return ((inv + floatRow) % 2 === 0);
}

const buildGame = (stack) => {

    const inverts = getInversions(stack.filter( item => item < 15));
    
    if (isSolvable(stack, inverts)) {
        const tiledata = getTileData(stack);
        const gamedata = {
            startstack: stack,
            inversions: inverts,
            misplaced: tiledata.misplaced,
            distance: tiledata.distance
        }

        return gamedata;
    }
    
    // Return undefined
    return;

}

export { startStack, slotData, slotDistance, getInversions, getTileData, isSolvable, buildGame }