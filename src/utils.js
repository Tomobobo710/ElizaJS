// JavaScript implementation of Eliza chatbot - Utility Classes
// Based on the Java version by Charles Hayden (Processing ELIZA library)
// Ported to JavaScript with modular architecture

// EString utility class - handles string manipulation and pattern matching
class EString {
    static num = "0123456789";

    /**
     * Look for a match between the string and the pattern.
     * Return count of matching characters before * or #.
     * Return -1 if strings do not match.
     */
    static amatch(str, pat) {
        let count = 0;
        let i = 0; // march through str
        let j = 0; // march through pat
        while (i < str.length && j < pat.length) {
            const p = pat.charAt(j);
            // stop if pattern is * or #
            if (p === '*' || p === '#') return count;
            if (str.charAt(i) !== p) return -1;
            // they are still equal
            i++; j++; count++;
        }
        return count; // Match Java version: always return count when loop ends
    }

    /**
     * Find the position of pattern pat in string str
     */
    static findPattern(str, pat) {
        for (let i = 0; i <= str.length - pat.length; i++) {
            let found = true;
            for (let j = 0; j < pat.length; j++) {
                if (str.charAt(i + j) !== pat.charAt(j)) {
                    found = false;
                    break;
                }
            }
            if (found) return i;
        }
        return -1;
    }

    /**
     * Search in successive positions of the string,
     * looking for a match to the pattern.
     * Return the string position in str of the match,
     * or -1 for no match.
     */
    static findPat(str, pat) {
        for (let i = 0; i < str.length; i++) {
            if (this.amatch(str.substring(i), pat) >= 0)
                return i;
        }
        return -1;
    }

    /**
     * Find a number in the string.
     * Return the number of digits at the beginning.
     */
    static findNum(str) {
        let count = 0;
        for (let i = 0; i < str.length; i++) {
            if (this.num.indexOf(str.charAt(i)) === -1)
                return count;
            count++;
        }
        return count;
    }

    /**
     * Match the string against a pattern and fills in
     * matches array with the pieces that matched * and #
     */
    static matchA(str, pat, matches) {
        let i = 0;      // move through str
        let j = 0;      // move through matches
        let pos = 0;    // move through pat
        while (pos < pat.length) {
            const p = pat.charAt(pos);
            if (p === '*') {
                let n;
                if (pos+1 === pat.length) {
                    // * is the last thing in pat
                    // n is remaining string length
                    n = str.length - i;
                } else {
                    // * is not last in pat
                    // find using remaining pat
                    n = this.findPat(str.substring(i), pat.substring(pos+1));
                }
                if (n < 0) return false;
                matches[j++] = str.substring(i, i+n);
                i += n; pos++;
            } else if (p === '#') {
                const n = this.findNum(str.substring(i));
                matches[j++] = str.substring(i, i+n);
                i += n; pos++;
            } else {
                const n = this.amatch(str.substring(i), pat.substring(pos));
                if (n <= 0) return false;
                i += n; pos += n;
            }
        }
        if (i >= str.length && pos >= pat.length) return true;
        return false;
    }


    static match(str, pat, matches) {
        console.log(`EString.match called with str="${str}", pat="${pat}"`);
        const result = this.matchA(str, pat, matches);
        console.log(`EString.match result: ${result}, matches:`, matches);
        return result;
    }

    /**
     * Translates corresponding characters in src to dest.
     * Src and dest must have the same length.
     */
    static translate(str, src, dest) {
        if (src.length !== dest.length) {
            console.error("Translation strings must be the same length");
            return str;
        }
        for (let i = 0; i < src.length; i++) {
            const char = src.charAt(i);
            if (char) { // Only process non-empty characters
                // Escape special regex characters
                const escapedChar = char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                str = str.replace(new RegExp(escapedChar, 'g'), dest.charAt(i));
            }
        }
        return str;
    }

    /**
     * Compresses its input by:
     * dropping space before space, comma, and period;
     * adding space before question, if char before is not a space; and
     * copying all others
     */
    static compress(s) {
        let dest = "";
        if (s.length === 0) return s;
        let c = s.charAt(0);
        for (let i = 1; i < s.length; i++) {
            if (c === ' ' &&
                ((s.charAt(i) === ' ') ||
                (s.charAt(i) === ',') ||
                (s.charAt(i) === '.'))) {
                // nothing
            } else if (c !== ' ' && s.charAt(i) === '?') {
                dest += c + " ";
            } else {
                dest += c;
            }
            c = s.charAt(i);
        }
        dest += c;
        return dest;
    }

    /**
     * Trim off leading space
     */
    static trim(s) {
        for (let i = 0; i < s.length; i++) {
            if (s.charAt(i) !== ' ') return s.substring(i);
        }
        return "";
    }

    /**
     * Pad by ensuring there are spaces before and after the sentence.
     */
    static pad(s) {
        if (s.length === 0) return " ";
        const first = s.charAt(0);
        const last = s.charAt(s.length-1);
        if (first === ' ' && last === ' ') return s;
        if (first === ' ' && last !== ' ') return s + " ";
        if (first !== ' ' && last === ' ') return " " + s;
        if (first !== ' ' && last !== ' ') return " " + s + " ";
        // impossible
        return s;
    }

    /**
     * Count number of occurrences of c in str
     */
    static count(s, c) {
        let count = 0;
        for (let i = 0; i < s.length; i++)
            if (s.charAt(i) === c) count++;
        return count;
    }
}

// Data Structure Classes

/**
 * Eliza word list.
 */
class WordList extends Array {
    /**
     * Add another word to the list.
     */
    add(word) {
        this.push(word);
    }

    /**
     * Print a word list on one line.
     */
    print(indent) {
        let output = "";
        for (let i = 0; i < this.length; i++) {
            output += this[i] + "  ";
        }
        console.log(" ".repeat(indent) + output);
    }

    /**
     * Find a string in a word list.
     * Return true if the word is in the list, false otherwise.
     */
    find(s) {
        for (let i = 0; i < this.length; i++) {
            if (s === this[i]) return true;
        }
        return false;
    }
}

/**
 * Eliza pre-post entry (two words).
 * This is used to store pre transforms or post transforms.
 */
class PrePost {
    /**
     * Initialize the pre-post entry.
     */
    constructor(src, dest) {
        this.src = src;
        this.dest = dest;
    }

    /**
     * Print the pre-post entry.
     */
    print(indent) {
        console.log(" ".repeat(indent) + "pre-post: " + this.src + "  " + this.dest);
    }

    /**
     * Get src.
     */
    getSrc() {
        return this.src;
    }

    /**
     * Get dest.
     */
    getDest() {
        return this.dest;
    }
}

/**
 * Eliza prePost list.
 * This list of pre-post entries is used to perform word transformations
 * prior to or after other processing.
 */
class PrePostList extends Array {
    /**
     * Add another entry to the list.
     */
    add(src, dest) {
        this.push(new PrePost(src, dest));
    }

    /**
     * Print the pre-post list.
     */
    print(indent) {
        for (let i = 0; i < this.length; i++) {
            this[i].print(indent);
        }
    }

    /**
     * Translate a string.
     * If str matches a src string on the list,
     * return the corresponding dest.
     * If no match, return the input.
     */
    xlate(str) {
        for (let i = 0; i < this.length; i++) {
            if (str === this[i].getSrc()) {
                return this[i].getDest();
            }
        }
        return str;
    }

    /**
     * Translate a string s.
     * (1) Trim spaces off.
     * (2) Break s into words.
     * (3) For each word, substitute matching src word with dest.
     */
    translate(s) {
        const lines = [];
        let work = EString.trim(s);
        s = "";
        while (EString.match(work, "* *", lines)) {
            s += this.xlate(lines[0]) + " ";
            work = EString.trim(lines[1]);
        }
        s += this.xlate(work);
        return s;
    }
}