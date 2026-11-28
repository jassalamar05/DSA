let arr=[2,1,5,1,3,2];
let k=3
let Sum=0;
let left=0;
let Max=Sum;
let right=0;

// we get the length of first 3 windows sum
for( right=0;right<=k-1;right++){
    Sum+=arr[right]
}
Max=Math.max(Max,Sum)
// next windows da Sum kado here
while(right<arr.length-1){
   
    Sum-=arr[left]
    left++;

   
    if(right<arr.length){
        Sum+=arr[right]
    }   right++;
    Max=Math.max(Max,Sum)
}
console.log(Max)



// 🟢 Question 2 — Minimum Sum of Subarray of Size K

let arr1 =[2, 1, 5, 1, 3, 2];
let k1 =3;
let l=0;
let r=0;

// Find the minimum sum of any subarray of size k.
// Expected Output: 6]\
let S=0;
let Min=Infinity;

for(r=0;r<=k1-1;r++){
    S+=arr1[r]
}
Min=Math.min(Min,S)

while(r<arr1.length){
    S-=arr1[l]
    l++;


    S+=arr1[r]
    r++;
     Min=Math.min(Min,S)
}

console.log(Min)

//Avg

let av=[2,1,2,3,4,5,43,3];
let a=3;

let Avg=0;
let Maxi=-Infinity;
let low=0;
let high=0;

for(high=0; high<=a-1;high++){
    Avg+=av[high]
}
Maxi=Math.max(Maxi,Avg)

while(high < av.length){

    Avg-=av[low]
    low++

    Avg+=av[high]
    high++;

    Maxi=Math.max(Maxi,Avg)
}
console.log(Maxi/a)


// 🟢 Question 4 — Count Even Numbers in Every Window of Size K
let orr = [2, 1, 4, 5, 6, 3]
let o = 3

let lw=0;
let hg=0;
let count=0;
let array=[]

for(hg=0;hg<=o-1;hg++){
    // check kro even hai koi 
    if(orr[hg] % 2 === 0){
        count++
    }
}
  array.push(count)

while(hg<orr.length){
   if(orr[lw]%2===0){
     count--;
   }

   if(orr[hg]%2===0){
    count++;
   }
    

    //left kado 
    
    lw++;
   // righ+t sito
    hg++
    array.push(count)
}
console.log(array)



// count odd numebrs same of above
let g=[1,2,3];
let f=3;
let cos=0;
let les=0;
let res=0;
let ar=[]

for(res=0;res<=f-1;res++){
    if(g[res] %2!== 0){
        cos++ 
    }
}
ar.push(cos);

while(res<g.length){
    if(g[les]%2!==0){
        cos--
    }

    if(g[res]%2!==0){
        cos++
    }

    les++;
    res++

    ar.push(cos)
}
console.log(ar)