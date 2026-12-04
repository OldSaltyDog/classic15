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
    #boardSet

    constructor() {
        this.#setGrid();
        this.#addTiles();
        this.#boardSet = new Set();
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
//            this.#tiles[i].toSlot(i);
            this.#tiles[i].tileUI.addEventListener( "tileclick", (e) => {
                e.stopPropagation();
                this.#moveTile(i);
            })
        }

        this.#addFloater();
    }

    #addFloater() {
        const floater = new GameTile(15, this.#tilesize)
        floater.label = "*";
        floater.homeslot = 15;
        floater.isFloater = true;
        this.#tiles.push(floater);

        this.#floater = floater;
    }

    #applyMove() {

    }

    #moveTile(tileid) {
        const floatSlot = this.#floater.currslot
        const tile = this.#tiles[tileid];
        const tileSlot = tile.currslot;
        if ( slotDistance(tileSlot, floatSlot) === 1 ) {
            tile.toSlot(floatSlot);
            this.#floater.toSlot(tileSlot);
            const ret = {
                movecount: ++this.#movecount,
                distance: this.#distance(),
                inversions: this.#getInversions(),
                misplaced: this.#misplaced()
            }

            const event = new CustomEvent("tilemove", { detail: ret } );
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

    #openTiles() {
        const floater = this.#floater.currslot;
        return this.#tiles
            .filter( tile => slotDistance(floater, tile.currslot) === 1)
            .map( tile => tile.id );
    }

    #gamestart() {
        return this.gameData;
    }

    #currBoard() {
        const tiles = [...this.#tiles]
            .sort( (a, b) => a.currslot - b.currslot )
            .map( (tile) => tile.id )

        return tiles;
    }

    #setBoard() {
        this.#movecount = 0;

        for (let i = 0; i < this.#tiles.length; i++) {
            this.#tiles[i].startslot = this.#startorder[i];
        }
    }

    get grid() {
        return this.#grid
    }

    get tileSize() {
        return this.#tilesize;
    }

    get gameData() {
        return {
            stack: this.#currBoard(),
            inversions: this.#getInversions(),
            misplaced: this.#misplaced(),
            distance: this.#distance(),
            movecount: this.#movecount
        }
    }

    newGame(data) {
        this.#startorder = data;
        this.#setBoard();
        return this.#gamestart();
    }

    restart() {
        this.#setBoard();
        return this.#gamestart();
    }

    ordered() {
        this.#tiles.map( tile => tile.toHome() );
        this.#startorder = [ 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
        this.#movecount = 0;
        return this.#gamestart();
    }
}

