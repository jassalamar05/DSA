// bsic stack oppertaions of push pull and peakk ,lenfth
let stack=[]
for(let i=0;i<10;i++){
    stack.push(i)
}
console.log(stack)

// pop operatiosn
stack.pop()
console.log(stack)

// peak of the elemtns
// visiting the top os thre stack
console.log(stack[stack.length-1])

// length of the stack
console.log(stack.length)




// questrions 3 :
function sd(sys){
    return sys.length===0?true:false
}
console.log(sd([]))


// mixed opertaions of stack
// push , pop , push ,pop
function opt(st){
    // push
    st.push(9)

    st.push(10)

    st.pop()

    st.push(9)

    st.push(11)

    st.pop()

    return st
}
console.log(opt([]))



// reversing the stack
function reverse(stack) {
    let stack2 = [];

    while (stack.length > 0) {
        stack2.push(stack.pop());
    }

    return stack2;
}

console.log(reverse([1, 2, 3, 4, 5]));
// [5, 4, 3, 2, 1]

// reverse a string
function string(str){
    let string=""
   for(let i=str.length-1;i>=0;i--){
    string+=str[i]
   }
   return string
}
console.log(string("hello"))


function searching(pot){
    let target=10

    while(pot.length>0){
        if(pot[pot.length-1] === target){
            return true
        }else{
            pot.pop()
        }
    }
    return false
}
console.log(searching([10,20,30,40]))


/// delte the middel of the element
function Middle(array){
   let newArray=[]
    let target=Math.floor((array.length-1)/2)
   
    for(let i=array.length-1;i>=0;i--){
        if(i!==target){
            newArray.push(array[i])
        }
    }
    let order=[]
    while(newArray.length>0){
        order.push(newArray.pop())
    }

    return order
}
console.log(Middle([1,2,3,4,5]))



function nextGreaterRight(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = 0; i < arr.length; i++) {
        while (
            stack.length > 0 &&
            arr[i] > arr[stack[stack.length - 1]]
        ) {
            let index = stack.pop();
            result[index] = arr[i];
        }

        stack.push(i);
    }

    return result;
}

console.log(nextGreaterRight([1, 2, 3, 4, 3]));
// [2, 3, 4, -1, -1]



function nextGreaterRight(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        while (
            stack.length > 0 &&
            arr[stack[stack.length - 1]] <= arr[i]
        ) {
            stack.pop();
        }

        if (stack.length > 0) {
            result[i] = arr[stack[stack.length - 1]];
        }

        stack.push(i);
    }

    return result;
}

console.log(nextGreaterRight([1, 2, 3, 4, 3]));
// [2, 3, 4, -1, -1]