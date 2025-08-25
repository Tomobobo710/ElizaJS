// JavaScript implementation of Eliza chatbot - Synonym Classes
// Based on the Java version by Charles Hayden

/**
 * Eliza synonym list.
 * Collection of all the synonym elements.
 */
class SynList extends Array {
    /**
     * Add another word list to the synonym list.
     */
    add(words) {
        this.push(words);
    }

    /**
     * Print the synonym lists.
     */
    print(indent) {
        for (let i = 0; i < this.length; i++) {
            let output = " ".repeat(indent) + "synon: ";
            const w = this[i];
            for (let j = 0; j < w.length; j++) {
                output += w[j] + " ";
            }
            console.log(output);
        }
    }

    /**
     * Find a synonym word list given any word in it.
     */
    find(s) {
        for (let i = 0; i < this.length; i++) {
            const w = this[i];
            if (w.find(s)) return w;
        }
        return null;
    }

    /**
     * Decomposition match,
     * If decomp has no synonyms, do a regular match.
     * Otherwise, try all synonyms.
     */
    matchDecomp(str, pat, lines) {
        if (!EString.match(pat, "*@* *", lines)) {
            // no synonyms in decomp pattern
            return EString.match(str, pat, lines);
        }
        // Decomp pattern has synonym -- isolate the synonym
        const first = lines[0];
        const synWord = lines[1];
        const theRest = " " + lines[2];
        // Look up the synonym
        const syn = this.find(synWord);
        if (syn === null) {
            return false;
        }
        // Try each synonym individually
        for (let i = 0; i < syn.length; i++) {
            // Make a modified pattern
            pat = first + syn[i] + theRest;
            if (EString.match(str, pat, lines)) {
                const n = EString.count(first, '*');
                // Make room for the synonym in the match list.
                for (let j = lines.length - 2; j >= n; j--) {
                    lines[j + 1] = lines[j];
                }
                // The synonym goes in the match list.
                lines[n] = syn[i];
                return true;
            }
        }
        return false;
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