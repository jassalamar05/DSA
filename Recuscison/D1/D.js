
D()
function D(){
    console.log('kida')
    E()
}
function E(){
    console.log('sare')
    Z()
}
function Z(){
    console.log('theek that ho')
}



//// secind example
function temp(val){
    if(val === 4) return 

    console.log('sat shri akal ji gud mrning')
    temp=temp(val+1)
}
temp(1)


// 3 
function t(val){
    if(val === 0) return 

    console.log('hahahahah')
}
t(1)


// f[5] = app 1 se lekar 4 tak ka sum leke aao 
// f[4] = app 1 se lekar 3 tak ka sum leke aao
 // aise hi continue rehega jab tak isko pura complete sum f[5] tak na leke a jana okay


 for(let i=0;i<=5;i++){
    console.log('he')
 }

 // Base conditon = return wali condtion
 function H(n){
    if(n===0) return
    // cond satify hai toh chalate raho usko bass kuch na dekho idar udar 
    console.log('recursice')
    // yeh chota problem jo ans statify hoga toh chalega 
    H(n-1)
 }
H(5)



// 4
function J(n){

    // Base condtion hamesha top par hi layagi jati hai 
    if(n===0) return 
    console.log(n)
    J(n-1)
}
J(4)


// 4
function J(n){
   // Base condtion hamesha top par hi layagi jati hai 
    if(n===0) return 
    J(n-1)
    console.log(n,'0')
    
}
J(4)


// FACT 
//n =5 hai toh ya 12345  // 54321

function Sum(n){ // 5,4,3,2,1
 
    // base case
    if(n==1) return 1;

    return n + Sum(n-1)


}
console.log(Sum(5))
// f(5) chahiye toh app f(4) ko sum leke aao aise hi kri jao bas


//fact

function Fact(n){ // 5,4,3,2,1
    // base case
    if(n==1) return 1;

    return n * Fact(n-1)
}
console.log(Fact(6))


//Fibo
function fiboNterms(n,first,second){
    if(n==0) return

    let third=first+second
    console.log(third+"")
    fiboNterms(n-1,second,third)
}
let n=10
console.log(0+"" + 1+"")
fiboNterms(n-2,0,1)

//Nth term ka Sum 

function fibo(m){
    if(m==0 || m==1) return m

    return fibo(m-1)+fibo(m-2)
}
console.log(fibo(9))
