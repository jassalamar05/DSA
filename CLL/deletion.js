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
    // creationg a new node jo bhi augi ede ch
    let newNode = new ListNode(arr[i]);

    current.next = newNode;
    current = newNode;
  }
  current.next = head;
  return head;
}

//deletion
function deletion(del) {
  let current = del;
  // alst tak jao pehela okay a sab
  while (current.next !== del) {
    current = current.next;
  }
  // new head par jao
  let newHead = del.next;
  current.next = newHead;
  return newHead;
}

// alst node
function lastNode(last) {
  let current = last;

  while (current.next.next !== last) {
    current = current.next;
  }
  current.next = last;

  return last;
}

let arr = CreateList([1, 2, 3, 4, 5, 6]);
let del = deletion(arr);

let d = del;
let bf = "";

while (d.next !== del) {
  bf += d.data + "->";
  d = d.next;
}
bf += d.data + "->head";
console.log(bf);

// last npde
let last = lastNode(del);
let current = last;
let po = "";

while (current.next !== last) {
  po += current.data + "->";
  current = current.next;
}
po += current.data + "->head";
console.log(po);

// new list node
class Lndoe {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

// create a node

function Cl(arrs) {
  let head = new Lndoe(arrs[0]);
  let current = head;

  for (let i = 1; i < arrs.length; i++) {
    let newNode = new Lndoe(arrs[i]);

    current.next = newNode;
    current = newNode;
  }
  current.next = head;
  return head;
}

// fuinction of delete node
function DI(delI) {
  let current2 = delI;
  let target = 4;
  while (current2.next.data !== target) {
    current = current.next;
    // 3 ko deleet kro peheel uske agge wala save rko then
    current2 = current2.next;
  }
  current2.next = current2.next.next;
  return delI;
}

// Delete o Occurrences
function AllOccurance(o) {
  let current = o;
  let target = 4;

  while(current.next !== o){
    if(current.next.data === target){
      current.next=current.next.next
    }else{
      current=current.next
    }
  }
  // last node ko dekho 
  if(current.next.data === target){
    current.next=current.next.next
  }
  
  return o;
}

// Delete first occurrence
function FirstOcuureance(Fo){
  let current=Fo
  let target=4;
  
  while(current.next !== Fo){
    if(current.next.data === target){
      current.next=current.next.next
      break
    }else{
      current=current.next
    }
  }
  return Fo
}
// lsit of the ndoe realteed to tit
let arrs = Cl([1, 2, 3, 4, 5]);
let rag = Cl([1, 2, 3, 4, 4, 4, 4, 4, 4, 5]);


let pl= Cl([1,2,3,4,4,4,5,5,5])
let Fo=FirstOcuureance(pl)

let delI = DI(arrs);
let o = AllOccurance(rag);

let ras = delI;
let rg = "";

while (ras.next !== delI) {
  rg += ras.data + "->";
  ras = ras.next;
}
rg += ras.data + "->head";
console.log(rg);

// all occuracne
let kal = rag;
let occ = "";

while (kal.next !== rag) {
  occ += kal.data + "->";
  kal = kal.next;
}
occ += kal.data + "->head";
console.log(occ);

// Delete first occurrence
// all occuracne
let ajj = pl;
let al = "";

while (ajj.next !== pl) {
  al += ajj.data + "->";
  ajj = ajj.next;
}
al += ajj.data + "->head";
console.log(al);