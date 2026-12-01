import GameTile from "./gametile.mjs";
import { startStack, slotDistance, getInversions, getTileData } from "./helpers.mjs";

export default class GameGrid {

    #grid
    #gridbox
    #tiles
    #floater
    #tilesize
    #startorder
    #movecount

    constructor() {
        this.#setGrid();
        this.#addTiles();
    }

    #setGrid() {
        this.#grid = document.querySelector('#gamegrid');
        this.#gridbox = this.#grid.getBoundingClientRect();
        this.#tilesize = (this.#gridbox.width / 4); 
    }

    #addTiles() {
        this.#tiles = [...Array(15).keys()];
        const ts = this.#tilesize
        for (let i = 0; i < this.#tiles.length; i++) {
            this.#tiles[i] = new GameTile(i, ts);
            this.#tiles[i].label = i + 1;
            this.#tiles[i].homeslot = i;
            this.#tiles[i].toSlot(i);
            this.#tiles[i].tileUI.addEventListener( "tileclick", (e) => {
                e.stopPropagation();
                const tileId = parseInt(e.target.id.match(/\d+/g))
                this.#moveTile(e.detail);
            })
        }

        this.#addFloater();
    }

    #addFloater() {
        const floater = new GameTile(15, this.#tilesize)
        floater.label = " ";
        floater.isFloater = true;
        floater.toSlot(15);
        this.#tiles.push(floater);

        this.#floater = floater;
    }

    #moveTile(movedata) {
        const floatSlot = this.#floater.currslot
        const tileSlot = movedata.currslot
        const counts = getTileData(this.#tiles.map( tile => tile.id));
        if ( slotDistance(tileSlot, floatSlot) === 1 ) {
            this.#tiles[movedata.tileid].toSlot(floatSlot)
            this.#floater.toSlot(tileSlot)

            movedata.movecount = ++this.#movecount;
            movedata.inversions = this.#getInversions();
            movedata.minmoves = this.#distance();
            movedata.misplaced = this.#misplaced();

            const event = new CustomEvent("tilemove", { detail: movedata } )
            this.#grid.dispatchEvent(event)
        }
    }

    #getInversions() {
        const arr = this.#tiles
            .filter( tile => tile.tileUI.id !== "floater")
            .map( tile => tile.currslot )

        return getInversions(arr)
    }

    #distance() {
        return this.#tiles
            .filter( tile => tile.tileUI.id !== "floater")
            .map( tile => tile.distance )
            .reduce( (sum, distance) => sum + distance )
    }

    #misplaced() {
        const oop = this.#tiles
            .filter( tile => tile.tileUI.id !== "floater")
            .filter( tile => tile.distance > 0)

        return oop.length
    }

    #gamestart() {
        const inversions = this.#getInversions();
        const floaterRow = (4 - Math.floor(this.#floater.currslot / 4)) - 1;
        const isSolvable = (inversions + floaterRow) % 2 === 0;
        const startslots = this.#tiles
            .sort( (a,b) => a.currslot - b.currslot)
            .map( tile => tile.id)
        const counts = getTileData(this.#tiles.map( tile => tile.id))
        
        return {
            solvable: isSolvable,
            stack: startslots,
            inversions: inversions,
            misplaced: counts.misplaced,
            distance: counts.distance,
            movecount: this.#movecount
        }
    }

    #setBoard() {
        if (!this.#startorder)
            this.#startorder = startStack();

        this.#movecount = 0;

        for (let i = 0; i < this.#tiles.length; i++) {
            this.#tiles[i].startslot = this.#startorder[i];
        }
    }

    #oopTiles() {
        return this.#tiles.filter( tile => tile.distance > 0 ).length;
    }

    get grid() {
        return this.#grid
    }

    get tileSize() {
        return this.#tilesize;
    }

    newGame(data) {
        const gameCount = gamelist
        this.#startorder = startStack();
        this.#setBoard();
        return this.#gamestart()
    }

    loadGame(data) {

    }

    restart() {
        this.#setBoard();
        return this.#gamestart()
    }
}