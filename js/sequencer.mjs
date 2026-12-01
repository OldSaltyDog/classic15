import GameGrid from "./gamegrid.mjs";
import RanGen from "./rangen.mjs";
import gamelist from "./../assets/gamefiles/gamelist.json" with { type: "json" };

function updateData(data) {
    document.querySelector("#inversals-op").textContent = data.inversions
    document.querySelector("#movecount-op").textContent = data.movecount
    document.querySelector("#minmoves-op").textContent = data.minmoves
    document.querySelector("#displaced-op").textContent = data.misplaced
}

function bindButtons() {
    document.querySelector("#newgame").addEventListener('click', (e) => {
        e.preventDefault();
        const num = RanGen()

        const gamedata = gamegrid.newGame();
        updateData(gamedata);
    })

    document.querySelector('#restart').addEventListener( "click", (e) => {
        e.preventDefault();
        updateData(gamegrid.restart());
    })

    document.querySelector("#newgame").addEventListener('click', (e) => {
        e.preventDefault();
        const num = RanGen()

        const gamedata = gamegrid.newGame();
        updateData(gamedata);
    })
}


document.addEventListener( "DOMContentLoaded", () => {
    
    const gamesList = JSON.parse(gamelist)
    console.log(gamesList)
})





const gamegrid = new GameGrid();
gamegrid.grid.addEventListener( "tilemove", (ret) => {
    updateData(ret.detail);
})

