/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if (lists.length === 0 || lists === null) return null;
        const minHeap = new MinPriorityQueue((x) => x.val);
        for(const node of lists){
            if(node !== null) minHeap.enqueue(node);
        }
        var head = new ListNode(0);
        var temp = head;
        while(!minHeap.isEmpty()){
            var node = minHeap.dequeue();
            temp.next = node;
            temp = temp.next;
            if(node.next !== null) minHeap.enqueue(node.next);
        }
        return head.next;
    }
}
