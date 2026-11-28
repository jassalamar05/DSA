class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// ======================================
// QUESTION: Delete at End
// ======================================

function deleteAtEnd(head) {
    let current=head
    return current;
}


// ======================================
// TEST CASE
// ======================================

let head = new ListNode(10);
head.next = new ListNode(20);
head.next.next = new ListNode(30);
head.next.next.next = new ListNode(40);

head = deleteAtEnd(head);


// ======================================
// AUTOMATIC OUTPUT
// ======================================

let result = [];
let current = head;

while (current !== null) {
    result.push(current.data);
    current = current.next;
}

console.log(result);

// Expected:
// [10, 20, 30]