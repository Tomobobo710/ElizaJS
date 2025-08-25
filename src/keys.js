// JavaScript implementation of Eliza chatbot - Key Classes
// Based on the Java version by Charles Hayden

/**
 * Eliza key.
 * A key has the key itself, a rank, and a list of decomposition rules.
 */
class Key {
    /**
     * Initialize the key.
     */
    constructor(key, rank, decomp) {
        this.keyValue = key;
        this.rank = rank;
        this.decompList = decomp;
    }

    /**
     * Another initialization for gotoKey.
     */
    static create() {
        return new Key(null, 0, null);
    }

    copy(k) {
        this.keyValue = k.key();
        this.rank = k.rankValue();
        this.decompList = k.decompList;
    }

    /**
     * Print the key and all under it.
     */
    print(indent) {
        console.log(" ".repeat(indent) + "key: " + this.keyValue + " " + this.rank);
        this.decompList.print(indent + 2);
    }

    /**
     * Print the key and rank only, not the rest.
     */
    printKey(indent) {
        console.log(" ".repeat(indent) + "key: " + this.keyValue + " " + this.rank);
    }

    /**
     * Get the key value.
     */
    key() {
        return this.keyValue;
    }

    /**
     * Get the rank.
     */
    rankValue() {
        return this.rank;
    }

    /**
     * Get the decomposition list.
     */
    decompList() {
        return this.decompList;
    }
}

/**
 * Eliza key list.
 * This stores all the keys.
 */
class KeyList extends Array {
    /**
     * Add a new key.
     */
    add(key, rank, decomp) {
        const newKey = new Key(key, rank, decomp);
        console.log('Created key:', key, 'methods:', Object.getOwnPropertyNames(newKey));
        this.push(newKey);
    }

    /**
     * Print all the keys.
     */
    print(indent) {
        for (let i = 0; i < this.length; i++) {
            this[i].print(indent);
        }
    }

    /**
     * Search the key list for a given key.
     * Return the Key if found, else null.
     */
    getKey(s) {
        for (let i = 0; i < this.length; i++) {
            if (s === this[i].key()) {
                console.log('Retrieved key:', s, 'methods:', Object.getOwnPropertyNames(this[i]));
                return this[i];
            }
        }
        return null;
    }

    /**
     * Break the string s into words.
     * For each word, if isKey is true, then push the key
     * into the stack.
     */
    buildKeyStack(stack, s) {
        stack.reset();
        s = EString.trim(s);
        const lines = [];
        let k;
        while (EString.match(s, "* *", lines)) {
            k = this.getKey(lines[0]);
            if (k !== null) stack.pushKey(k);
            s = EString.trim(lines[1]);
        }
        k = this.getKey(s);
        if (k !== null) stack.pushKey(k);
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
 * A stack of keys.
 * The keys are kept in rank order.
 */
class KeyStack {
    constructor() {
        this.stackSize = 20;
        this.keys = new Array(this.stackSize);
        this.top = 0;
    }

    /**
     * Prints the key stack.
     */
    print() {
        console.log("Key stack " + this.top);
        for (let i = 0; i < this.top; i++) {
            this.keys[i].printKey(0);
        }
    }

    /**
     * Get the stack size.
     */
    keyTop() {
        return this.top;
    }

    /**
     * Reset the key stack.
     */
    reset() {
        this.top = 0;
    }

    /**
     * Get a key from the stack.
     */
    key(n) {
        if (n < 0 || n >= this.top) return null;
        return this.keys[n];
    }

    /**
     * Push a key in the stack.
     * Keep the highest rank keys at the bottom.
     */
    pushKey(key) {
        if (key === null) {
            return;
        }
        let i;
        for (i = this.top; i > 0; i--) {
            if (key.rankValue() > this.keys[i-1].rankValue()) {
                this.keys[i] = this.keys[i-1];
            } else {
                break;
            }
        }
        this.keys[i] = key;
        this.top++;
    }
}