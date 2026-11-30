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
     * @param {ListNode} head
     * @param {number} k
     * @return {ListNode}
     */
    findkthnode(temp,k){
        k--;
        while(k > 0 && temp !== null){
            temp = temp.next;
            k--;
        }
        return temp;
    }
    reverse(temp){
        var prev = null;
        while(temp !== null){
            var nxt = temp.next;
            temp.next = prev;
            prev = temp;
            temp = nxt;
        }
        return prev;
    }
    reverseKGroup(head, k) {
        var temp = head;
        var prevnode = null;
        while (temp !== null) {
            var kthnode = this.findkthnode(temp,k);
            if (kthnode === null) {
                if (prevnode !== null) prevnode.next = temp;
                break;
            }
            var nxtnode = kthnode.next;
            kthnode.next = null;
            this.reverse(temp);
            if (temp === head) {
                head = kthnode;
            } else {
                prevnode.next = kthnode;
            }
            prevnode = temp;
            temp = nxtnode;
        }
        return head;
    }
}
