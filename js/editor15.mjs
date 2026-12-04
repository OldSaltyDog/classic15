import GameGrid from "./gamegrid.mjs";

function updateData(data) {
    document.querySelector("#movecount-op").textContent = data.movecount;
    document.querySelector("#distance-op").textContent = data.distance;
//    document.querySelector("#allmoves-op").textContent = (data.movecount + data.distance);
    document.querySelector("#misplaced-op").textContent = data.misplaced;
    document.querySelector("#inversals-op").textContent = data.inversions;
}

function bindButtons() {
    document.querySelector('#resetgrid').addEventListener( "click", (e) => {
        e.preventDefault();
        const data = gamegrid.newGame([ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 ]);
        updateData(data);
    })

    document.querySelector('#savegame').addEventListener( "click", (e) => {
        e.preventDefault();
        const data = gamegrid.gameData;
        toList(data);
    }) 
    
    document.querySelector('#savelist').addEventListener( "click", (e) => {
        e.preventDefault();
        saveList();
    }) 
}

const toList = (data) => {
    data.gameId = (gamelist.length + 1)
    gamelist.push(data);
    addRow(data);
}

const addRow = (data) => {
    const gameRow = `
        <tr>
            <td>${data.gameId}</td>
            <td>${data.distance}</td>
            <td>${data.misplaced}</td>
            <td>${data.inversions}</td>
        </tr>`

    document.querySelector("#list-table").innerHTML += gameRow
}

const saveList = () => {
    const list = JSON.stringify(gamelist, null, 2);
    console.log(list)
}

const orderStack = [ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15 ];
const gamegrid = new GameGrid();
const gamelist = [];

document.addEventListener( "DOMContentLoaded", () => {
    
    gamegrid.grid.addEventListener( "tilemove", (ret) => {
        updateData(ret.detail);
    })
    bindButtons();
    updateData(gamegrid.newGame(orderStack));
})
