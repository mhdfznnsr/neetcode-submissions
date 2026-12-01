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
    lca(root, p, q, ans) {
        if(root === null) return;
        if(p === root) ans.value = p;
        else if(q === root) ans.value = q;
        else if (p.val < root.val && q.val < root.val){
            ans.val = root;
            this.lca(root.left,p,q,ans);
        }
        else if(p.val > root.val && q.val > root.val){
            ans.value = root;
            this.lca(root.right,p,q,ans)
        }
        else ans.value = root;
        return;
    }
    lowestCommonAncestor(root, p, q) {
        var ans = {
            value: root
        }
        this.lca(root,p,q,ans);
        return ans.value;
    }
}
