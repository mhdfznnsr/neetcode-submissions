class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    dfs(i,nums,target,sum,subset,res){
        if(sum > target || i >= nums.length) return;
        if(sum === target){
            res.push([...subset]);
            return;
        }
        sum += nums[i];
        subset.push(nums[i]);
        this.dfs(i,nums,target,sum,subset,res);

        sum -= nums[i];
        subset.pop();
        this.dfs(i+1,nums,target,sum,subset,res);
    }
    combinationSum(nums, target) {
        var res = new Array();
        var subset = new Array();
        
        this.dfs(0,nums,target,0,subset,res)
        return res;
    }
}
