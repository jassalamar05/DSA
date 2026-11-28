// 🟢 Level 1 — Basic
// 1. Subarray Sum = K — Existence
// Given an array and K, check whether any contiguous subarray has sum exactly K.

// let arr=[1,2,3,4,5]
// let K=5;
// //OUTPUT =TRUE
// for(let i=0;i<arr.length;i++){
//     for(let j=i;j<arr.length;j++){

//         let subarray=arr.slice(i,j+1)

//         let Sum=0

//         for(let x of subarray){
//             Sum+=x
//         }

//         if(Sum === K){
//             console.log(subarray)
//         }
//     }
// }

let nums = [1, 2, 3, 4, 5];
let k = 5;

// starting prefix here we habe it alright
let map = new Map();
// starting prefix
map.set(0, 1); // 0->1 prefix sum =0 ek baar already exists krta hai

let sum = 0;
let count = 0;

for (let i = 0; i < nums.length; i++) {
  // sum current
  sum += nums[i];
  // prefix needed
  let required = sum - k;

  // prefix mila
  if (map.has(required)) {
    count += map.get(required);
  }

  // current prefix save krlo that it okay
  map.set(sum, (map.get(sum) || 0) + 1);
}
console.log(count);

// freqq count
let kp = [1, 2, 1, 3, 2, 1];

let maps = new Map();

for (let x of kp) {
  maps.set(x, (maps.get(x) || 0) + 1);
}
console.log(maps);

// first repeacting
let p = [4, 2, 7, 2, 9, 7];
// hasmma
let kl = new Map();

for (let x of p) {
  if (kl.has(x)) {
    // 2 pehele se kl mei hai toh false set hoga isme
    console.log(x);
    // break loop ko tod dega
    break;
  }
  // 4 kyoki kl mei nai hai toh set kro true
  // 2 kl mai nai hai set kro true
  // 7 kl mei nai hai toh set kro ttue

  kl.set(x, true);
}

// negitive number
let np = [3, 4, -2, 1, 2, -3];
let km = 5;

let sums = 0;
// subarrays
let result = [];

let jap = new Map();
// jap.set(0,1)
jap.set(0, -1);

for (let i = 0; i < np.length; i++) {
  sums += np[i];

  let required = sums - km;

  if (jap.has(required)) {
    // coun+=jap.get(required)
    let start = jap.get(required) + 1;

    result.push(np.slice(start, i + 1));
  }
  //  jap.set(sums,(jap.get(sums) || 0) +1)
  jap.set(sums, i);
}
// console.log(coun)
console.log(result);

// Non repeating first charachet
function Nonrepating(arr) {
  let map = new Map();

  // pehele set kiya sara 
  for (let x of arr) {
    map.set(x, (map.get(x) || 0) + 1);
  }

  // je map de vich koi bhi ek i==1 hai then yeh krlo 
  for(let i of arr){
    if(map.get(i) === 1){
        return i
    }
  }
}
console.log(Nonrepating([1, 2, 3, 4, 5, 1, 2, 3, 4]));


// Prefix Sum Basis
let s=[1,2,3,4,5]
let prefSum=[]
prefSum[0]=s[0]
let max=prefSum[0]

for(let i=1;i<s.length;i++){
    prefSum[i]=prefSum[i-1]+s[i]

    if(max<prefSum[i]){
        max=prefSum[i]
    }
}
console.log(max)


// suffix sum nikalo abb jara
let suff=[]
let maxi=s[0]
suff[s.length-1]=s[s.length-1]

for(let i=s.length-2;i>=0;i--){
    suff[i]=suff[i+1]+s[i]

    if(maxi<suff[i]){
        maxi=suff[i]
    }
}
console.log(maxi)


// pivot element
let d=[1, 7, 3, 6, 5, 6]
// pref left 
// suff right kadlo and check krlo ke koi i equal hai kya isde

// we can solve this as well {solution provide krna hai pivot da}
// [1,7,3,6,5,6] = Sum dekhlo check krlo ke kya bann reha hai 
let left=0;
let op=[]
op[0]=0
for(let i=1;i<d.length;i++){
  op[i]=op[i-1]+d[i-1]
}
console.log(op)

let right=0;
let ol=[]
ol[d.length-1]=0

for(let i=d.length-2;i>=0;i--){
  ol[i]=ol[i+1]+d[i+1]
}
console.log(ol)

for(let i=0;i<op.length;i++){
  if(op[i] === ol[i]){
    console.log(i)
    break
  }
}

//  isme apka time toh0(n) hi hai but hamko chahiye like time nai space ka issue resolve ho soo ham uske krege sum ka dekhoa jara jake ke kasie ikso
// space ko array[n] leke jatte hai okay

// bas right ko aise nikalo like 
// right=Sum-left-arr[i]

// Sum=20  left=2 arr[i]=5 
// uss position ke liye rigth will be like 13
