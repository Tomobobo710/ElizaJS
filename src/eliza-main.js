// JavaScript implementation of Eliza chatbot - Main Eliza Class
// Based on the Java version by Charles Hayden (Processing ELIZA library)
// Ported to JavaScript with modular architecture

// Main Eliza class

/**
 * Eliza main class.
 * Stores the processed script.
 * Does the input transformations.
 */
class Eliza {
    constructor() {
        this.finished = false;
        this.echoInput = false;
        this.printData = false;
        this.printKeys = false;
        this.printSyns = false;
        this.printPrePost = false;
        this.printInitialFinal = false;

        // The key list
        this.keys = new KeyList();
        // The syn list
        this.syns = new SynList();
        // The pre list
        this.pre = new PrePostList();
        // The post list
        this.post = new PrePostList();
        // Initial string
        this.initial = "Hello.";
        // Final string
        this.finl = "Goodbye.";
        // Quit list
        this.quit = new WordList();

        // Key stack
        this.keyStack = new KeyStack();

        // Memory
        this.mem = new Mem();

        this.lastDecomp = null;
        this.lastReasemb = null;

        // Load the embedded script
        this.loadScriptFromText(ELIZA_SCRIPT_CONTENT);
        console.log('Eliza initialized with', this.keys.length, 'keys');
    }

    /**
     * Check if conversation is finished
     */
    isFinished() {
        return this.finished;
    }

    /**
     * Process a line of script input.
     */
    collect(s) {
        const lines = [];

        console.log("Processing line:", s);

        if (EString.match(s, "*reasmb: *", lines)) {
            console.log("MATCHED reasmb pattern, captured:", lines[1]);
            if (this.lastReasemb === null) {
                console.log("Error: no last reasemb");
                return;
            }
            this.lastReasemb.add(lines[1]);
        }
        else if (EString.match(s, "*decomp: *", lines)) {
            console.log("MATCHED decomp pattern, captured:", lines[1]);
            if (this.lastDecomp === null) {
                console.log("Error: no last decomp");
                return;
            }
            this.lastReasemb = new ReasembList();
            let temp = lines[1];
            if (EString.match(temp, "$ *", lines)) {
                this.lastDecomp.add(lines[0], true, this.lastReasemb);
            } else {
                this.lastDecomp.add(temp, false, this.lastReasemb);
            }
        }
        else if (EString.match(s, "*key: * #*", lines)) {
            console.log("MATCHED key pattern with rank, captured:", lines[1], lines[2]);
            this.lastDecomp = new DecompList();
            this.lastReasemb = null;
            let n = 0;
            if (lines[2].length !== 0) {
                try {
                    n = parseInt(lines[2]);
                } catch (e) {
                    console.log("Number is wrong in key: " + lines[2]);
                }
            }
            this.keys.add(lines[1], n, this.lastDecomp);
        }
        else if (EString.match(s, "*key: *", lines)) {
            console.log("MATCHED key pattern without rank, captured:", lines[1]);
            this.lastDecomp = new DecompList();
            this.lastReasemb = null;
            this.keys.add(lines[1], 0, this.lastDecomp);
        }
        else if (EString.match(s, "*synon: *", lines)) {
            console.log("MATCHED synon pattern, captured:", lines[1]);
            const words = new WordList();
            let wordStr = lines[1];
            const wordLines = [];
            while (EString.match(wordStr, "* *", wordLines)) {
                words.add(wordLines[0]);
                wordStr = wordLines[1];
            }
            words.add(wordStr);
            this.syns.add(words);
        }
        else if (EString.match(s, "*pre: *", lines)) {
            console.log("MATCHED pre pattern, captured:", lines[1]);
            const spaceIndex = lines[1].indexOf(' ');
            if (spaceIndex !== -1) {
                const src = lines[1].substring(0, spaceIndex);
                const dest = lines[1].substring(spaceIndex + 1);
                this.pre.add(src, dest);
            }
        }
        else if (EString.match(s, "*post: *", lines)) {
            console.log("MATCHED post pattern, captured:", lines[1]);
            const spaceIndex = lines[1].indexOf(' ');
            if (spaceIndex !== -1) {
                const src = lines[1].substring(0, spaceIndex);
                const dest = lines[1].substring(spaceIndex + 1);
                this.post.add(src, dest);
            }
        }
        else if (EString.match(s, "*initial: *", lines)) {
            console.log("MATCHED initial pattern, lines array:", lines);
            this.initial = lines[1];
        }
        else if (EString.match(s, "*final: *", lines)) {
            console.log("MATCHED final pattern, lines array:", lines);
            this.finl = lines[1];
        }
        else if (EString.match(s, "*quit: *", lines)) {
            console.log("MATCHED quit pattern, lines array:", lines);
            this.quit.add(" " + lines[1] + " ");
        }
        else {
            console.log("UNRECOGNIZED input: " + s);
        }
    }

    /**
     * Print the stored script.
     */
    print() {
        if (this.printKeys) this.keys.print(0);
        if (this.printSyns) this.syns.print(0);
        if (this.printPrePost) {
            this.pre.print(0);
            this.post.print(0);
        }
        if (this.printInitialFinal) {
            console.log("initial: " + this.initial);
            console.log("final:   " + this.finl);
            this.quit.print(0);
        }
    }

    /**
     * Process a line of input.
     */
    processInput(s) {
        let reply;
        //  Do some input transformations first.
        s = EString.translate(s, "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
                                  "abcdefghijklmnopqrstuvwxyz");
        s = EString.translate(s, "@#$%^&*()_-+=~`{[}]|:;<>\\\"",
                                  "                          "  );
        s = EString.translate(s, ",?!", "...");
        //  Compress out multiple spaces.
        s = EString.compress(s);
        const lines = [];
        //  Break apart sentences, and do each separately.
        while (EString.match(s, "*.*", lines)) {
            reply = this.sentence(lines[0]);
            if (reply !== null) return reply;
            s = EString.trim(lines[1]);
        }
        if (s.length !== 0) {
            reply = this.sentence(s);
            if (reply !== null) return reply;
        }
        //  Nothing matched, so try memory.
        const m = this.mem.get();
        if (m !== null) return m;

        //  No memory, reply with xnone.
        const key = this.keys.getKey("xnone");
        if (key !== null) {
            const dummy = Key.create();
            reply = this.decompose(key, s, dummy);
            if (reply !== null) return reply;
        }
        //  No xnone, just say anything.
        return "I am at a loss for words.";
    }

    readDefaultScript() {
        this.clearScript();
        return this.loadScriptFromText(ELIZA_SCRIPT_CONTENT);
    }

    readScript(scriptPath) {
        // For browser compatibility, we always use the embedded script
        return this.readDefaultScript();
    }

    /**
     * Load script from text content
     */
    loadScriptFromText(scriptText) {
        this.clearScript();

        const lines = scriptText.split('\n');
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.length > 0) {
                this.collect(line);
            }
        }
        console.log('Script loaded, keys count:', this.keys.length);
        return true;
    }

    clearScript() {
        this.keys.length = 0; // Clear array
        this.syns.length = 0;
        this.pre.length = 0;
        this.post.length = 0;
        this.initial = "";
        this.finl = "";
        this.quit.length = 0;
        this.keyStack.reset();
    }

    /**
     * Process a sentence.
     * (1) Make pre transformations.
     * (2) Check for quit word.
     * (3) Scan sentence for keys, build key stack.
     * (4) Try decompositions for each key.
     */
    sentence(s) {
        s = this.pre.translate(s);
        s = EString.pad(s);
        if (this.quit.find(s)) {
            this.finished = true;
            return this.finl;
        }

        this.keys.buildKeyStack(this.keyStack, s);
        for (let i = 0; i < this.keyStack.keyTop(); i++) {
            const gotoKey = Key.create();
            const reply = this.decompose(this.keyStack.key(i), s, gotoKey);
            if (reply !== null) return reply;
            //  If decomposition returned gotoKey, try it
            while (gotoKey.key() !== null) {
                const reply2 = this.decompose(gotoKey, s, gotoKey);
                if (reply2 !== null) return reply2;
            }
        }
        return null;
    }

    /**
     * Decompose a string according to the given key.
     * Try each decomposition rule in order.
     * If it matches, assemble a reply and return it.
     * If assembly fails, try another decomposition rule.
     * If assembly is a goto rule, return null and give the key.
     * If assembly succeeds, return the reply;
     */
    decompose(key, s, gotoKey) {
        console.log('Decomposing with key:', key.key(), 'methods:', Object.getOwnPropertyNames(key));
        const reply = [];
        const decompList = key.decompList;

        for (let i = 0; i < decompList.size(); i++) {
            const d = decompList.elementAt(i);
            const pat = d.getPattern();
            if (this.syns.matchDecomp(s, pat, reply)) {
                const rep = this.assemble(d, reply, gotoKey);
                if (rep !== null) return rep;
                if (gotoKey.key() !== null) return null;
            }
        }
        return null;
    }

    /**
     * Assembly a reply from a decomp rule and the input.
     * If the reassembly rule is goto, return null and give
     * the gotoKey to use.
     * Otherwise return the response.
     */
    assemble(d, reply, gotoKey) {
        const lines = [];
        d.stepRule();
        let rule = d.nextRule();
        if (EString.match(rule, "goto *", lines)) {
            //  goto rule -- set gotoKey and return false.
            gotoKey.copy(this.keys.getKey(lines[0]));
            if (gotoKey.key() !== null) return null;
            return null;
        }
        let work = "";
        while (EString.match(rule, "* (#)*", lines)) {
            //  reassembly rule with number substitution
            rule = lines[2];        // there might be more
            let n = 0;
            try {
                n = parseInt(lines[1]) - 1;
            } catch (e) {
                console.log("Number is wrong in reassembly rule " + lines[1]);
            }
            if (n < 0 || n >= reply.length) {
                console.log("Substitution number is bad " + lines[1]);
                return null;
            }
            reply[n] = this.post.translate(reply[n]);
            work += lines[0] + " " + reply[n];
        }
        work += rule;
        if (d.getMem()) {
            this.mem.save(work);
            return null;
        }
        return work;
    }

    /**
     * Get the initial greeting
     */
    getInitial() {
        return this.initial;
    }

    /**
     * Get the final message
     */
    getFinal() {
        return this.finl;
    }
}

// Make Eliza globally available for the HTML
window.Eliza = Eliza;