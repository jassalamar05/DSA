class Node{
    constructor(data){
    this.data=data
    this.next=null
    }
}

// making an array to linkde list

function ListNode(arr){
    // new node bana lya jiska name rakh lya head
    let head=new Node(arr[0])
    // current refer krega to head 
    let current=head;

    for(let i=1;i<arr.length;i++){
        let newNode=new Node(arr[i])
        current.next=newNode;
        current=newNode
    }
    return head
}
let head=ListNode([1,2,3,4,5,6])
// while(head !== null){
//     console.log(head.data)
//     head=head.next
// }


// middle fund krna hai iska

function Middle(head){
    let slow=head;
    let fast=head;

    while(fast !==null && fast.next !==null){
        slow=slow.next
        fast=fast.next.next
    }
    return slow
}

let g=Middle(head)

while(g !==null){
    console.log(g.data)
    break
}

// Level 2 — Even-length middle
function EvenMiddle(head){
    let slow=head
    let fast=head

    while(fast.next !==null && fast.next.next !== null){
        slow=slow.next
        fast=fast.next.next
    }
    return slow
}
let dg=EvenMiddle(head)

while(dg !==null){
    console.log(dg.data)
    break
}