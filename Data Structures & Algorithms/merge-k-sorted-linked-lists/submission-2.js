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
    mergeLists(list1, list2) {
        var head = new ListNode(0);
        var temp = head;
        while (list1 !== null && list2 !== null) {
            if (list1.val < list2.val) {
                temp.next = list1;
                list1 = list1.next;
            } else {
                temp.next = list2;
                list2 = list2.next;
            }
            temp = temp.next;
        }
        if (list1 !== null) temp.next = list1;
        else temp.next = list2;
        return head.next;
    }
    mergeKLists(lists) {
        if (lists.length === 0 || lists === null) return null;
        while (lists.length > 1) {
            var i = 0;
            var mergedLists = new Array();
            while (i < lists.length) {
                var list1 = lists[i];
                var list2 = i + 1 < lists.length ? lists[i + 1] : null;
                mergedLists.push(this.mergeLists(list1, list2));
                i += 2;
            }
            lists = mergedLists;
        }
        return lists[0];
    }
}
