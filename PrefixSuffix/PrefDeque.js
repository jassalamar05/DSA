// deque opertaions
let deque=[10,20]
deque.push(2)
deque.pop()

deque.unshift(1)
deque.shift()
console.log(deque)


// head and tail
let deq=new Array(5)//[0,1,2,3,4]
let head=0;
let tail=0;

// starting mei head =0;
deq[tail]=10
// tail =0 so 10 index 0 par store hoga
tail++ // now tail=1

//[10,_,_,_,_] 10 at 0 index not tail is at index 1

// ab 20 add kro 
deq[tail]=20;
tail++

//[10,20,_,_,_] // head=0-> 10 
                // tail=2 next elemetn ka index

// now you just have to aremove 10 from the front element
head++
// head =1

console.log(deq)

// active elements print krne ke liya you can do like
console.log(deq.slice(head,tail))



// Shortest find kro isme se bas see that 
let nums=[2,-1,2]
let k=3

// prefix array exculed equal to legnth
let prefSum=new Array(nums.length+1)
prefSum[0]=0;

for(let i=0;i<nums.length;i++){
    prefSum[i+1]=prefSum[i]+nums[i]
}
console.log(prefSum)

// setup deque
let Deque=new Array(nums.length)
let h=0;
let t=0;

let maxLength=Infinity;



