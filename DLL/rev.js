class ListNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

// creating a lost

function CreateList(arr) {
  let head = new ListNode(arr[0]);
  let current = head;
  for (let i = 1; i < arr.length; i++) {
    let newNode = new ListNode(arr[i]);

    //  creating links
    current.next = newNode;
    newNode.prev = current;

    current = newNode;
  }
  return head;
}
// // reverse array banlo uska ek
// function reverseDLL(arr) {
//   let current = arr;
//   let newHead = null;

//   while (current !== null) {
//     let next = current.next;
//     current.next = current.prev;
//     current.prev = next;

//     newHead = current;
//     current = next;
//   }
//   return newHead;
// }

// k reverse tak pehele k tak jao usnu reverse krke nest nal jidfi
// [1,2,3,4,5]    =>    [1,4,3,2,5]
// function DLR(arr, left, rigth) {
//   // dummy noide
//   let dummy = new ListNode(0);
//   dummy.next = arr;
//   let prev = dummy;
//   let current = arr;
//   // left banao
//   //right banao
//   for (let i = 1; i < left; i++) {
//     prev = current;
//     current = current.next;
//   }

//   // reverse kro
//   let save=prev

//   let middle=null

//   for(let i=left ;i<=rigth ;i++){
//     let next=current.next

//     current.next=middle

//     middle=current

//     current=next
//   }
//   //left connect kro
//   save.next=middle
//   //right connect kro

//   let rights=middle
//   while(rights.next !== null){
//     rights=rights.next
//   }
//   rights.next=current
//   return dummy.next
// }



// check kro pehele k group tak Jnana hai ke nai jana hai 
function Kgroup(arr,k){
   
    let current=arr
    let previousTail=null
    let newHead=null

    // k group slabo jara
    while(current !==null){
        // check kro noeds are aviable or not
        let check=current
        let count=0;

        while(check !==null && count<k){
            check=check.next
            count++
        }

        // k nodes avaible
        if(count<k){
            break
        }

        // group reverse tail 

        let GruopStart=current

        let prev=null
        let RC=0;

        while(RC<k){
            let next=current.next
            current.next=prev
            prev=current
            current=next
            RC++
        }

        if(newHead === null){
            newHead=prev
            newHead.prev=null
        }

        if(previousTail !== null){
            previousTail.next=prev
            prev.prev=previousTail
        }
        
        GruopStart.next=current

        if(current !==null){
            current.prev=GruopStart
        }
        previousTail=GruopStart
    }
    return newHead
}
// lsit dekhlo edi ake jara
let arr = CreateList([10, 20, 30, 40, 50, 60]);
// let rev = reverseDLL(arr);
let krev = Kgroup(arr, 2);
// revering array
// let gas = [];
// while (rev !== null) {
//   gas.push(rev.data);
//   rev = rev.next;
// }
// console.log(gas);

let kgas = [];
while (krev !== null) {
  kgas.push(krev.data);
  krev = krev.next;
}
console.log(kgas);
