class TrieNode {
    constructor() {
        this.children = new Map();
        this.isWord = false;
    }
    addWord(word) {
        var cur = this;
        for (const c of word) {
            if (!cur.children.has(c)) cur.children.set(c, new TrieNode());
            cur = cur.children.get(c);
        }
        cur.isWord = true;
    }
}
class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    dfs(board, i, j, rows, cols, word, root, res, visited) {
        if (
            i < 0 ||
            i > rows ||
            j < 0 ||
            j > cols ||
            !root.children.has(board[i][j]) ||
            visited.has(`${i}${j}`)
        )
            return;
        visited.add(`${i}${j}`);
        root = root.children.get(board[i][j]);
        word += board[i][j];
        if (root.isWord) {
            res.add(word);
        }
        this.dfs(board, i - 1, j, rows, cols, word, root, res, visited);
        this.dfs(board, i + 1, j, rows, cols, word, root, res, visited);
        this.dfs(board, i, j - 1, rows, cols, word, root, res, visited);
        this.dfs(board, i, j + 1, rows, cols, word, root, res, visited);
        visited.delete(`${i}${j}`);
    }

    findWords(board, words) {
        var res = new Set();
        var visited = new Set();
        var root = new TrieNode();
        for (const word of words) {
            root.addWord(word);
        }
        var rows = board.length - 1;
        var cols = board[0].length - 1;
        for (var i = 0; i <= rows; i++) {
            for (var j = 0; j <= cols; j++) {
                this.dfs(board, i, j, rows, cols, "", root, res, visited);
            }
        }
        return Array.from(res);
    }
}
