// Monotonic Increasing

class Queue {
  constructor(value) {
    this.value = value;
    this.queue = [];
  }

  enq(value) {
    while (this.queue.length > 0 && this.queue[this.queue.length - 1] > value) {
      // Lekin Monotonic Queue mein ek special requirement hai:
      // humein rear se bhi elements remove karne padte hain.
      this.queue.pop();
    }
    this.queue.push(value);
  }

  dequeue(value) {
    while (this.queue.length > 0 && this.queue[this.queue.length - 1] < value) {
      this.queue.shift();
    }
    this.queue.push(value);
  }

  display() {
    console.log(this.queue);
  }
}

const k = new Queue(5);
const m = new Queue(5);
k.enq(1);
k.enq(2);
k.enq(0);
k.enq(4);
k.enq(2.1);

m.dequeue(2);
m.dequeue(4);
m.dequeue(6);
m.dequeue(2);
m.dequeue(8);

k.display();
m.display();

// we just used here double ended queue in this operatiosn

// Lets do a deque from here right
class Deque {
  constructor(value) {
    this.value = value;
    this.arr = [];
  }

  P(value) {
    this.arr.push(value);
  }

  Pop() {
    this.arr.pop();
  }

  Unshidt(value) {
    this.arr.unshift(value);
  }

  Shift() {
    this.arr.shift();
  }

  display() {
    console.log(this.arr);
  }
}

const K = new Deque(4);
K.P(1);
K.P(2);
K.P(3);
K.P(4);

K.Pop();

K.Unshidt(3);
K.Shift();

K.display();

// Q3. Remove all greater elements from rear
// Task: Given Deque [2, 5, 7, 9], incoming value 6 hai.
// Rear se saare elements remove karo jo 6 se bade hain. Phir 6 insert karo.

class S {
  constructor(value) {
    this.value = value;
    this.arr = [];
  }

  Enq(value) {
    this.arr.push(value);
  }

  Display() {
    console.log(this.arr);
  }

  RemoveRear(value) {
    while (this.arr.length > 0 && this.arr[this.arr.length - 1] > value) {
      this.arr.pop();
    }
    this.arr.push(value);
  }
}
const nm = new S(4);
nm.Enq(2);
nm.Enq(5);
nm.Enq(7);
nm.Enq(9);
nm.RemoveRear(6);
nm.Display();

// Q4. Remove all smaller elements from rear
// Task: Given Deque [9, 7, 5, 3], incoming value 6 hai.
// Rear se saare elements remove karo jo 6 se chhote hain.
//  Phir 6 insert karo.

// Done yeh bhi same just sign nu reverse krna hai ede ch

// Level 2: Min Queue and Max Queue
// Q5. Maintain Minimum Element at Front
// Task: Aisi Deque implement karo jisme minimum element hamesha front par ho.

// Deque: [2, 5]
// getMin(): 2

class Min {
  constructor(value) {
    this.value = value;
    this.arr = [];
  }

  Enq(value) {
    this.arr.push(value);
  }

  Display() {
    console.log(this.arr);
  }

  RemoveRear(value) {
    while (this.arr.length > 0 && this.arr[this.arr.length - 1] > value) {
      this.arr.pop();
    }
    this.arr.push(value);
  }

  dequeue() {
    return this.arr.shift();
  }

  Mini() {
    let min = Infinity;
    for (let i = 0; i < this.arr.length; i++) {
      min = Math.min(min, this.arr[i]);
    }
    return min;
  }
}
const Mininmun = new Min(4);

Mininmun.Enq(2);
Mininmun.Enq(5);
Mininmun.Enq(7);
Mininmun.Enq(9);
Mininmun.RemoveRear(6);
console.log(Mininmun.Mini());
Mininmun.dequeue();
console.log(Mininmun.Mini());
Mininmun.Display();

// Q9. Min Queue – Get Minimum in O(1)

class MinQueue {
  constructor() {
    this.queue = [];
    this.minDeque = [];
  }

  enqueue(value) {
    this.queue.push(value);

    while (
      this.minDeque.length > 0 &&
      this.minDeque[this.minDeque.length - 1] > value
    ) {
      this.minDeque.pop();
    }

    this.minDeque.push(value);
  }

  dequeue() {
    if (this.queue.length === 0) return null;

    let removed = this.queue.shift();

    if (removed === this.minDeque[0]) {
      this.minDeque.shift();
    }

    return removed;
  }

  getMin() {
    return this.minDeque.length > 0 ? this.minDeque[0] : null;
  }
}

const q = new MinQueue();

q.enqueue(7);
q.enqueue(4);
q.enqueue(9);
q.enqueue(2);

console.log(q.getMin()); // 2

q.dequeue();

console.log(q.getMin()); // 2

// Stack with deque

function Stack(arr, k) {

}
console.log(Stack([1, 2, -3, 4, 5, 6], 3));

