class ListNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

// creating a lost

function CreateList(arr) {
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    let newNode = new ListNode(arr[i]);

    //  creating links
    current.next = newNode;
    newNode.prev = current;

    current = newNode;
  }
  return head;
}

let arr = CreateList([10, 20, 30, 40, 50, 60]);