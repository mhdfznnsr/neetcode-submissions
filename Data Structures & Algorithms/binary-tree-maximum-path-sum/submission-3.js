/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxpath(root,maxval){
        if(root === null) return 0;
        var leftsum = Math.max(0,this.maxpath(root.left,maxval));
        var rightsum = Math.max(0,this.maxpath(root.right,maxval));
        maxval.value = Math.max(maxval.value,root.val+leftsum+rightsum);
        return root.val + Math.max(leftsum,rightsum);

    }
    maxPathSum(root) {
        var maxval = {
            value: Number.MIN_SAFE_INTEGER
        }
        this.maxpath(root,maxval);
        return maxval.value;
    }
}
