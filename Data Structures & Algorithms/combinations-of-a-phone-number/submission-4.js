class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    dfs(i) {
        if (i === this.digits.length - 1) {
            return this.hmap.get(this.digits[i]);
        }
        var next = this.dfs(i + 1);
        var cur = this.hmap.get(this.digits[i]);
        var res = [];
        for (var i = 0; i < cur.length; i++) {
            for (var j = 0; j < next.length; j++) {
                res.push(cur[i] + next[j]);
            }
        }
        return res;
    }
    letterCombinations(digits) {
        if(digits.length === 0) return [];
        this.digits = digits;
        this.hmap = new Map([
            ["2", ["a", "b", "c"]],
            ["3", ["d", "e", "f"]],
            ["4", ["g", "h", "i"]],
            ["5", ["j", "k", "l"]],
            ["6", ["m", "n", "o"]],
            ["7", ["p", "q", "r", "s"]],
            ["8", ["t", "u", "v"]],
            ["9", ["w", "x", "y", "z"]],
        ]);
        console.log(this.hmap);
        return this.dfs(0);
    }
}
