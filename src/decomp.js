// JavaScript implementation of Eliza chatbot - Decomposition Classes
// Based on the Java version by Charles Hayden

/**
 * Eliza reassembly list.
 */
class ReasembList extends Array {
    /**
     * Add an element to the reassembly list.
     */
    add(reasmb) {
        this.push(reasmb);
    }

    /**
     * Print the reassembly list.
     */
    print(indent) {
        for (let i = 0; i < this.length; i++) {
            console.log(" ".repeat(indent) + "reasemb: " + this[i]);
        }
    }

    /**
     * Get element at index (Java Vector compatibility)
     */
    elementAt(i) {
        return this[i];
    }

    /**
     * Get size (Java Vector compatibility)
     */
    size() {
        return this.length;
    }
}

/**
 * Eliza decomposition rule
 */
class Decomp {
    /**
     * Initialize the decomp rule
     */
    constructor(pattern, mem, reasemb) {
        this.pattern = pattern;
        this.mem = mem;
        this.reasemb = reasemb;
        this.currReasmb = 100;
    }

    /**
     * Print out the decomp rule.
     */
    print(indent) {
        const m = this.mem ? "true" : "false";
        console.log(" ".repeat(indent) + "decomp: " + this.pattern + " " + m);
        this.reasemb.print(indent + 2);
    }

    /**
     * Get the pattern.
     */
    getPattern() {
        return this.pattern;
    }

    /**
     * Get the mem flag.
     */
    getMem() {
        return this.mem;
    }

    /**
     * Get the next reassembly rule.
     */
    nextRule() {
        if (this.reasemb.size() === 0) {
            return null;
        }
        return this.reasemb.elementAt(this.currReasmb);
    }

    /**
     * Step to the next reassembly rule.
     * If mem is true, pick a random rule.
     */
    stepRule() {
        const size = this.reasemb.size();
        if (this.mem) {
            this.currReasmb = Math.floor(Math.random() * size);
        }
        // Increment and make sure it is within range.
        this.currReasmb++;
        if (this.currReasmb >= size) this.currReasmb = 0;
    }

    /**
     * Get the reassembly list.
     */
    getReasemb() {
        return this.reasemb;
    }
}

/**
 * Eliza decomp list.
 * This stores all the decompositions of a single key.
 */
class DecompList extends Array {
    /**
     * Add another decomp rule to the list.
     */
    add(word, mem, reasemb) {
        this.push(new Decomp(word, mem, reasemb));
    }

    /**
     * Print the whole decomp list.
     */
    print(indent) {
        for (let i = 0; i < this.length; i++) {
            this[i].print(indent);
        }
    }

    /**
     * Get element at index (Java Vector compatibility)
     */
    elementAt(i) {
        return this[i];
    }

    /**
     * Get size (Java Vector compatibility)
     */
    size() {
        return this.length;
    }
}