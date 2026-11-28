//  sorted linked list Pair Sum
// Given Sorted a DLL 

class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

// Create Doubly Linked List
function CreateLinked(arr) {
  let head = new ListNode(arr[0]);

  let current = head;

  for (let i = 1; i < arr.length; i++) {
    let newNode = new ListNode(arr[i]);

    current.next = newNode;
    newNode.prev = current;

    current = current.next;
  }

  return head;
}
// par SUM
function PairSum(arr,target){
    // left node and right node find kro
    let left=arr
    let right=arr

    // roght a gya tuhdaa right par ok
    while(right.next !== null){
        right=right.next
    }

    let result=[]
    while(left !== right && left.prev !== right){
        let Sum=left.data+right.data

        if(Sum === target){
       result.push([left.data , right.data])
            left=left.next
            right=right.prev
        }
        else if(Sum< target){
            left=left.next
        }else{
            right=right.prev
        }
    }
    return result
}

let arr=CreateLinked([1,2,3,4,5,6,7,8,9])
let head=PairSum(arr,9)

console.log(head)