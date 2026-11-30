const deepEqual = (a, b) => {
    if (a === b) return true;

    if (typeof a !== 'object' || a === null || typeof b !== 'object' || b === null) {
        return false;
    }

    if (Array.isArray(a) !== Array.isArray(b)) return false;

    const keysA = Object.keys(a);
    const keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;

    return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}

const flatEqual = (a, b) => {
    return ((a.length === b.length) && (a.every((val, index) => val === b[index])));
}

export { deepEqual, flatEqual };