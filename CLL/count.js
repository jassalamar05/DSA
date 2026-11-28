// Create a Node
class LN {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}
// Create Single-Node Circular List
function Createlist(arr) {
  let head = new LN(arr[0]);
  let current = head;

  for (let i = 1; i < arr.length; i++) {
    let newNode = new LN(arr[i]);

    current.next = newNode;
    current = current.next;
  }
  current.next = head;

  return head;
}

// count the node
function Count(c) {
  let count = 0;
  let current = c;

  while (true) {
    count++;
    current = current.next;
    // jado tuhdaa curent and c baraber ho gye then count nai krna odo tak true cond a couint kri ja bass
    if (current === c) {
      break;
    }
  }
  return count;
}

// Search an Element
function Sel(fas) {
  let current = fas;
  let target = 4;
  let value = false;

  while (current.next !== fas) {
    if (current.data !== target) {
      current = current.next;
      value = false;
    } else {
      value = true;
      break;
    }
  }
  return value;
}
// Find Position of Element
function findIndex(ind) {
  let current = ind;
  let target = 4;
  let p = 0;

  while (current.data !== target) {
    current = current.next;
    p++;
  }
  return p;
}


//find tail

function tail(t){
    let current=t
    let h=t
    let o=[]
    while(current.next !== t){
        current=current.next
    }
    o.push(h.data,current.data)
    return o
}
// Create Circular Linked List
// Create Circular List from Array\
let arr = Createlist([1, 2, 3, 4, 5, 6]);

// Print Circular Linked List
let c = Count(arr);
console.log(c);

// search
let fas = Sel(arr);
console.log(fas);

// idnex
let ind = findIndex(arr);
console.log(ind);

// tail 
let t=tail(arr)
console.log(t)

