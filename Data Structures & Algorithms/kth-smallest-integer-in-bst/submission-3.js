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
     * @param {number} k
     * @return {number}
     */
    inorder(root,arr,k){
        if(k === 0) return;
        if(root === null) return;
        this.inorder(root.left,arr,k);
        arr.push(root.val);
        k--;
        this.inorder(root.right,arr,k);
    }
    kthSmallest(root, k) {
        var arr = new Array();
        this.inorder(root,arr,k);
        return arr[k-1];
    }
}
