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
//  remove dup oka
function removeDup(head) {
  let current = head;

  while (current !== null && current.next !== null) {
    if (current.data === 2) {
    

      let newNode = current.next;
      let prevNode = current.prev;

      // agar curent head hao appkaaa
      if (current === head) {
        current = newNode;
      }

      if (prevNode === null) {
        prevNode.next = newNode;
      }else{
        prevNode.next=newNode
      }

      if (newNode !== null) {
        newNode.prev = prevNode;
      }
      // move forward
      current = newNode;
    } else {
      current = current.next;
    }
  }
  return head;
}
let head = createDLL([1, 2, 2, 3, 4, 5, 7, 3, 4, 5]);
let tar = removeDup(head);
let ot = [];
while (tar !== null) {
  ot.push(tar.data);
  tar = tar.next;
}
console.log(ot);
