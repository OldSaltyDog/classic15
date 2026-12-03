import GameGrid from "./gamegrid.mjs";
import RanGen from "./rangen.mjs";
import {gamelist} from "../assets/gamefiles/gamelist.mjs";

function updateData(data) {
    document.querySelector("#inversals-op").textContent = data.inversions
    document.querySelector("#movecount-op").textContent = data.movecount
    document.querySelector("#minmoves-op").textContent = data.distance
    document.querySelector("#displaced-op").textContent = data.misplaced
}

function bindButtons() {
    document.querySelector('#restart').addEventListener( "click", (e) => {
        e.preventDefault();
        updateData(gamegrid.restart());
    })

    document.querySelector("#newgame").addEventListener('click', (e) => {
        e.preventDefault();
        const num = RanGen(gamelist.length - 1);
        const game = gamelist[num];
        const gamedata = gamegrid.newGame(game);
        console.log(gamedata);
        updateData(gamedata);
    })
}

const gamegrid = new GameGrid();
gamegrid.grid.addEventListener( "tilemove", (ret) => {
    updateData(ret.detail);
})

document.addEventListener( "DOMContentLoaded", () => {
    bindButtons();
})








