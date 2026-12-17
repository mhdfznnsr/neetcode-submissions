class TrieNode {
    constructor() {
        this.lettersMap = new Map();
        this.isLastLetter = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        var cur = this.root;
        for (const c of word) {
            if (!cur.lettersMap.has(c)) cur.lettersMap.set(c, new TrieNode());
            cur = cur.lettersMap.get(c);
        }
        cur.isLastLetter = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    dfs(start, word, root) {
        var cur = root;
        for (var i = start; i < word.length; i++) {
            var c = word[i];
            if (c === ".") {
                for (const [letter, letterNode] of cur.lettersMap) {
                    if (this.dfs(i + 1, word, letterNode) === true) return true;
                }
                return false;
            } else {
                if (!cur.lettersMap.has(c)) return false;
                cur = cur.lettersMap.get(c);
            }
        }
        return cur.isLastLetter;
    }
    search(word) {
        return this.dfs(0, word, this.root);
    }
}
