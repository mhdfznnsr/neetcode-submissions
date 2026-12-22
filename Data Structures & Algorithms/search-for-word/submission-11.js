class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    dfs(i, j, n, m, w) {
        if (w === this.word.length) return true;
        if (
            i < 0 ||
            j < 0 ||
            i >= n ||
            j >= m ||
            this.board[i][j] !== this.word[w] ||
            this.hset.has(`${i},${j}`)
        )
            return false;
        this.hset.add(`${i},${j}`);
        const res =
            this.dfs(i + 1, j, n, m, w + 1) ||
            this.dfs(i - 1, j, n, m, w + 1) ||
            this.dfs(i, j + 1, n, m, w + 1) ||
            this.dfs(i, j - 1, n, m, w + 1);
        this.hset.delete(`${i},${j}`);
        return res;
    }
    exist(board, word) {
        this.board = board;
        this.word = word;
        this.hset = new Set();
        this.paths = [
            [0, -1],
            [-1, 0],
            [0, 1],
            [1, 0],
        ];
        for (var i = 0; i < board.length; i++) {
            for (var j = 0; j < board[0].length; j++) {
                if (board[i][j] === word[0])
                    if (this.dfs(i, j, board.length, board[0].length, 0) === true) return true;
            }
        }
        return false;
    }
}
