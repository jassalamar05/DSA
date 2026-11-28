// 1. Print 1 to N
function S1(){
    S2()
    console.log(1)
    
}
function S2(){
    S3()
    console.log(2)
    
}
function S3(){
    console.log(3)
}
S1()
// this is also a sort of recusion ie STACK BEHAVIOUR RECURSION


function Inc(n){
    // base case
    if(n==1){
        return 1
    }
    // recursive call 
    Inc(n-1)
    console.log(n)
    
}
Inc(4)


// [ ] 2. Print N to 1
function Dec(n){
    if(n==0){
        return 1
    }

    console.log(n)
    Dec(n-1)
}
Dec(5)
// [ ] 5. Sum of first N numbers
function Sum(n){
    // base case
    if(n === 1){
        return 1
    }
   return n+Sum(n-1)
}
console.log(Sum(5))
// [ ] 6. Factorial of N
function Fact(n){
    // base case
    if(n === 1){
        return 1
    }
   return n*Fact(n-1)
}
console.log(Fact(5))
// [ ] 7. Power of X^N
function Power(x,n){
    // base case

    if(n === 0){
        return 1
    }
   return x*Power(x,n-1)
}
console.log(Power(4,4))
// [ ] 8. Count digits
function CountDigit(n) {
    // Base case
    if (n === 0) {
        return 0;
    }
     return 1 + CountDigit(Math.floor(n / 10));
}

console.log(CountDigit(12345)); // 5
// [ ] 9. Sum of digits
function SumCount(n) {

    // Base case
    if (n === 0) {
        return 0;
    }

    let lastdigit=n%10
    return lastdigit+SumCount(Math.floor(n / 10));
    
}

console.log(SumCount(12345)); // 5
// [ ] 10. Reverse a number

function ReverseNumber(n,rev=0) {
    // Base case
    if (n === 0) {
        return rev;
    }
    let last=n%10
    rev=rev*10+last
    return ReverseNumber(Math.floor(n / 10),rev);
    
}

console.log(ReverseNumber(12345)); // 5


//  Sum of square of N numbers
