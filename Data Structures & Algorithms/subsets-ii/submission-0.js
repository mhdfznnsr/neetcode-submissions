class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    dfs(i){
        if(i === this.nums.length){
            this.res.push([...this.subset]);
            return;
        }
        this.subset.push(this.nums[i]);
        this.dfs(i+1);
        while(this.nums[i] === this.nums[i+1]) i++;
        this.subset.pop();
        this.dfs(i+1);
    }
    subsetsWithDup(nums) {
        nums.sort();
        this.nums = nums;
        this.res = new Array();
        this.subset = new Array();
        this.dfs(0);
        return this.res;
    }
}
