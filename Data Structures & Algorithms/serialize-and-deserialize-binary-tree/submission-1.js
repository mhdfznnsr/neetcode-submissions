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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    dfs(root, arr) {
        if (root === null) {
            arr.push("N");
            return;
        }
        arr.push(root.val);
        this.dfs(root.left, arr);
        this.dfs(root.right, arr);
    }
    serialize(root) {
        var arr = new Array();
        this.dfs(root, arr);
        var res = arr.join();
        // console.log(res);
        return res;
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    createTree(arr, ind) {
        if (arr[ind.val] === "N") {
            ind.val = ind.val + 1;
            return null;
        }
        var node = new TreeNode(arr[ind.val]);
        ind.val = ind.val + 1;
        node.left = this.createTree(arr, ind);
        node.right = this.createTree(arr, ind);
        return node;
    }
    deserialize(data) {
        var arr = data.split(',');
        console.log(arr)
        var ind = {
            val: 0,
        };
        return this.createTree(arr, ind);
        // console.log(arr);
    }
}
