// JavaScript implementation of Eliza chatbot - Memory Class
// Based on the Java version by Charles Hayden

/**
 * Eliza memory class
 */
class Mem {
    constructor() {
        this.memMax = 20;
        this.memory = new Array(this.memMax);
        this.memTop = 0;
    }

    save(str) {
        if (this.memTop < this.memMax) {
            this.memory[this.memTop++] = str;
        }
    }

    get() {
        if (this.memTop === 0) return null;
        const m = this.memory[0];
        for (let i = 0; i < this.memTop - 1; i++) {
            this.memory[i] = this.memory[i + 1];
        }
        this.memTop--;
        return m;
    }
}