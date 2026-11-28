class ListNode {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// creating a CLL
function CreateList(arr) {
  let head = new ListNode(arr[0]);
  let current = head;

  for (let i = 1; i < arr.length; i++) {
    // creationg a new node jo bhi augi ede ch
    let newNode = new ListNode(arr[i]);

    current.next = newNode;
    current = newNode;
  }
  current.next = head;
  return head;
}
// insert at the begining
function insertion(h) {
  let current = h;
  let newNode = new ListNode(10);

  while (current.next !== h) {
    current = current.next;
  }
  current.next = newNode;
  newNode.next = h;
  return newNode;
}

// tail inserttion
function Tail(t) {
  let current = t;
  let newNode = new ListNode(100);
  while (current.next !== t) {
    current = current.next;
  }

  current.next = newNode;
  newNode.next = t;

  return t;
}

// specific pattern
function Specific(p) {
  let target = 2;
  let count = 0;
  let current = p;
  let newNode = new ListNode(500);

  while (current.next !== p && count !== target) {
    current = current.next;
    count++;
  }
  let rs = current.next;
  current.next = newNode;
  newNode.next = rs;
  return p;
}

// before node
function beforeNode(bef){
    let current=bef
    let target=3
    let newNode=new ListNode(666)
    while(current.next!==bef && current.next.data !==target){
        current=current.next
    }
    let lk=current.next
    current.next=newNode
    newNode.next=lk

    return bef
}


let arr = CreateList([1, 2, 3, 4, 5]);

let h = insertion(arr);
let t = Tail(arr);
let p = Specific(arr);
let bef=beforeNode(arr)

let curr = h;
let ds = "";

while (curr.next !== h) {
  ds += curr.data + "->";
  curr = curr.next;
}
ds += curr.data + "->head";
console.log(ds);

//tail kr liye
let tails = t;
let ts = "";

while (tails.next !== t) {
  ts += tails.data + "->";
  tails = tails.next;
}
ts += tails.data + "->head";
console.log(ts);

// specific position
let spec = p;
let ps = "";

while (spec.next !== p) {
  ps += spec.data + "->";
  spec = spec.next;
}
ps += spec.data + "->head";
console.log(ps);
// specidic node ke agge dekho jake

let value = bef;
let bf = "";

while (value.next !== bef) {
  bf+= value.data + "->";
  value = value.next;
}
bf+= value.data + "->head";
console.log(bf);

// tail in create list only agge nai jana yahi par solve krlo
