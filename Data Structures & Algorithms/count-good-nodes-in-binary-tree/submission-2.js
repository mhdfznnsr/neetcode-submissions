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
    isgood(arr){
        var n = arr.length - 1;
        var i = 0;
        while(i < n && arr[n] >= arr[i]){
            i++;
        }
        if(i === n) return true;
        else false;
    }
    dfs(root,arr,count){
        if(root === null) return;
        arr.push(root.val);
        if(this.isgood(arr)){
            //console.log(arr);
            count.value = count.value + 1;
        }
        this.dfs(root.left,arr,count);
        if(root.left !== null) arr.pop();
        this.dfs(root.right,arr,count);
        if(root.right !== null) arr.pop();
    }
    goodNodes(root) {
        var arr = new Array();
        var count = {
            value: 0
        }
        this.dfs(root,arr,count);
        return count.value;
    }
}
