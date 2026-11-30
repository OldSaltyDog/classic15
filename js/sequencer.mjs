import GameGrid from "./gamegrid.mjs";

function updateData(data) {
    inversalsOp.textContent = data.inversions
    movecountOp.textContent = data.movecount
    minmovesOp.textContent = data.minmoves
    displacedOp.textContent = data.misplaced
}
const gamegrid = new GameGrid();
//document.querySelector('#tilesize-op').textContent = gamegrid.tileSize;

const btnNew = document.querySelector("#newgame");

const stackOp = document.querySelector("#startstack-op");
const solvableOp = document.querySelector("#solvable-op");
const inversalsOp = document.querySelector("#inversals-op");
const movecountOp = document.querySelector("#movecount-op");
const minmovesOp = document.querySelector("#minmoves-op");
const displacedOp = document.querySelector("#displaced-op");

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