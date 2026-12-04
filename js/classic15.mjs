import GameGrid from "./gamegrid.mjs";
import RanGen from "./rangen.mjs";
import GameTimer from "./timer.mjs";
import {gamelist} from "../assets/gamefiles/gamelist.mjs";
import debugGames from "../assets/gamefiles/debugging.mjs";

function newGame() {
    const num = RanGen(debugGames.length - 1);
    const game = debugGames[num];
    const gamedata = gamegrid.newGame(game.stack);
    updateData(gamedata);
}

function updateData(data) {
//    document.querySelector("#stack-op").textContent = data.stack.join(",");
    document.querySelector("#inversals-op").textContent = data.inversions;
    document.querySelector("#movecount-op").textContent = data.movecount;
    document.querySelector("#minmoves-op").textContent = data.distance;
    document.querySelector("#allmoves-op").textContent = (data.movecount + data.distance);
    document.querySelector("#displaced-op").textContent = data.misplaced;

    if (data.distance === 0) {
        const gametime = gameTimer.stop();
        winModal.showModal();
    }
}

function resetTimer() {
    if (gameTimer.running) {
        gameTimer.stop();
        gameTimer.reset();
    }
}

function bindButtons() {
    document.querySelector('#restart').addEventListener( "click", (e) => {
        e.preventDefault();
        resetTimer();
        updateData(gamegrid.restart());
    })

    document.querySelector('#loadgame').addEventListener( "click", (e) => {
        e.preventDefault();
        const stack = [ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 ];
        resetTimer();
        updateData(gamegrid.newGame(stack));
    })

    document.querySelector("#newgame").addEventListener('click', (e) => {
        e.preventDefault();
        resetTimer();
        newGame();
    })

    document.querySelector("#close-win").addEventListener('click', (e) => {
        e.preventDefault();
        winModal.close();
    })
}

const winModal = document.querySelector("#gamewon-win");
const gameTimer = new GameTimer();
const gamegrid = new GameGrid();
gamegrid.grid.addEventListener( "tilemove", (ret) => {
    if (!gameTimer.running) {
        gameTimer.start();
    }
    updateData(ret.detail);
})

document.addEventListener( "DOMContentLoaded", () => {
    bindButtons();
    newGame();
})








