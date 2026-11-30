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
        minmoves: moves,
        misplaced: oop
    }
}

export { startStack, slotData, slotDistance, getInversions, getTileData }