// Create a Node
class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
// Create Single-Node Circular List
function SLL(arr) {
  let head = new ListNode(arr[0]);
  let current = head;

  for (let i = 1; i < arr.length; i++) {
    let newNode=new ListNode(arr[i])

    current.next=newNode
    current=current.next
  }
  current.next=head
  return head
}
// Traverse Circular Linked List
function Traverse(ahead){
    let current=ahead

    while(current.next !== ahead){
        current=current.next
    }
    return ahead
}
// Create Circular Linked List
// Create Circular List from Array
let arr=SLL([1,2,3,4,5,6])
console.log(arr)

// Print Circular Linked List
let group=""
let ahead=Traverse(arr)
let curr=ahead

while(curr.next !==ahead){
    group+=curr.data + "->"
    curr=curr.next
}
group+=curr.data +" -> head"
console.log(group)