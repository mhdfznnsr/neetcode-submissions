class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    dfs(i, sum) {
        if (sum === this.target) {
            // var temp = this.subset.join(",");
            // if (!this.hset.has(temp)) {
            //     this.res.push([...this.subset]);
            //     this.hset.add(temp);
            // }
            this.res.push([...this.subset]);
            return;
        }
        if (sum > this.target || i >= this.nums.length) return;
        sum += this.nums[i];
        this.subset.push(this.nums[i]);
        this.dfs(i + 1, sum);

        sum -= this.nums[i];
        this.subset.pop();
        while(this.nums[i] === this.nums[i+1]) i++;
        this.dfs(i + 1, sum);
    }
    combinationSum2(candidates, target) {
        candidates.sort();
        this.res = new Array();
        this.subset = new Array();
        this.nums = candidates;
        this.target = target;
        // this.hset = new Set();
        this.dfs(0, 0);
        //console.log(this.res);
        return this.res;
    }
}
