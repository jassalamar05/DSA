// Queue using Array ?

// Array create then usme se quque wale opertsion krkr ququq banai

class Queue {
  constructor() {
    this.arr = [];
  }

  enquque(value) {
    this.arr.push(value);
  }

  dequeue() {
    if (this.arr.length === 0) {
      return "Queue is empty";
    }

    return this.arr.shift();
  }

  peek() {
    if (this.arr.length === 0) {
      return "Queue is empty";
    }
    return this.arr[0];
  }

  isEmpty() {
    if (this.arr.length === 0) {
      return "khali hai ";
    } else {
      return " na na bai ji ";
    }
  }

  display() {
    console.log(this.arr);
  }
}

let Q = new Queue();
Q.enquque(10);
Q.enquque(20);
Q.enquque(30);

Q.dequeue();

Q.peek();

console.log(Q.isEmpty());

Q.display();

// Implement Queue using Linked List
// Linekd list banwalo

// as node consisits of data anc next

// Enquqe opretaions
class Node {
  // node consisits of data and address
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class Que {
  constructor() {
    this.front = null; // deletion
    this.back = null; // insertion
  }

  // enqueue
  Enq(value) {
    // enter kruga from back side
    let newNode = new Node(value);

    // check kro ke kya queue hegi hai
    if (this.front === null && this.back === null) {
      this.front = newNode;
      this.back = newNode;
      return;
    } else {
      this.back.next = newNode;
      this.back = newNode;
    }
  }

  //Dequq
  Deq() {
    if (this.front === null && this.back === null) {
      return "khali ha isab kuch";
    }

    let removed = this.front.data;
    this.front = this.front.next;

    if (this.front === null) {
      this.back = null;
    }

    console.log(removed);
  }

  //PEAK

  peek() {
    // chek kro quue empty hai ke na
    if (this.front !== null) {
      return this.front.data;
    }
  }

  isempty() {
    if (this.front === null && this.back === null) {
      return "it is empty";
    } else {
      return "not empty kuch hai abhi";
    }
  }
  // Display check kro ke value a gyi ke nai
  Display() {
    // ek ququ banalo
    let queue = [];

    let current = this.front;

    while (current !== null) {
      queue.push(current.data);
      current = current.next;
    }
    console.log(queue);
  }
}

let ok = new Que();
ok.Enq(10);
ok.Enq(20);
ok.Enq(30);

console.log(ok.peek());

console.log(ok.isempty());

ok.Deq();
ok.Display();

// 2 stack banao jo hanle kro quueue opertioans
class MyQueue {
  constructor() {
    this.stack1 = [];
    this.stack2 = [];
  }

  push(val) {
    this.stack1.push(val);
    console.log("After push:", this.stack1);
  }

  // popp
  pop() {
    console.log("Before:", this.stack1, this.stack2);

    if (this.stack2.length === 0) {
      while (this.stack1.length > 0) {
        let value = this.stack1.pop();
        console.log("Popped from stack1:", value);
        this.stack2.push(value);
        console.log("After transfer:", this.stack1, this.stack2);
      }
    }

    if (this.stack1.length === 0 && this.stack2.length === 0) {
      return undefined;
    }

    let del = this.stack2.pop();

    console.log("Deleted from queue:", del);

    return del;
  }

  peek() {
    while (this.stack1.length > 0 && this.stack2.length === 0) {
      this.stack2.push(this.stack1.pop());
    }
    let top = this.stack2[this.stack2.length - 1];
    return top;
  }

  empty() {
    return this.stack1.length === 0 && this.stack2.length === 0;
  }

  display() {
    console.log([this.stack1, this.stack2]);
  }
}

let my = new MyQueue();

my.push(10);
my.push(20);
my.push(30);

my.pop();

console.log(my.peek());

console.log(my.empty());

my.display();

// Reverese a QUue
function reverseQueue(q) {
  let stack = [];

  // Queue -> Stack
  while (q.length > 0) {
    stack.push(q.shift());
  }

  // Stack -> Queue
  while (stack.length > 0) {
    q.push(stack.pop());
  }

  return q;
}

console.log(reverseQueue([10, 20, 30, 40]));
// [40, 30, 20, 10]

// Reverse First K Elements of Queue
// k =2 hai then first 2 reverse kro and baki sare push krdo

function ReversE(Shimar) {
  let rev = [];
  let rest = [];

  // sab tph pehela rev ch push kro k elemetns
  for (let i = 0; i < Shimar.length; i++) {
    console.log(Shimar[i]);
  }
  return Shimar;
}
console.log(ReversE([1, 2, 3, 4, 5]));

// Revereing k
function RevK(arr, k) {
  let stack = [];
  let rev = [];

  while (arr.length > 0) {
    stack.push(arr.shift());
  }

  // stack toh top checko
  for (let i = 0; i < k; i++) {
    rev.push(stack.shift());
  }

  let left = 0;
  let right = rev.length - 1;

  while (left <= right) {
    let temp = rev[left];
    rev[left] = rev[right];
    rev[right] = temp;

    left++;
    right--;
  }

  while (rev.length > 0) {
    stack.unshift(rev.pop());
  }

  return stack;
}
console.log(RevK([1, 2, 3, 4, 5], 2));

// Using clas methods

class Queuesp {
  constructor() {
    this.arr = [];    // Original Queue
    this.stack = []; // First K elements store honge
    this.temp = [];  // Reversed elements store honge
    this.k = 2;      // First 2 elements reverse karne hain
  }

  // STEP 1: First K elements Queue se remove karo
  deq() {
    for (let i = 0; i < this.k; i++) {

      // Initial: arr = [10,20,30,40,50]
      // i = 0: 10 remove hoga, stack mein jayega
      // arr   = [20,30,40,50]
      // stack = [10]

      // i = 1: 20 remove hoga, stack mein jayega
      // arr   = [30,40,50]
      // stack = [10,20]

      this.stack.push(this.arr.shift());
    }
  }

  // Enqueue: Queue ke rear mein element insert
  enq(val) {
    this.arr.push(val);
  }

  // STEP 2: Stack ke elements reverse karo
  rev() {
    while (this.stack.length > 0) {

      // Initial:
      // stack = [10,20]
      // temp  = []

      // 1st iteration: pop 20
      // stack = [10]
      // temp  = [20]

      // 2nd iteration: pop 10
      // stack = []
      // temp  = [20,10]

      this.temp.push(this.stack.pop());
    }
  }

  // STEP 3: Reversed elements Queue mein wapas daalo
  combine() {
    while (this.temp.length > 0) {

      // Initial:
      // arr  = [30,40,50]
      // temp = [20,10]

      // 1st iteration:
      // temp = [10]
      // arr  = [30,40,50,20]

      // 2nd iteration:
      // temp = []
      // arr  = [30,40,50,20,10]

      this.enq(this.temp.shift());
    }
  }

  // STEP 4: Remaining elements ko rotate karo
  rotate() {

    // Queue length = 5
    // K = 2
    // Remaining = 5 - 2 = 3

    let remaining = this.arr.length - this.k;

    while (remaining > 0) {

      // 1st rotation:
      // 30 front se niklega aur rear mein jayega
      // [40,50,20,10,30]

      // 2nd rotation:
      // 40 front se niklega aur rear mein jayega
      // [50,20,10,30,40]

      // 3rd rotation:
      // 50 front se niklega aur rear mein jayega
      // [20,10,30,40,50]

      this.arr.push(this.arr.shift());

      remaining--;
    }
  }

  // Final Queue return karo
  show() {
    return this.arr;
  }
}

// Object creation
let g = new Queuesp();

// Queue mein elements insert
g.enq(10);
g.enq(20);
g.enq(30);
g.enq(40);
g.enq(50);

// Operations execute in sequence
g.deq();
g.rev();
g.combine();
g.rotate();

console.log(g.show());

// Output: [20,10,30,40,50]
