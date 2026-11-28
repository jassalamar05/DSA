// ===============================
// Linked List Node
// ===============================

function ListNode(val) {
    this.val = val;
    this.next = null;
}


// ===============================
// Create Linked List
// ===============================

let head = new ListNode(10);

head.next = new ListNode(20);
head.next.next = new ListNode(30);
head.next.next.next = new ListNode(40);
head.next.next.next.next = new ListNode(50);


let a=head;
while(a !== null ){
     console.log(a.val)
   a=a.next
  
}




