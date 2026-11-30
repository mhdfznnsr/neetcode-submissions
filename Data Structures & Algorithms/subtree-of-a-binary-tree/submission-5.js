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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSame(root,subroot){
        if(root === null && subroot === null) return true;
        if(root !== null && subroot !== null && root.val === subroot.val){
            return this.isSame(root.left,subroot.left) && this.isSame(root.right,subroot.right);
        }
        return false;
    }
    isSubtree(root, subRoot) {
        if(root == null) return false;
        if(this.isSame(root,subRoot)) return true;
        return this.isSubtree(root.left,subRoot) || this.isSubtree(root.right,subRoot);        
    }
}
