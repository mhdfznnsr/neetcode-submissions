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
    dfs(root,maxval){
        if(root === null) return 0;
        var count = root.val >= maxval ? 1 : 0;
        maxval = Math.max(maxval,root.val);
        count += this.dfs(root.left,maxval);
        count += this.dfs(root.right,maxval);
        return count;
    }
    goodNodes(root) {
        var maxval = root.val;
        return this.dfs(root,maxval);
    }
}
