class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}
class PrefixTree {
    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        var cur = this.root;
        for(const c of word){
            if(!cur.children.has(c)) cur.children.set(c,new TrieNode());
            cur = cur.children.get(c);
        }
        cur.isEnd = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        var cur = this.root;
        for(const c of word){
            if(!cur.children.has(c)) return false;
            cur = cur.children.get(c);
        }
        return cur.isEnd;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        var cur = this.root;
        for(const c of prefix){
            if(!cur.children.has(c)) return false;
            cur = cur.children.get(c);
        }
        return true;
    }
}
