import GameGrid from "./gamegrid.mjs";
import RanGen from "./rangen.mjs";
import {gamelist} from "../assets/gamefiles/gamelist.mjs";

function updateData(data) {
    document.querySelector("#inversals-op").textContent = data.inversions
    document.querySelector("#movecount-op").textContent = data.movecount
    document.querySelector("#minmoves-op").textContent = data.distance
    document.querySelector("#displaced-op").textContent = data.misplaced

    if (data.distance === 0) {
        document.querySelector("#status-op").textContent = "You Win!"
    }
}

function bindButtons() {
    document.querySelector('#restart').addEventListener( "click", (e) => {
        e.preventDefault();
        updateData(gamegrid.restart());
    })

    document.querySelector('#loadgame').addEventListener( "click", (e) => {
        e.preventDefault();
        const stack = [ 0,1,2,3,4,5,6,7,8,9,10,15,12,13,14,11 ];
        gamegrid.loadGame(stack);
        updateData(gamegrid.newGame(stack));
    })

    document.querySelector("#newgame").addEventListener('click', (e) => {
        e.preventDefault();
        const num = RanGen(gamelist.length - 1);
        const game = gamelist[num];
        const gamedata = gamegrid.newGame(game);
        updateData(gamedata);
        console.log(gamedata)
    })
}

const gamegrid = new GameGrid();
gamegrid.grid.addEventListener( "tilemove", (ret) => {
    updateData(ret.detail);
})

document.addEventListener( "DOMContentLoaded", () => {
    bindButtons();
})








