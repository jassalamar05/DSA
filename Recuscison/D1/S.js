function POW(x,n){
    // base case
    if(n==0) return 1

    // recursive call 
    return x * POW(x,n-1)
}
console.log(POW(5,3))

function Cont(d){
    let s=[]
    let count=0
    for(let ch of String(d)){
        s.push(ch)
        count++
    }

    return count
}
console.log(Cont(12345))

//Count digits via recuriosn kaise hoga dekho jara isme appka thoda calirty hoga isme
function CountDigit(n,count=0){
    if(n==0){
        return count
    }

    return CountDigit(Math.floor(n/10),count+=1)
}
console.log(CountDigit(1235))

//  Sum of digits:

function SumDIgit(a){
    if(a === 0){
        return a
    }

    // LAST SE NIKALANA HAI 
    let digit=a%10
    // FLOOW WALA PART LAST KO REMOVE KRNA HAI 
    return digit + SumDIgit(Math.floor(a/10))
}
console.log(SumDIgit(123))

// Reverse a number dekho hun jara kida houga ede ch 
function Reversed(a,rev=0){
    // base case dekho sab toh pehela
    if(a === 0){
        return rev
    }

    let digit=a%10
    rev=rev*10 +digit

    return Reversed(Math.floor(a/10),rev)
}
console.log(Reversed(123))


