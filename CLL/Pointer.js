// Find middle node
// Find previous node of a given value
// Insert before a given node
// Insert after a given node

class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function CreateList(arr) {
  let head = new ListNode(arr[0]);
  let current = head;

  for (let i = 1; i < arr.length; i++) {
    let newNode = new ListNode(arr[i]);

    current.next = newNode;
    current = newNode;
  }
  current.next = head;
  return head;
}

// fucntion traverse
function traverse(array) {
  let current = array;

  while (current.next !== array) {
    current = current.next;
  }
  return array;
}

// middle wala find krna then
function Middle(mid) {
  let slow = arr;
  let fast = arr;

  while (fast.next !== arr && fast.next.next !== arr) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

// reverse
function Reverse(rev) {
  // tail da dekho pehele jake ki ki banuga
  let tail = rev;

  while (tail.next !== rev) {
    tail = tail.next;
  }
  // last tak jaugi tail tailo tail hoju kaam

  let prev = tail; // 4
  let current = rev; //1

  while (current !== tail) {
    let next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  current.next = prev;

  return current;
}

// Split 2 linked lsit
function Split(split) {
  let slow = split;
  let fast = split;

  while (fast.next !== split && fast.next.next !== split) {
    slow = slow.next;
    fast = fast.next.next;
  }

  if (fast.next !== null) {
    fast = fast.next;
  }

  let newSlow = slow;
  let newFast = slow.next;
  newSlow.next = split;
  fast.next = newFast;

  return [split, newFast];
}

//Jospheua problem
function Josphea(jos) {
  let prev = jos;
  let current = jos;
  let k = 2;
  while(current.next !== current) {
    for (let i = 1; i <=k; i++) {
      prev=current
      current=current.next;
    }
    // delete 
    prev.next=current.next
    current=prev.next
  }
     return current.data
}

let arr = CreateList([1, 2, 3, 4, 5, 6, 7]);
let rf = CreateList([1, 2, 3, 4, 5, 6, 7, 8]);

let mid = Middle(arr);
console.log(mid.data);

let array = traverse(arr);

let list = "";

while (array.next !== arr) {
  list += array.data + "->";
  array = array.next;
}
list += array.data + "-> head";
console.log(list);

let rev = Reverse(arr);
let start = rev;
let lists = "";

while (rev.next !== start) {
  lists += rev.data + "->";
  rev = rev.next;
}
lists += rev.data + "-> head";
console.log(lists);

let split = Split(rf);
console.log(Split(split[0]));
console.log(Split(split[1]));
// ede vich null nal deal nai krna hai confusion ho jandi hai thodi jehi

let jos = Josphea(arr);
console.log(jos, "kithe a");
