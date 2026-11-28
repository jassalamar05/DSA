// stack basic question hai ke assi a=[1,2,3,4,5] = [5,4,3,2,1]
let arr = [1, 2, 3, 4, 5];
let stack = [];
let ans = [];

// Step 1: Push elements into stack
for(let i=0;i<arr.length;i++){
    stack.push(arr[i])  // [ush]
}

// Step 2: Pop elements and store in ans
while(stack.length>0){
    let x=stack[stack.length-1] // top of the elemetn
    stack.pop() // pop kita ode vicho okay hai yaha tak
    ans.push(x) // push kita x nu in ans vich okay
}

console.log(ans);

// TOW SUM FOUR SUM DEKHO JARA KI BANDA HAI EDE CH
let num1=[1,2]
let num2=[-2,-1]
let num3=[-1,2]
let num4=[0,2]

let map=new Map()
let count=0;

for(let i=0;i<num1.length;i++){
    for(let j=0;j<num2.length;j++){
        
    }
}
console.log(count)


// 