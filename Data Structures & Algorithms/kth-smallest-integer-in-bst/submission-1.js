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
    kthSmallest(root, k) {
        var minheap = new MinPriorityQueue();
        var q = new Queue();
        var res = -1;
        q.enqueue(root);
        while (!q.isEmpty()) {
            var node = q.dequeue();
            minheap.enqueue(node.val);
            var left = node.left;
            var right = node.right;
            if (left !== null) q.enqueue(left);
            if (right !== null) q.enqueue(right);
        }
        while(k > 0){
            res = minheap.dequeue();
            k--;
        }
        return res;
    }
}
