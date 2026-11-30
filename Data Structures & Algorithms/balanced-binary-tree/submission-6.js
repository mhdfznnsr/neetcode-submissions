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
    balanced(root,isb){
        if(root === null) return 0;
        var left = this.balanced(root.left,isb);
        var right = this.balanced(root.right,isb)
        isb.value = Math.abs(left - right) <= 1 && isb.value;
        return 1 + Math.max(left,right);
    }
    isBalanced(root) {
        var isb = {
            value: true
        }
        this.balanced(root,isb);
        return isb.value;
    }
}
