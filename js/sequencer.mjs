import GameGrid from "./gamegrid.mjs";
import gamelist from "./../assets/gamefiles/gamelist.json" with { type: "json" };

function updateData(data) {
    inversalsOp.textContent = data.inversions
    movecountOp.textContent = data.movecount
    distanceOp.textContent = data.minmoves
    misplacedOp.textContent = data.misplaced
}
const gamegrid = new GameGrid();
//document.querySelector('#tilesize-op').textContent = gamegrid.tileSize;

const btnNew = document.querySelector("#newgame");

const stackOp = document.querySelector("#startstack-op");
const solvableOp = document.querySelector("#solvable-op");
const inversalsOp = document.querySelector("#inversals-op");
const movecountOp = document.querySelector("#movecount-op");
const distanceOp = document.querySelector("#minmoves-op");
const misplacedOp = document.querySelector("#displaced-op");

btnNew.addEventListener('click', (e) => {

    e.preventDefault();
    const gamedata = gamegrid.newGame();
    stackOp.textContent = gamedata.stack;
    solvableOp.textContent = (gamedata.solvable === true) ? "True" : "False"
    updateData(gamedata);
})

gamegrid.grid.addEventListener( "tilemove", (ret) => {
    updateData(ret.detail);
})

const btnRestart = document.querySelector('#restart');
btnRestart.addEventListener( "click", (e) => {
    e.preventDefault();
    updateData(gamegrid.restart());
})

console.log(gamelist);