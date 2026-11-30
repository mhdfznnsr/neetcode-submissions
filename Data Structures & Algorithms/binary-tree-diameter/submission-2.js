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
    diameter(root,max){
        if(root == null) return 0;
        var left = this.diameter(root.left,max);
        var right = this.diameter(root.right,max);
        max.value = left+right > max.value ? left+right : max.value;
        return 1 + Math.max(left,right);
    }
    diameterOfBinaryTree(root) {
        var max = {
            value: 0
        }
        this.diameter(root,max);
        return max.value;
    }
}
