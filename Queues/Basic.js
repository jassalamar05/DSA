// . Basic Queue – 4 Questions
// 1. Implement Queue using Array.
let queue=[]

queue.push(10)
queue.push(20)

// remove from top
queue.shift()

// first return
console.log(queue[0])

// check krna empty hai ke nai 
console.log(queue.length===0?"yes":"no")

//display sare elemetn leke aao
// Method 1: Direct
console.log(queue);

// Method 2: Loop
for (let ch of queue) {
    console.log(ch);
}

// Method 3: Store in another array
let r = [];

for (let ch of queue) {
    r.push(ch);
}

console.log(r);


console.log(queue)

// // // // // // // // // Class ki help se kro isko

// Blueprint
class Queue{
    constructor(){
        this.queue=[];
    }

    enqueue(array){
        this.queue.push(array)
    }

    display(){
        console.log(this.queue)
    }

    dequeue(){
        this.queue.shift()
    }

    peak(){
        console.log(this.queue[0])
    }

    isempty(){
        console.log(this.queue.length === 0?"yes":"no")
    }
}

let e=new Queue()
e.enqueue(10)
e.enqueue(20)
e.enqueue(100)

e.dequeue()

e.peak()
e.display()

e.dequeue()
e.dequeue()
e.isempty()



// 2.ue Implement Queue using Linked List.

// 1. Node Class
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

// 2. Queue Class
class Queues {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    // 1. Enqueue - Insert at Rear
    enqueue(value) {
        let newNode = new Node(value);

        if (this.front === null) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }
    }

    // 2. Dequeue - Remove from Front
    dequeue() {
        if (this.front === null) {
            return "Queue is Empty";
        }

        let removed = this.front.value;

        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        return removed;
    }

    // 3. Peek - Return First Element
    peek() {
        if (this.front === null) {
            return "Queue is Empty";
        }

        return this.front.value;
    }

    // 4. isEmpty - Check Empty
    isEmpty() {
        return this.front === null;
    }

    // 5. Display - Print All Elements
    display() {
        let current = this.front;

        let result = [];

        while (current !== null) {
            result.push(current.value);
            current = current.next;
        }

        console.log(result.join(" -> "));
    }
}

// 3. Create Queue Object
let q = new Queues();

// 4. Enqueue
q.enqueue(10);
q.enqueue(20);
q.enqueue(30);
q.enqueue(40);

// 5. Display
q.display();
// 10 -> 20 -> 30 -> 40

// 6. Dequeue
console.log(q.dequeue());
// 10

q.display();
// 20 -> 30 -> 40

// 7. Peek
console.log(q.peek());
// 20

// 8. isEmpty
console.log(q.isEmpty());
// false


// Reverse  A quque
function reverse(arr){
    let stack=[]

    while(arr.length>0){
        stack.push(arr.shift())
    }
    // stack se element waps Queue mei dalo
    while(stack.length >0){
        arr.push(stack.pop())
    }
    return arr
}
console.log(reverse([1,2,3,4,5]))


//Interleave First Half with Second Half of Queue.


function interleave(Ques) {

    let first = [];
    let second = [];
    let result = [];

    let half = Ques.length / 2;

    // Step 1: First half store karo
    for (let i = 0; i < half; i++) {
        first.push(Ques[i]);
    }

    // Step 2: Second half store karo
    for (let i = half; i < Ques.length; i++) {
        second.push(Ques[i]);
    }

    // Step 3: Dono ko alternate combine karo
    for (let i = 0; i < half; i++) {
        result.push(first[i]);
        result.push(second[i]);
    }

    return result;
}

let Ques = [1, 2, 3, 4, 5, 6];

console.log(interleave(Ques));
