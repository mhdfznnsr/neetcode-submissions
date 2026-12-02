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
     * @return {number[][]}
     */
    height(root) {
        if (root === null) return 0;
        var left = this.height(root.left);
        var right = this.height(root.right);
        return 1 + Math.max(left, right);
    }
    levelOrder(root) {
        if(root === null) return [];
        var h = this.height(root);
        var res = Array.from({ length: h }, () => []);
        var q = new Queue();
        q.enqueue([0, root]);
        while (!q.isEmpty()) {
            var [level, node] = q.dequeue();
            var left = node.left;
            var right = node.right;
            if (left !== null) q.enqueue([level + 1, left]);
            if (right !== null) q.enqueue([level + 1, right]);
            res[level].push(node.val);
        }
        return res;
    }
}
