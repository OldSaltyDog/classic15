export default class GameTimer {

    #display
    #startTime;
    #stopTime;
    #timer;

    constructor() {
        this.#display = document.querySelector("#timer-ui");
    }

    #formatTime(ms) {
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const milliseconds = ms % 1000;
        const pad = (num) => String(num).padStart(2, "0");

        return `${pad(minutes)}:${pad(seconds)}.${String(milliseconds).padStart(3, "0")}`;
    }

    #clear() {
        if (this.#timer != null) {
            clearInterval(this.#timer);
            this.#timer = null;
        }

        this.#display.textContent = "00:00.000";
    }

    start() {
        this.#startTime = Date.now();
        this.#timer = setInterval(() => {
            this.#display.textContent = this.#formatTime(Date.now() - this.#startTime);
        }, 1);
    }

    stop() {
        this.#stopTime = Date.now();
        this.#clear();
        const elapsed = this.#stopTime - this.#startTime;
        return this.#formatTime(elapsed);
    }

    reset() {

    }

    get running() {
        return this.#timer != null;
    }
}