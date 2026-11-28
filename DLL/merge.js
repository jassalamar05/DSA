class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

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

// merge two sorted linked lsit add in DLL okay
function MergeTwo(left, right) {
  let dummy = new ListNode(0);
  let prev = dummy;
  let current1 = left;
  let current2 = right;

  while (current1 !== null && current2 !== null) {
    if (current1.data < current2.data) {
      prev.next = current1;
      current1.prev = prev;

      prev = current1;
      current1 = current1.next;
    } else {
      prev.next = current2;
      current2.prev = prev;

      prev = current2;
      current2 = current2.next;
    }
  }

  // Agar left mein nodes bach gaye
  if (current1 !== null) {
    prev.next = current1;
    current1.prev = prev;
  }

  // Agar right mein nodes bach gaye
  if (current2 !== null) {
    prev.next = current2;
    current2.prev = prev;
  }
  return dummy.next;
}

// Create two sorted DLLs
let left = CreateLinked([1, 3, 5]);
let right = CreateLinked([2, 4, 6]);
// Merge
let das = MergeTwo(left, right);
// Convert to array
let ras = [];
let gets = das;
while (gets !== null) {
  ras.push(gets.data);
  gets = gets.next;
}
console.log(ras);
