
// Example 1:
// Input: head = [1,2,3,4,5], k = 2
// Output: [2,1,4,3,5]

// Example 2:
// Input: head = [1,2,3,4,5], k = 3
// Output: [3,2,1,4,5]

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */

// var reverseList = function (head, tail) {
//     if (head === tail || head.next === tail) {
//         return head;
//     }

//     let list = reverseList(head.next);

//     head.next.next = head;
//     head.next = null;

//     return list;
// };

/*
1. Counter se k nodes identify karna.
2. Next group ka starting node save karna.
3. Current group reverse karna.
4. Previous group ke tail ko new group head se connect karna.
5. Next group par move karna.
*/

var reverseKGroup = function (head, k) {

    let newHead = head;
    let currentGroupHead = head
    let previousGroupTail = head;
    let nextGroupHead = head;
    let counter = 1;

    function solve(node) {
        if (node.next === null) {
            return node;
        }

        if (counter % k === 0) {
            nextGroupHead = node.next;

            let originalGroupHead = currentGroupHead;
            let prev = null;

            while (currentGroupHead !== nextGroupHead) {
                let next = currentGroupHead.next;
                currentGroupHead.next = prev;
                prev = currentGroupHead;
                currentGroupHead = next;
            }

            originalGroupHead.next = nextGroupHead;
            previousGroupTail.next = originalGroupHead;
        }

        let list = solve(node.next);

        node.next = list;

        return head
    }

    return solve(newHead);
};



var reverseKGroup = function (head, k) {

    let dummy = new ListNode(0);
    dummy.next = head;

    function solve(currentGroupHead, previousGroupTail) {

        if (!currentGroupHead) return;

        // Find the last node of current group
        let nextGroupHead = currentGroupHead;

        for (let i = 0; i < k; i++) {
            if (!nextGroupHead) return;
            nextGroupHead = nextGroupHead.next;
        }

        let originalGroupHead = currentGroupHead;
        let prev = nextGroupHead;

        // Reverse current group
        while (currentGroupHead !== nextGroupHead) {
            let next = currentGroupHead.next;
            currentGroupHead.next = prev;
            prev = currentGroupHead;
            currentGroupHead = next;
        }

        // Connect previous group to reversed group
        previousGroupTail.next = prev;

        // Connect current group to next group
        originalGroupHead.next = nextGroupHead;

        // Process next group
        solve(nextGroupHead, originalGroupHead);
    }

    solve(head, dummy);

    return dummy.next;
};
