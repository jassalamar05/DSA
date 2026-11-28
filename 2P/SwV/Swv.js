let  arr = [1, 2, 1, 1, 3]
let k = 4
let left=0;
let MaxLen=0;
let Sum=0;

//
for(let right=0; right<arr.length;right++){
    Sum+=arr[right]

     while(Sum>k && left<right){
        Sum-=arr[left]
        left++
     }
     let len=right-left+1;
     MaxLen=Math.max(MaxLen,len)

}console.log(MaxLen)



// 🟡 Level 2 — Maximum Length Variable Window
// Q1 — At Most K Odd Numbers
 let array = [1, 2, 3, 4, 5, 6, 7];
 let k1 = 2;
// Find the maximum length subarray containing at most k odd numbers.
// Expected answer: 5
let low=0;
let Maxl=0;
let count=0;

for(let high=0;high<array.length;high++){
    if(array[high] %2!==0){
        count++
    }

    while(count>k1){
       if(array[low] %2!==0){
        count--
       }
       low++
    } 

    let length=high-low+1;
    Maxl=Math.max(Maxl,length)
}
console.log(count)
console.log(Maxl)



// Q2 — At Most K Zeros
let arrq = [1, 1, 0, 1, 0, 0, 1, 1, 1];
 let kq = 2;

// Find the maximum length subarray containing at most k zeros.
// Expected answer: 6
let lw=0;
let mx=0;
let c=0

for(let right=0;right<arrq.length;right++){
    if(arrq[right]===0){
        c++
    }

    while(c>kq){
        if(arrq[lw] === 0){
            c--
        }
        lw++
    }

    let length=right-lw+1;
    mx=Math.max(mx,length)
}
console.log(mx)




// Q3 — At Most 2 Different Numbers
 let arrc = [1, 2, 1, 2, 3, 2, 2];
 let kc = 2;
// Find the maximum length subarray containing at most 2 distinct numbers.
// Expected answer: 4
let l=0;
let m=0;

let hashmap=new Map();

for(let right=0;right<arrc.length;right++){
    hashmap.set(arrc[right],(hashmap.get(arrc[right]) || 0) +1)
    console.log(hashmap)

    while(hashmap.size > kc){
        let current=hashmap.get(arrc[l])
        current--;

        if(current === 0){
        hashmap.delete(arr[l])
        }else{
        hashmap.set(arrc[l],current)
        }
             l++
    }

    let length=right-l+1;
    m=Math.max(m,length)
}
console.log(m)





// Q4 — Sum + Condition

let arrg = [2, 1, 2, 3, 1, 1, 1];
 let kg = 6;
 let lg=0;
 let mxg=0;
 let Sums=0;
 let odd=0;

// Find the maximum length subarray whose sum ≤ k AND contains at most 2 odd numbers.
// Expected answer: 4

for(let right=0;right<arrg.length;right++){
     Sums+=arrg[right]
    if(arrg[right]%2!==0){
        odd++
    }

    while(  Sums>kg ||odd>2 ){
        Sums-=arrg[lg]

        if(arrg[lg] %2 !==0){
            odd--;
        }
        lg++
    }
   let len=right-lg+1;
   mxg=Math.max(mxg,len)
}
console.log(mxg)





// //////////////////////// minimum SW///////////////

// 🟢 Minimum Length — Basic Practice
// Q1

 let minar = [2, 3, 1, 2, 4, 3];
let kmin = 7;

// Find minimum length subarray with sum >= k.
// Answer: 2

let leftmin=0;
let minlen=Infinity;
let Sm=0

for(let right=0; right<minar.length;right++){
        Sm+=minar[right];
    while(Sm>=kmin){
        let len=right-leftmin+1
        minlen=Math.min(minlen,len)
        Sm-=minar[leftmin]
        leftmin++;
    }
}

console.log(minlen)





// Haan bro 😎 same MIN pattern, bas 0.1 level upar. Koi naya concept nahi.
// 🟢 Q2 — Minimum Length
// let minar = [1, 2, 3, 4, 5];
// let kmin = 11;
// Question:
// Find the minimum length subarray whose sum >= kmin.
// Expected answer: 3


//// same question pehele app sum nikai jao till yuo are getting a valid answer alright;






// Ab isse 1 level upar ja:
// 🟡 Next Pattern — Minimum Length + Condition
// Ab window ko 2 conditions satisfy karni hongi.
 let arrm = [1, 2, 1, 3, 2, 1];
let km = 6;

let lm = 0;
let oddm = 0;
let minm = Infinity;
let sm = 0;

for (let right = 0; right < arrm.length; right++) {
    sm += arrm[right];

    if (arrm[right] % 2 !== 0) {
        oddm++;
    }

    while (sm >= km) {
        if (oddm <= 2) {
            let length = right - lm + 1;
            minm = Math.min(minm, length);
        }

        if (arrm[lm] % 2 !== 0) {
            oddm--;
        }

        sm -= arrm[lm];
        lm++;
    }
}

console.log(minm);





// 🟡 1. Minimum Length + HashMap/Frequency
// Q1 — Minimum Window with K Distinct
 let arrh = [1, 2, 1, 3, 4];
 let kh = 3;

// Find the minimum length subarray containing at least 3 distinct numbers.
// Expected: 3
let lefth=0;
let minh=Infinity;
let hashh=new Map();

for(let right=0;right<arrh.length;right++){
    // settring a hashmap

    hashh.set(arrh[right] , (hashh.get(arrh[right]) || 0) +1)


    while(hashh.size>=kh){
        let length=right-lefth+1;
        minh=Math.min(minh,length)

        let current=hashh.get(arrh[lefth])
        current--;

        if(current === 0){
            hashh.delete(arrh[lefth])
        }else{
            hashh.set(arrh[lefth],current)
        }
    lefth++
    }
}
console.log(minh,"min window")



///////////////////////// mid level /////////////////////////

function atMostK(arr, k) {

    let left = 0;
    let count = 0;
    let map = new Map();

    for (let right = 0; right < arr.length; right++) {

        // 1️⃣ right wala add
        map.set(arr[right],(map.get(arr[right]) || 0) + 1);

        // 2️⃣ invalid → shrink
        while (map.size > k) {
            let current=map.get(arr[left])

        current -- ;

        if(current === 0){
            map.delete(arr[left])
        }else{
            map.set(arr[left],current)
        }

            left++;
        }
        // 3️⃣ valid subarrays count
        count += right - left + 1;
    }
    
    return count;
}
let answer = atMostK(arr, 2) - atMostK(arr, 1);
console.log(answer); 




// 🟡 Question — Exactly 2 Distinct
// let arr = [1, 2, 1, 3];
// let k = 2;
// Question:
// Array mein kitne subarrays mein exactly 2 distinct numbers hain?

function a(arr,k){
    let left1=0;
    let left2=0;
    let count=0;
    let map1=new Map()
    let map2=new Map()

    for(let right=0;right<arr.length;right++){

        // 2 barr and ek bar kitenhai
        map1.set(arr[right] , (map1.get(arr[right]) ||0) +1)

        while(map1.size>k){
            let current=map1.get(arr[left1])
            current--;

            if(current ===0){
                map1.delete(arr[left1])
            }else{
                map1.set(arr[left1] ,current)
            }
            left1++
        }

        // another window to dinf ke element ek barr kitne aye hai 

         map2.set(arr[right] , (map2.get(arr[right]) ||0) +1)
         while(map2.size >= k ){

            let current=map2.get(arr[left2])
            current--;

            if(current ===0){
                map2.delete(arr[left2])
            }else{
                map2.set(arr[left2] ,current)
            }
            left2++
        }
        count+=left2-left1
    }return count
}
console.log(a([1,2,2,3],2))