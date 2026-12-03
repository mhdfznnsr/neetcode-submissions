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
     * @return {boolean}
     */
    dfs(root,left,right){
        if(root === null) return true;
        if(!(root.val > left && root.val < right)) return false;
        return this.dfs(root.left,left,root.val) && this.dfs(root.right,root.val,right);
    }
    isValidBST(root) {
        return this.dfs(root,Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER);
    }
}
