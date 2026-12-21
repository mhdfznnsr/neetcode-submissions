class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    dfs(i) {
        if (i === this.nums.length - 1) {
            return [[this.nums[i]]];
        }
        var nextperm = this.dfs(i + 1);
        var curele = this.nums[i];
        var allperms = [];
        for (const perm of nextperm) {
            for (var j = 0; j <= perm.length; j++) {
                var temp = perm.toSpliced(j, 0, curele);
                allperms.push([...temp]);
            }
        }
        return allperms;
    }
    permute(nums) {
        this.nums = nums;
        return this.dfs(0);
    }
}
