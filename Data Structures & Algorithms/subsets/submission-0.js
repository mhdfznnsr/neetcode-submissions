class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    dfs(i,nums,res,subset){
        if(i >= nums.length){
            res.push([...subset]);
            return;
        }
        subset.push(nums[i]);
        this.dfs(i+1,nums,res,subset);

        subset.pop();
        this.dfs(i+1,nums,res,subset);
    }
    subsets(nums) {
        var res = new Array();
        var subset = new Array();
        this.dfs(0,nums,res,subset);
        return res;
    }
}
