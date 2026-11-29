// print numeber from 1 to n
function print(n) {
  if (n < 0) {
   return NaN
  } else {
    let i=0
    if(i<0){
        return undefined
    }
    for (i = 0; i < n; i++) {
      console.log(i)
    }
    return i
  }
}

console.log(print(5))


// sum of all elements
function sum(arr){
 let add=0;

 for(let i=0;i<arr.length;i++){
  add+=arr[i]
 }
 return add
}
console.log(sum([1,2,3,4,5]))

//count even and odd in the state
function evenOdd(arr){
  let countEven=0
  let CountOdd=0

  for(let i=0;i<arr.length;i++){
    if(arr[i] %2 ===0){
      countEven++
    }else{
      CountOdd++
    }
  }
  return ["countEven =",countEven,"countOdd=",CountOdd]
}
console.log(evenOdd([1,2,3,4,5]))


// maximun and min of number
function Max(arr){
  let max=-Infinity
  let min=Infinity
  for(let ch of arr){
    if(ch > max){
      max=ch
    }else if(ch <min){
      min=ch
    }
  }
  return ['max',max,'min',min]
}
console.log(Max([12,5,30,8,2]))


// Q5. Find whether an array contains duplicate elements
// Input: [1, 3, 5, 3, 7]
function Dup(arr){
  for(let i=0;i<arr.length;i++){
    // upper i tuhada 1 chakuga and woh sare andar se comare krega 
    // 1===3 , 1=== 5 , 1===3 , 1===7 agar kuch ni mila toh next 
    // 3===1 , 3===5  , 3===3 iss case par yaha par yeh appka true ho jayega
    for(let j=i+1;j<arr.length;j++){
      if(arr[i] === arr[j]){
        return true
      }
    }
  }
  return false
}
console.log(Dup([1,2,3,4]))