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
    levelOrder(root) {
        if (root === null) return [];
        var res = Array();
        var q = new Queue();
        q.enqueue(root);
        while (!q.isEmpty()) {
            var len = q.size();
            var list = [];
            while (len > 0) {
                var node = q.dequeue();
                var left = node.left;
                var right = node.right;
                if (left !== null) q.enqueue(left);
                if (right !== null) q.enqueue(right);
                list.push(node.val);
                len--;
            }
            res.push(list);
        }
        return res;
    }
}
