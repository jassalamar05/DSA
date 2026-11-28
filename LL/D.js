// class define krt
 class Node{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}


//creating a linked list 

function createList(arr){
    let head=new Node(arr[0])
    let current=head;

    for(let i=1; i<arr.length; i++){
        let newNode=new Node(arr[i])

        current.next=newNode;
        current=newNode;
    }
    return head
}

// giving the inout rhat make the array to linked list
let arr=[1,2,3,4,4,4,3,3,1,1,5]
let head=createList(arr)

let count=0;

let current=head;
while(current !== null){
    count++;
    console.log(current.data)
    current=current.next
}
console.log(count , "total ciunt 8 hai")


// k positon wala 
let k=3;
let total=0;
let c=head
for(let i=0;i<k;i++){
    total++
}
console.log(total)


//  Searching
let x=30
let rag=head
let found=false
while(rag !== null){
    if(rag.data === x){
        found=true
        break
    }
    rag=rag.next
}
console.log(found)

// null wala case
function search(head,x){
    let current=head;

    while(current!==null){
        if(current.data ===x){
            return current.data
        }
        current=current.next
    }
    return null
}
console.log(search(head,2))


// / Basiuc sum

function Sum(head){
    let current=head;
    let total=0
    
    while(current !== null){
        total+=current.data
        current=current.next
    }
    return total
}
console.log(Sum(head))


//  ewven values ka node rkna haio isme like toh krloi kya dikkar hai isme
function even(head){
    let curent=head;
    let evenSUm=0;

    while(curent !== null){
        if(curent.data %2 === 0){
            evenSUm+=curent.data
        }
        curent=curent.next
    }
    return evenSUm
}
console.log(even(head))

//Maxsimum value os the nodes
// let arr=[11,2,3,4,5,6,7,8]
function Max(head){
    let current=head;
    let node =-Infinity

    while(current !== null){
        if(current.data > node){
            node=current.data
        }
        current=current.next
    }
    return node
}
console.log(Max(head))


// odd position par jo max hai usko find out kro 

function MaxOdd(head){
    let current=head;
    let node =-Infinity

    while(current !== null){
        if(current.data%2!==0 && current.data > node){
            node=current.data
        }
        current=current.next
    }
    return node
}
console.log(MaxOdd(head))


//Min

function MinOdd(head){
    let current=head;
    let node =Infinity

    while(current !== null){
        if(current.data < node){
            node=current.data
        }
        current=current.next
    }
    return node
}
console.log(MinOdd(head))


// min + odd numbers
function MinOdd(head){
    let current=head;
    let node =Infinity

    while(current !== null){
        if(current.data %2===0 && current.data < node){
            node=current.data
        }
        current=current.next
    }
    return node
}
console.log(MinOdd(head))


// 🔹 6. COUNT
function Count(head){
    let count=0;
    let current=head;

    while(current !== null){
        if(current.data === 4){
            count++
        }
        current=current.next
    }
    return count
}
console.log(Count(head))

//count kro values greater tha x=30;

function maxvalue(head){
    let x=3;
    let count=0
    let current=head;

    while(current !== null){
        if(current.data > x){
            count++
        }
    current=current.next
    }
    return count
}
console.log(maxvalue(head))


// 7. FIND POSITION

function Finding(head){
    let current=head;
    let position=1;

    while(current !== null){
        if(current.data === 2){
            return position
        }
        position++
        current=current.next
    }
    return -1
}
console.log(Finding(head))


// last ocuurence find kro
function LastOccurrence(head) {
    let current = head;
    let position = 0;
    let lastPosition = 0;

    while (current !== null) {

        if (current.data === 5) {
            lastPosition = position;
        }

        position++;
        current = current.next;
    }

    return lastPosition;
}

console.log(LastOccurrence(head));

//  ede vich bass assi ki kita like retutn upadte toh bad dkro bas return postion matter 


//ARRAY TO LINKED LIST
function LL(head){
    let current=head;
    let array=[];

    while(current !== null){
        array.push(current.data)
        current=current.next
    }
    return array
}
console.log(LL(head))


// Array nu assi convert krna hai Linked list mie so

function createList(kala) {
    let head = new Node(0);
    let current = head;

    for (let i = 0; i < kala.length; i++) {
        current.next = new Node(kala[i]);
        current = current.next;
        console.log(current.data)
    }

    return head.next;
}

let kala = [1, 2, 3, 4, 5, 6];
let chitta = createList(kala);


// 🔹 9. COMPARE

// freq find kro pehela
function freq(head){
    let c=0;

    let d=head;

    while(d !== null){
        if(d.data===4){
            c++
        }
        d=d.next
    }
    return c
}
console.log(freq(head))


// linked list mei har unique value ki freq krni hia then hashma use kro

function freqa(head){
    let hashmap=new Map()
    let k=head

    while(k !== null){
        hashmap.set(k.data ,(hashmap.get(k.data) || 0) +1)
        k=k.next
    }
    return hashmap
}
console.log(freqa(head))




/// caomare 2 linked list

class Nodes {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}


// List 1 create karo
function createList1(arr1) {

    let head = new Node(0);
    let current = head;
    let count=0

    for (let i = 0; i < arr1.length; i++) {

        let newNode = new Node(arr1[i]);

        current.next = newNode;
        current = newNode;
        count++
    }
    console.log(count)
    return head.next;
}


// List 2 create karo
function createList2(arr2) {

    let head = new Node(0);
    let current = head;
    let count=0

    for (let i = 0; i < arr2.length; i++) {

        let newNode = new Node(arr2[i]);

        current.next = newNode;
        current = newNode;
        count++
    }
    console.log(count)
    return head.next;
}


// Dono lists compare karo
function compareLists(arr1, arr2) {
    let r=arr1;
    let s=arr2;
    let d1=0;
    let d2=0
    while(r !== null){
        r=r.next
        d1++
    }

    while(s !== null){
        s=s.next;
        d2++
    }

    // check
    if(d1 === d2){
        return true
    }else{
        return false
    }
}
// Function calls
let arr1 = createList1([10, 20, 30]);
let arr2 = createList2([10, 20 , 30]);
console.log(compareLists(arr1,arr2))


// twist hard case ke sab kuch identical and sorted ho
function Comp(arr1, arr2) {
    let r = arr1;
    let s = arr2;

    let d1 = 0;
    let d2 = 0;

    // peheel dekho lenght same hai ke nai ithe hi false krdo !== check krlo 
    while (r !== null) {
        d1++;
        r = r.next;
    }

    while (s !== null) {
        d2++;
        s = s.next;
    }

    if(d1 !== d2){
        return false
    }

    //  ab length same hai 
    //  dono pointers nu leke aao head of arr1 and arr2 te oakt
    r=arr1;
    s=arr2;


    while( r !== null){
        if(r.data !== s.data){
            return false
        }

        r=r.next
        s=s.next
    }
    return true
}

console.log(Comp(arr1,arr2))



//  /////////////////////// cuRRENT + PREVISOUS
// class define krt
 class No{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}


//creating a linked list 

function createList(array){
    let herd=new Node(array[0])
    let current=herd;

    for(let i=1; i<array.length; i++){
        let newNode=new Node(array[i])

        current.next=newNode;
        current=newNode;
    }
    return herd
}

// giving the inout rhat make the arrayay to linked list
let array=[,40,20,10,20,30,40]
let herd=createList(array)

//print kro prev node and next node 
function prevNext(herd){
    let prev=herd;
    let current=herd.next;

    while(current !== null){
        console.log("previous",prev.data, "current",current.data)
        // pointer move thale hikrna hai 
        prev=current
        current=current.next
    }

}
prevNext(herd)


// comparison kro ke kitne nodes greater than prev nodes

function prev(herd){
    let p=head;
    let current=herd.next;

    while(current !== null){
        if(p.data > current.data){
            console.log(p.data,current.data)
        }
            p=current;
        current=current.next

    }
}
prev(herd)




// privious node fund kro 
function prv(herd){
    let prev=herd;
    let current=herd.next;

    while(current !== null){
    if(current.data === 30){
       console.log(prev.data,"prev data",current.data,"current data")
    }
        prev=current;
        current=current.next
    }
}
prv(herd)



//Delete MIdlle 
// let array=[,40,20,10,20,30,40]
function DeleteMiddle(herd){

    let prev=null;
    let slow=herd;
    let fast=herd;
     

    while(fast !== null && fast.next !== null ){
        prev=slow
        slow=slow.next
        fast=fast.next.next
    }
    prev.next = slow.next
    return herd
}

let fd=DeleteMiddle(herd)
while(fd !== null){
    console.log(fd.data)
    fd=fd.next
}

// delet kro specific postion without slow and fast okay easy

function DelteSpex(herd){
    let prev=herd;
    let current=herd.next;

    let fr=30;

    while(current !== null){
        if(current.data === fr){
            prev.next=current.next
            current=current.next
        }else{
            prev=current
            current=current.next
        }
    }
    return herd
}

let r=DelteSpex(herd)
while(r!==null){
    console.log(r.data,"data dekhlo iska")
    r=r.next
}


// delete LAST NODE 
function DeltelAST(herd){
    let prev=herd
    let current=herd
while(current !== null && current.next !== null){
      prev=current
      current=current.next
    
}
    prev.next=current.next
    return herd
}
//  iska toh sahi hai 
let gad=DeltelAST(herd)
while(gad !== null){
    console.log(gad.data)
    gad=gad.next
}


// Delete first cocurance 20


// class define krt
 class Nos{
    constructor(data){
        this.data=data;
        this.next=null;
    }
}


//creating a linked list 

function createList(arra){
    let h=new Node(arra[0])
    let current=h;

    for(let i=1; i<arra.length; i++){
        let newNode=new Node(arra[i])

        current.next=newNode;
        current=newNode;
    }
    return h
}

// giving the inout rhat make the arrayay to linked list
let arra=[,40,20,10,10,,20,20,30,40]
let h=createList(arra)

function Freq1st(h){
    let prev=h
    let current=h.next
    let r=20

    while(current !==null){
        if(current.data === r){
        prev.next=current.next
        //  delete krne ke baddd while ko hi null kar diya hai isme 
        current=null;
        }else{
            prev=current
            current=current.next
        }
    }
     return h
}
let g=Freq1st(h)
while(g!==null){
    console.log(g.data)
    g=g.next
}

// adjecnet node cal kro
//let arra=[40,20,10,10,20,20,30,40]

function adcount(h){
    let prev=h
    let current=h.next;
    let count=0

    while(current !== null){
        if(prev.data === current.data){
            count++
            console.log("prev",prev.data,"next",current.data)
        }
        prev=current;
        current=current.next
    }
    return count
}
console.log(adcount(h))


///adjbacet
function pos(h) {

    let prev = null;
    let current = h;
    let count = 1;
    let del = 3;

    if (del === 1) {
        h = h.next;
        return h;
    }

    while (current !== null) {

        if (count === del) {
            prev.next = current.next;
            break;
        }

        prev = current;
        current = current.next;
        count++;
    }

    return h;
}

let rv = pos(h);

while (rv !== null) {
    console.log("f",rv.data);
    rv = rv.next;
}


// dupcay

function dup(h){
    let prev=h
    let current=h.next;

    while(current !== null){
        if(prev.data === current.data){
        prev.next=current.next
        current=current.next
        }else{
        prev=current;
        current=current.next
        }
    }
    return h
}
let h1=dup(h)
while(h1 !== null){
    console.log(h1.data,"dup")
    h1=h1.next
}

