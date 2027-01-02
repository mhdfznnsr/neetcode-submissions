class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    dfs(i){
        if(i === this.n){
            // console.log(this.sol);
            this.res.push([...this.sol]);
            return;
        }
        for(var j=0;j<this.n;j++){
            if(this.colset.has(j) || this.posdiag.has(i+j) || this.negdiag.has(i-j)) continue;
            var str = '.'.repeat(this.n);
            str = str.slice(0, j) + 'Q' + str.slice(j + 1);
            // console.log(str);
            this.sol.push(str);
            this.colset.add(j);
            this.posdiag.add(i+j);
            this.negdiag.add(i-j);

            this.dfs(i+1);

            this.sol.pop();
            this.colset.delete(j);
            this.posdiag.delete(i+j);
            this.negdiag.delete(i-j);
        }

    }
    solveNQueens(n) {
        this.colset = new Set();
        this.posdiag = new Set();
        this.negdiag = new Set();
        this.n = n;
        this.res = [];
        this.sol = [];
        this.dfs(0);
        return this.res;
    }
}
