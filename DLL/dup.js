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

// Delete Duplicates
function DupDel(head) {
  let seen = new Set();
  let current = head;

  while (current !== null) {
    if (!seen.has(current.data)) {
      seen.add(current.data);
      current = current.next;
    }
    // dup a ghya thne
    else {
      let newHead = current.next;
      let prevHead = current.prev;

      if (newHead !== null) {
        newHead.prev = prevHead;
      }

      if (prevHead !== null) {
        prevHead.next = newHead;
      }

      if (current === head) {
        head = newHead;
      }

      current = newHead;
    }
  }
  return head;
}
function DupDel1(head2) {
  let current = head2;

  // First 1 ko skip karo
  while (current !== null && current.data !== 1) {
    current = current.next;
  }

  // 1 mila hi nahi
  if (current === null) {
    return head2;
  }

  // First 1 ke baad wala node
  current = current.next;

  // Sirf ek duplicate 1 delete karo
  while (current !== null) {
    if (current.data === 1) {
      let nextNode = current.next;
      let prevNode = current.prev;

      prevNode.next = nextNode;

      if (nextNode !== null) {
        nextNode.prev = prevNode;
      }

      break;
    }

    current = current.next;
  }

  return head2;
}
// Create DLL
let arr = [1, 1, 1, 1, 1, 2, 2, 3, 3, 4, 5, 5, 5, 5, 6, 6];


let head2 = CreateLinked(arr);

let res = DupDel1(head2);

let output = [];
let current = res;

while (current !== null) {
    output.push(current.data);
    current = current.next;
}

console.log(output);