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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    path(root,node,arr){
        if(root !== null) arr.push(root);
        if(root.val === node.val) return;
        if(node.val < root.val){
            this.path(root.left,node,arr);
        }
        else this.path(root.right,node,arr);

    }
    lowestCommonAncestor(root, p, q) {
        var arr1 = new Array();
        var arr2 = new Array();
        this.path(root,p,arr1);
        this.path(root,q,arr2);
        var r1 = 0;
        var r2 = 0;
        var match = root;
        while(r1 < arr1.length && r2 < arr2.length && arr1[r1].val === arr2[r2].val){
            match = arr1[r1];
            r1++;
            r2++;
        }
        return match;
    }
}
