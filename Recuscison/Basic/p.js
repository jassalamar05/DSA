// Without looking at notes, write:
// - Print 1 to N.
function OtoN(n) {
  // base case = stopiing ocndiotn
  if (n === 0) return 1;

  OtoN(n - 1);
  console.log(n);
}
//  time =0(n) space =o(n)
OtoN(5);
// - Print N to 1.
function otoN(n) {
  // base case = stopiing ocndiotn
  if (n === 0) return 1;

  console.log(n);
  otoN(n - 1);
}
//  time =0(n) space =o(n)
otoN(5);

// - Sum of N numbers.
function Sum(n,sum=0){
    if(n===0) return sum

    return n + Sum(n-1)
}
console.log(Sum(5))
// time = 0(n) , spcae =0(n)


// - Factorial.
function Fact(n){

    if(n === 0) return 1
    return n * Fact(n-1)
}
console.log(Fact(3))


// Fibonacci 
function Fibo(n,first=0,last=1,stack=[]){
    stack.push(first)

    if(n===0) return stack 

    return Fibo(n-1,last,first+last,stack)
}
console.log(Fibo(7))
// - Explain the complete call stack of Sum(4).
