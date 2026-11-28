class CircularQuuee{
    constructor(size){
        this.size=size; // quque di capacity
        this.queue=new Array(size).fill(-1)
        this.front=-1;
        this.rear=-1;
    }

    // enqu
    enq(value){
        // queue full hia kya 
        if((this.rear+1) % this.size === this.front){
            console.log('queue is full')
            return
        }
        // first elemet ke insert par front kro =0
        if(this.front === -1){
            this.front=0
        }
        // rear ko next position par move kro 
        this.rear=(this.rear+1) % this.size
        // value insert kro
        this.queue[this.rear] =value
    }

    // Dequeues
    deq(){
        // queue is empty
        if(this.front === -1){
            console.log('queue is empty')
            return
        }

        let removed=this.queue[this.front]
        this.queue[this.front]=-1

        if(this.front === this.rear){
            this.front =-1
            this.rear=-1
        }else{
            this.front=(this.front+1) %this.size
        }
        return removed
    }

    deq(){
        // queue empty hai toh remove nai kar sakde hai 
        if(this.front === -1){
            console.log('queue is empty')
            return;
        }
        // remove kruge front wala 
        let removed=this.queue[this.front]
        this.queue[this.front]= -1

        // Agar sirf ek element tha toh dono pointers -1 ho jayenge.
        if(this.front === this.rear){
            this.front=-1
            this.rear=-1
        }else{
            // Otherwise front next index par move karega.
            this.front=(this.front +1)%this.size
        }
        return removed
    }

    getFront(){
        if(this.front === -1){
            return -1
        }

        return this.queue[this.front]
    }

    display(){
        console.log(this.queue)
    }
}

let q = new CircularQuuee(5);


q.enq(10);
q.enq(20);
q.enq(30);

q.display();

console.log("Removed:", q.deq());

q.display();
console.log("Front:", q.getFront());



// Queue circular implementation kro ede ch bas jara dekh ke 
class Circular{
    constructor(size){
        this.front=-1
        this.rear=-1
        this.size=size
        this.queue=new Array(this.size).fill(-1)
    }

    Enq(value){
        // cases handle kro 
        // full hai toh kya krna hai 
        if((this.rear+1)%this.size === this.front){
            console.log('full')
            return
        }
        // siraf ek hi aya then
        if(this.front === -1){
            this.front=0
        }
        // kitne max a sakte hai 
        this.rear=(this.rear+1)%this.size
       
        // push krdo
        this.queue[this.rear]=value

    }
    // dequeue
    Deq(){
        // sab kuch fornt nal deal hona hai hun
        if(this.front === -1){
            console.log('sab kuch khalo hai ')
            return
        }

        // / actual removeal ho reaha hai ede ch
        let removed=this.queue[this.front]
        this.queue[this.front]=-1

        if(this.front === -1){
            this.front=-1
            this.rear=-1
        }else{
            this.front=(this.front+1)%this.size
        }

        return removed
    }
    
    getFront(){
        if(this.front === -1){
            return -1
        }
        return this.queue[this.front]
    }

    dis(){
        console.log(this.queue)
    }
}


let d=new Circular(5)

d.Enq(10)
d.Enq(20)
d.Enq(30)
d.Enq(40)
d.Enq(50)

d.Deq()
d.Enq(60)

d.Deq()
d.Enq(70)

console.log("front",d.getFront())
d.dis()



///////////////// Linked list se kaise hoga//////////////////////

class Node {
    constructor(value) {
        // value augi 
        this.value = value;
        this.next = null;
    }
}

class CircularQueue {
    constructor() {
        // pointer dite front and rear
        this.front = null;
        this.rear = null;
    }

    Enques(value){
        let newNode=new Node(value)

        // check kro if queue is impty
        // borh pointer value nu chaluga and loop marduge 
        if(this.front === null){
            this.front=newNode
            this.rear=newNode

            //create a circular connection
            this.rear.next=this.front
            return
        }

        // conect old rear to ewn nide
        this.rear.next=newNode

        this.rear=newNode

        this.rear.next=this.front

    }


    Dequeues(){
        if(this.front === null){
            console.log('empty hai ')
            return
        }

        // second is front vlaue
        let removed=this.front.value

        if(this.front === this.rear){
            this.front=null
            this.rear=null

            return removed
        }

        // fornt removed then pointer next te krdo 
        this.front=this.front.next

        this.rear.next=this.front

        return removed
    }


    // fonrt
    getFront(){
        if(this.front === null){
            return -1
        }

        return this.front.value
    }

    getRear(){
        if(this.rear === null){
            return -1
        }
        return this.rear.value
    }

    isEmpty(){
        return this.front=null
    }

    display(){
        if(this.front === null){
            console.log("quue is empyt")
            return
        }

        let current=this.front

        while(true){
            console.log(current.value)

            current=current.next

            if(current === this.front){
                break
            }
        }

    }
}

// Testing
let LL = new CircularQueue();

LL.Enques(10);
LL.Enques(20);
LL.Enques(30);

LL.display();          // [10, 20, 30]

console.log(LL.Dequeues()); // 10

LL.display();          // [20, 30]

console.log(LL.getFront()); // 20
console.log(LL.getRear());  // 30
