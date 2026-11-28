// ======================================
// DOUBLY LINKED LIST
// ======================================

// class is used to define the linked list = structure of the node of the linked list
// behave kasie karegha
//  store kya kya krega isme like that stuf okay
class ListNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

// ======================================
// CREATE DLL — DON'T TOUCH
// ======================================

// is is makintg your array into the linked list
function createList(arr) {
  // peheli node appki ayegi head par pehela
  let head = new ListNode(arr[0]);
  let current = head;

  // loop ka dekho system like how it is interacting wiht it
  for (let i = 1; i < arr.length; i++) {
    // jehri ve new node awe odoe nal ahh fucntionlaity lado bass
    let newNode = new ListNode(arr[i]);

    current.next = newNode;
    newNode.prev = current;

    current = newNode;
  }
  // current tuhada jauga null tka so that assi retun kita head
  return head;
}

// ======================================
// QUESTION: TRAVERSE FORWARD
// ======================================

function traverse(head) {
  let current = head;

  while (current !== null) {
    current = current.next;
  }
  return head;
}

function backwardTraversal(head) {
  let tail = head;

  while (tail.next !== null) {
    tail = tail.next;
  }
  return tail;
}

// searching kro abb find out like what cna you do
function searching(head, target) {
  // find kro ke 20 hai then return kro true its eay
  let current = head;

  while (current !== null) {
    current = current.next;

    if (current.data === target) {
      return true;
    } else {
      return false;
    }
  }
}

// lenght of the linked list
function length(head) {
  let current = head;
  let count = 0;

  while (current !== null) {
    current = current.next;
    count++;
  }
  return count;
}

// insert at the head

function inserthead(head) {
  let add = new ListNode(100);
  let current = head;

  if (head === null) {
    return add;
  }

  add.next = current;
  current.prev = add;

  current = add;
  return current;
}

//Insert at End / Tail
function InsertionEnd(head) {
  let Nd = new ListNode(300);

  let current = head;

  while (current !== null && current.next !== null) {
    current = current.next;
  }

  current.next = Nd;
  Nd.prev = current;
  current = Nd;
  return head;
}

// at specific postion kite bhi daal sakde hai
function specific(head) {
  let target = 2;
  let count = 0;
  let newNode = new ListNode(3);

  let current = head;

  while (current !== null) {
    if (count !== target) {
      count++;

      current = current.next;
    } else {
      // pehele original next save
      let temp = current.next;

      // current ka next =newNode
      current.next = newNode;

      // NewNode ka previous =current
      newNode.prev = current;

      //new node attach with next

      newNode.next = temp;

      if (temp !== null) {
        temp.prev = newNode;
      }
      break;
    }
  }
  return head;
}

//  INSERTTION BEFOR(E  A GIVEN VALUES
function befValu(head) {
  let current = head;
  let newNode = new ListNode(900);

  while (current !== null) {
    if (current.data !== 20) {
      current = current.next;
    } else {
      let temp = current.prev;

      current.prev = newNode;
      newNode.next = current;

      newNode.prev = temp;
      temp.next = newNode;

      if (temp != null) {
        temp.prev = newNode;
      }
      break;
    }
  }
  return head;
}

// After Value

function AfterVal(head){
    // same as the above quetions   
}


// multiple nodes

function multiple(arr){
  let current=arr
  let pnode=new ListNode(30)
  let knode=new ListNode(40)
  let target=20

  while(current !=null){
    if(current.data !== target){
      current=current.next
    }
    else{
    let temp=current.next

    current.next=pnode
    pnode.prev=current

    pnode.next=knode
    knode.prev=pnode

    knode.next=temp
    temp.prev=knode

    if(temp !==null){
      temp.prev=knode
    }
    break
  }
  }
  return arr
}
// ======================================
// TEST CASE
// ======================================
// head => array
let head = createList([10, 20, 30, 40]);
let arr=createList([10,20,50])
// ======================================
// AUTOMATIC OUTPUT
// ======================================
let result = []; // ede cgh push krdo data nu so that woh lagge same like your DLL
let current = traverse(head);
while (current !== null) {
  result.push(current.data);
  current = current.next;
}
console.log(result);
// Expected:
// [10, 20, 30, 40]

// baackward compatibility
let back = [];
let current2 = backwardTraversal(head);
// while (current2 !== null) {
//     back.push(current2.data);
//     current2 = current2.prev;
// }
// console.log(back);\
while (current2 !== null) {
  back.push(current2.data);
  current2 = current2.prev;
}
console.log(back);

// searching things herhe
console.log(searching(head, 20));

// return count
console.log(length(head));

// insert at thje head
let insert = [];
let heads = inserthead(head);
while (heads !== null) {
  insert.push(heads.data);
  heads = heads.next;
}
console.log(insert);

// end mei insert krdega
let insEnd = [];
let hd = InsertionEnd(head);
while (hd !== null) {
  insEnd.push(hd.data);
  hd = hd.next;
}
console.log(insEnd);

// at specific positoon

// end mei insert krdega
let anypos = [];
let any = specific(head);
while (any !== null) {
  anypos.push(any.data);
  any = any.next;
}
console.log(anypos);

// end mei insert krdega
let beforeVal = [];
let before = befValu(head);
while (before !== null) {
  beforeVal.push(before.data);
  before = before.next;
}
console.log(beforeVal);

// muiltiple nodes
let mul = [];
let m = multiple(arr);
while (m !== null) {
  mul.push(m.data);
  m = m.next;
}
console.log(mul);
