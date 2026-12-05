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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    tree(preorder, prestart, prelast, inorder, instart, inlast, inhmap) {
        if (prestart > prelast || instart > inlast) return null;
        var node = new TreeNode(preorder[prestart]);
        var inroot = inhmap.get(node.val);
        var nodestoleft = inroot - instart;
        node.left = this.tree(
            preorder,
            prestart + 1,
            prestart + nodestoleft,
            inorder,
            instart,
            inroot - 1,
            inhmap,
        );
        node.right = this.tree(
            preorder,
            prestart + nodestoleft + 1,
            prelast,
            inorder,
            inroot + 1,
            inlast,
            inhmap,
        );
        return node;
    }
    buildTree(preorder, inorder) {
        var inhmap = new Map();
        for (var i = 0; i < inorder.length; i++) {
            inhmap.set(inorder[i], i);
        }
        return this.tree(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1, inhmap);
    }
}
