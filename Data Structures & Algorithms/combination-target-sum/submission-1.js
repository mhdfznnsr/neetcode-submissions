class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    dfs(i,sum){
        if(sum > this.target || i >= this.nums.length) return;
        if(sum === this.target){
            this.res.push([...this.subset]);
            return;
        }
        sum += this.nums[i];
        this.subset.push(this.nums[i]);
        this.dfs(i,sum);

        sum -= this.nums[i];
        this.subset.pop();
        this.dfs(i+1,sum);
    }
    combinationSum(nums, target) {
        this.res = new Array();
        this.subset = new Array();
        this.nums = nums;
        this.target = target;
        this.dfs(0,0)
        return this.res;
    }
}
