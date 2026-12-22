class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    dfs(n) {
        if (n === 1) {
            return ["()"];
        }
        var pairs = this.dfs(n - 1);
        var hset = new Set();
        for (const pair of pairs) {
            for (var j = 0; j <= pair.length; j++) {
                var str = pair.slice(0, j) + "()" + pair.slice(j);
                hset.add(str);
            }
        }
        return Array.from(hset);
    }
    generateParenthesis(n) {
        return this.dfs(n);
    }
}
