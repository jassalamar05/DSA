// next greater righjt kida krahee ede ch
let arr = [2, 1, 3];
let stack = [];
for (let i = 0; i < arr.length; i++) {
  stack[i] = -1;
  for (j = i + 1; j < arr.length; j++) {
    if (arr[i] <= arr[j]) {
      stack[i] = arr[j];
      break;
    }
  }
}
console.log(stack);

// queestion 2
let ol = [1, 3, 2];
let ans = [];

for (let i = 0; i < ol.length; i++) {
  ans[i] = -1;
  for (let j = i + 1; j < ol.length; j++) {
    // check condtions
    if (ol[i] < ol[j]) {
      ans[i] = ol[j];
      break;
    }
  }
}
console.log(ans);

// optimized tarika
// Monotonic Stack
// Next greate than element

// brute
let k = [2, 1, 4, 3];
let r = [];

for (let i = 0; i < k.length; i++) {
  r[i] = -1;
  for (let j = i + 1; j < k.length; j++) {
    if (k[i] < k[j]) {
      r[i] = k[j];
      break;
    }
  }
}
console.log(r);

// monotonc stack
function Montonicstack(arr) {
  let res = new Array(arr.length).fill(-1); // ans jo stack de top te houga
  let stack = []; // sare element push pop ede ch hone ahi

  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length > 0 && stack[stack.length - 1] <= arr[i]) {
      stack.pop();
    }
    if (stack.length > 0) {
      // res de vich houga stack da top save
      res[i] = stack[stack.length - 1];
    }
    stack.push(arr[i]);
  }
  return res;
}
console.log(Montonicstack([2, 1, 4, 3]));

// 4 cases — pattern table
// Pattern	Loop direction	Pop condition
// 1. Next Greater Element	Right → Left	top <= current
// 2. Next Smaller Element	Right → Left	top >= current
// 3. Previous Greater Element	Left → Right	top <= current
// 4. Previous Smaller Element	Left → Right	top >= current

//  warmer temperatutre
function warmer(arr) {
  let res = new Array(arr.length).fill(0);
  let stack = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length > 0 && arr[stack[stack.length - 1]] <= arr[i]) {
      stack.pop();
    }
    if(stack.length>0){
      res[i]=stack[stack.length-1]-i
    }
    stack.push(i);
  }
  return res;
}
console.log(warmer([30, 20, 25, 15]));

