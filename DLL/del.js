class ListNode{
    constructor(data){
        this.data=data
        this.prev=null;
        this.next=null;
    }
}

// creating a lost 

function CreateList(arr){
    let head=new ListNode(arr[0])
    let current=head;
    for(let i=1;i<arr.length;i++){
        let newNode=new ListNode(arr[i])

        //  creating links
        current.next=newNode
        newNode.prev=current

        current=newNode
    }
    return head
}

// fucntrions of deletion kidda hougai DLL ch

function deleteHead(arr){
    let current=arr;
    let temp=current.next;
    temp.prev=current.prev;
    return temp;
}

// at the end 

function DeleteTail(head){
    let current=head
    while(current !=null && current.next!==null){
        // last te a gya ok mai theek hai
        current=current.next
    }

    let ras=current.prev
    ras.next=null
    return head
}

//postion nal dekhlo okay
function deletePositon(any){
    let current =any
    let target=2;
    let count=0;

    while(current !==null){
        if(count !== target){
            current=current.next
            count++
        }
        else{
            let temp=current.next
            current.prev.next=temp
            temp.prev=current.prev

            break
        }
    }
    return any
}

// before valies
function BeforeValue(bef){
    let current=bef
    let target=30

    while(current !== null){
        if(current.data !== target){
            current=current.next

        }else{

            let temp=current.prev
            temp.prev.next=current
            current.prev=temp.prev

            break
        }
    }
    return bef
}

//  DELETE VALUES deklho ede jake

function DeleteVakue(bef){
    let current=bef

    let target=30

    while(current !==null){
        if(current.data !== target){
            current=current.next
        }
        else{
            let t1=current.prev
            let t2=current.next

            t1.next=t2
            t2.prev=t1

            break
        }
    }
    return bef
}

// linked list
let arr= CreateList([10,20,30,40])
let head=CreateList([10,20,30,40])
let any=CreateList([10,20,30,40,60,70])
let bef=CreateList([10,20,30,40])
console.log(arr)
// linked list to array
// deletion 
let ok=[]
let jas=deleteHead(arr)
while(jas !==null){
    ok.push(jas.data)
    jas=jas.next
}
console.log(ok)

// deletion at tail/end
let del=[]
let kato=DeleteTail(head)
while(kato !==null){
    del.push(kato.data)
    kato=kato.next
}
console.log(del)

// specific postion toh dekho jarta lalakara wajda hai
let post=[]
let p=deletePositon(any)
while(p !==null){
    post.push(p.data)
    p=p.next
}
console.log(post)

// before value da kidda rna hai ede ch dekhlo
let beforeval=[]
let b=BeforeValue(bef)
while(b !==null){
    beforeval.push(b.data)
    b=b.next
}
console.log(beforeval)

// by vale
let value=[]
let val=DeleteVakue(bef)
while(val !== null){
    value.push(val.data)
    val=val.next
}
console.log(value)