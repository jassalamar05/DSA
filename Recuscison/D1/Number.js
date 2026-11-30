// Count a number

// nromal
function Normal(a) {
  let count = 0;
  while (a > 0) {
    // count add hoya okay
    count++;
    // update kita okay
    a = Math.floor(a / 10);
  }
  return count;
}
console.log(Normal(12345));

// COUNTING A VALUE FROM HERE USING RECURSION OF THSI THINGS
function CountingVlaue(a, count = 0) {
  if (a === 0) return count;
  return CountingVlaue(Math.floor(a / 10), (count += 1));
}
console.log(CountingVlaue(12345));

// SUM OF DIGITS
function Sum(m, sum = 0) {
  if (m === 0) return sum;
  let digit = m % 10;
  return Sum(Math.floor(m / 10), (sum += digit));
}
console.log(Sum(12345));

// Product of Digits
function Prod(num, prod = 1) {
  if (num === 0) return prod;

  let digit = num % 10;
  return Prod(Math.floor(num / 10), (prod *= digit));
}
console.log(Prod(12345));

// Reversing a number
function Reversing(num, rev = 0) {
  if (num === 0) return rev;

  let digit = num % 10;
  rev = rev * 10 + digit;
  return Reversing(Math.floor(num / 10), rev);
}
console.log(Reversing(12345));

//Checking the palidrome as well from here

function Palindrome(n) {
  let original = n;
  function Reverse(n, store = 0) {
    if (n === 0) return store;
    let digit = n % 10;
    store = store * 10 + digit;
    return Reverse(Math.floor(n / 10), store);
  }
  return original === Reverse(n);
}
console.log(Palindrome(11));

// Claualte x^n
function Calulate(num, pow) {
  function Recu(x, n) {
    if (n === 0) return 1;

    return x * Recu(x, n - 1);
  }
  return Recu(num, pow);
}
console.log(Calulate(3, 4));

//hehe
// Fibonnaci NUmber:::
function Fibo(number) {

  function Recurt(n,first, last,array=[]) {
    if (n === 0) return array;

    array.push(first)
    return Recurt(n - 1 , last, first + last,array);

  }
  return Recurt(number,0,1)
}
console.log(Fibo(5));
console.log(Fibo(5)[3]) // accesing the particualr value over here


// Gcd dekhkde hai hun ki krna hai eda
function GCD(a,b){

    function Helper(n){
        // base case
        if(a%n === 0 && b%n===0) return n

        // recurisice call
        return Helper(n-1)
    }
    return Helper(Math.min(a,b)) 
}
console.log(GCD(12,18))



// decimal to binary
function DecimaltoBinary(n){
    if(n === 0) return ""

    let remainder=n%2 // last digit kadya
    let quotient=Math.floor(n/2) // remove krta last one 

    return DecimaltoBinary(quotient)+remainder
}

console.log(DecimaltoBinary(23))


// Digit roots add digti
function DigitRoot(num){
    if(num<10) return num
    function RootAdd(n){
        if(n===0) return 0

        let digit=n%10
        return digit+RootAdd(Math.floor(n/10))
    }
    let sum=RootAdd(num)
    return DigitRoot(sum)
}
console.log(DigitRoot(9876))