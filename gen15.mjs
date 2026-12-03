import { parseArgs } from 'node:util';
import { flatEqual } from './js/arrays.mjs';
import { startStack, buildGame } from "./js/helpers.mjs";

function checkStack(stack, arr) {
    return (arr.filter( item => flatEqual(item, stack)).length > 1);
}
const args = process.argv.slice(2);
const [command, target] = args;

const listCount = parseInt(command);
const list = []

for (let i = 0; i < listCount; i++) {
    const newStack = startStack();
    if (!checkStack(newStack, list)) {
        list.push(newStack);
//        const game = buildGame(newStack);
//        if (game !== undefined) {
//            list.push(game);
//        }
    }
}

console.log(list);