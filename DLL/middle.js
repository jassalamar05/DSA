class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

function createDLL(arr) {
    if (arr.length === 0) return null;

    let head = new ListNode(arr[0]);
    let current = head;

    for (let i = 1; i < arr.length; i++) {
        let newNode = new ListNode(arr[i]);

        current.next = newNode;
        newNode.prev = current;

        current = newNode;
    }

    return head;
}
function middle(head){
    let slow=head
    let fast=head

    while(fast!=null && fast.next!==null){
        slow=slow.next
        fast=fast.next.next
    }
    return slow
}
let head = createDLL([1, 2, 3, 4, 5]);
let check=middle(head)

console.log(check.data)