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
// normal revese kida houga how to do the reversal check it out okay
function reverse(arr){
    // dummy node kyoki arr change ho sakda hai so make a dummy node
    let current=arr;
    let prev=null

    while(current !==null){
        let next=current.next  //2
        // 1->0
        //current=1
        //curent.next = 1-> current .prev=null
        // 1->null
        current.next=current.prev
        // current da prev ie      2<-1
        current.prev=next
        // 0-> -<1    
        //prev=1
        //current=2
         prev=current
        current=next
    }
      
    return prev
}
let arr = createDLL([1, 2, 3, 4, 5]);
let yo=reverse(arr)

// converting it inot Array
let rev=[]
while(yo !== null){
    rev.push(yo.data)
    yo=yo.next
}
console.log(rev)