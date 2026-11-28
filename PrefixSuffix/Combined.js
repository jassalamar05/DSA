// Left Sum+ Right Sum total sum
let arr=[2,4,1,5,3]

let Sum=0;
for(let i=0;i<=arr.length-1;i++){
    Sum+=arr[i]
}
console.log(Sum)
// crating a array 
let C=new Array(arr.length)

for(let i=arr.length-1;i>=0;i--){
    C[i]=Sum-arr[i]
}
console.log(C)

// left and right 
// where:
// left = elements before current index
// right = elements after current index
// current element itself is excluded.

// prefix suff se 
let Pre=new Array(arr.length)
let Suf=new Array(arr.length)

let Z=new Array(arr.length)

Pre[0]=arr[0]
for(let i=1;i<=arr.length-1;i++){
    Pre[i]=Pre[i-1]+arr[i]
}

Suf[arr.length-1]=arr[arr.length-1]

for(let i=arr.length-2;i>=0;i--){
    Suf[i]=Suf[i+1]+arr[i]
}

let K=new Array(arr.length)
for(let i=0;i<arr.length;i++){
    let left=(i === 0)?0:Pre[i-1]
    let right=(i=== arr.length-1)?0:Suf[i+1]

    K[i]=left+right
}

console.log(Pre)
console.log(Suf)
console.log(K)

//diff between left and right
let op=[3,6,2,5,4]

let P=new Array(op.length)
let S=new Array(op.length)

// prefix kad lo
P[0]=op[0]

for(let i=1;i<op.length;i++){
    P[i]=P[i-1]+op[i]
}

// suffix kad lo 
S[op.length-1]=op[op.length-1]

for(let i=op.length-2;i>=0;i--){
    S[i]=S[i+1]+op[i]
}

let Dif=new Array(op.length)

for(let i=0;i<op.length;i++){
    let left=(i===0)?0:P[i-1]
    let right=(i===op.length-1)?0:S[i+1]

    Dif[i]=Math.abs(left-right)
}
console.log(P)
console.log(S)
console.log(Dif)



// | Question wording                 | Pattern             |
// | -------------------------------- | ------------------- |
// | **up to / till i / including i** | Prefix + `arr[i]`   |
// | **before i / left of i**         | Prefix + `arr[i-1]` |
// | **from i to end / including i**  | Suffix + `arr[i]`   |
// | **after i / right of i**         | Suffix + `arr[i+1]` |

//Current element ko exclude karo. LEFT SUM + RIGHT SUM nikalo.

let ary=[2,4,6,8]

let left=0;
let answer=[]
for(let i=0;i<ary.length;i++){
    answer[i]=left
    left+=ary[i]
}
//[0,2,6,12]
// right
let right=0;
for(let i=ary.length-1;i>=0;i--){
    //[0,2,6,12]
    answer[i]+=right
    right+=ary[i]
}
console.log(answer)



// isi pattner mei multilly current exclucded krke
let rag=[2,4,6,8]

let lef=1;
let mul=[]

for(let i=0;i<rag.length;i++){
    mul[i]=lef
    lef*=rag[i]
}
// [1,2,8,48]
let rit=1;
for(let i=rag.length-1;i>=0;i--){
    mul[i]*=rit
    rit*=rag[i]
}
// [192,96,64,48]
console.log(mul)

// Current+Diff wala  current excluded
let jas=[4, 2, 7, 3, 6];

let lefg=0;
let diff=[]

for(let i=0;i<jas.length;i++){
    diff[i]=lefg
    lefg+=jas[i]
}
// [1,2,8,48]
let rgt=0;
for(let i=jas.length-1;i>=0;i--){
    diff[i]=Math.abs(diff[i] -rgt)
    rgt+=jas[i]
    
}
// [192,96,64,48]
console.log(diff)


// Pivot index
// index ka dekho system kasie hoga kya krna hai isme
let phili = [1, 7, 3, 6, 5, 6];
let leg=0

let pot=[]
for(let i=0;i<phili.length;i++){
    pot[i]=leg
    leg+=phili[i]
}

let reg=0
let ans=[]
for(let i=phili.length-1;i>=0;i--){
   if(pot[i] === reg){
    ans[i]=i
   }else{
    ans[i]=false
   }
   reg+=phili[i]
}
console.log(ans)