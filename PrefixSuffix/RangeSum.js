// Given an array, answer multiple queries asking for the sum from index left to index right.
// Example: nums = [2, 4, 6, 8, 10], query [1, 3] → 18

let nums = [2, 4, 6, 8, 10];
let Sum = 18;

let pref = new Array(nums.length + 1);
pref[0] = 0;

for (let i = 1; i <= nums.length; i++) {
  pref[i] = pref[i - 1] + nums[i - 1];
}
console.log(pref);

let right = 3;
let left = 1;
console.log(pref[right + 1] - pref[left]);

// Find the Pivot Index — LeetCode 724
// Easy
// Find an index where the sum of elements on the left equals the sum on the right.
// Example: [1, 7, 3, 6, 5, 6] → 3
// Learn: Total sum, left sum and right sum.
// Open problem

// left sum
// right sum
// dono same dekhlo kithe hege hai
//BRITE FORCE APPROACH

let ex2 = [1, 7, 3, 6, 5, 6];
let leftSum = new Array(ex2.length);

leftSum[0] = ex2[0];

for (let i = 1; i < ex2.length; i++) {
  leftSum[i] = leftSum[i - 1] + ex2[i];
}
console.log(leftSum);

let rightSum = new Array(ex2.length);
rightSum[ex2.length - 1] = ex2[ex2.length - 1]; // last index =5

for (let i = ex2.length - 2; i >= 0; i--) {
  rightSum[i] = rightSum[i + 1] + ex2[i];
}

// find the middle now
for (let i = 0; i < nums.length; i++) {
  if (leftSum[i] === rightSum[i]) {
    console.log(i);
  }
}
console.log(rightSum);

//  this is okay but make it like in that way where sapce complexity is nealy like o(1)

let sum = 0;
for (let x of ex2) {
  sum += x;
}

let gas = 0;
for (let i = 0; i < ex2.length; i++) {
  // compare kro then update kro
  let right = sum - ex2[i] - gas;
  if (gas === right) {
    console.log(i);
  }
  gas += ex2[i];
}

// 2D 1st prgram

function twoD(arr) {
  let sum = 0;
  for (let i = 0; i <= 1; i++) {
    for (let j = 1; j <= 2; j++) {
      sum += arr[i][j];
      // [0][1]
      // [1][1]
      // [2][1] like that right
    }
  }
  return sum;
}
console.log(
  twoD(
    (matrix = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ]),
  ),
);

// fuction of this orw and col okay
let arr = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

function sumRegion(row1, col1, row2, col2) {
  let sum = 0;

  for (let i = row1; i <= row2; i++) {
    for (let j = col1; j <= col2; j++) {
      sum += arr[i][j];
    }
  }

  return sum;
}

console.log(sumRegion(0, 1, 1, 2)); // 16

// creating prefix matrix of this like what can we do
let num = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

let m = num.length;
let n = num[0].length;

let preefMatirx = [];
for (let i = 0; i <= m; i++) {
  let row = [];

  for (let j = 0; j <= n; j++) {
    row.push(0);
  }
  preefMatirx.push(row);
}

// forming two loop shere
for (let i = 1; i <= m; i++) {
  for (let j = 1; j <= n; j++) {
    preefMatirx[i][j] =
      num[i - 1][j - 1] +
      preefMatirx[i - 1][j] +
      preefMatirx[i][j - 1] -
      preefMatirx[i - 1][j - 1];
  }
}
console.log(preefMatirx);

// step 3: in single short
function sumRange(r1, c1, r2, c2) {
  return (
    // total // r2+1 and c2+1
    preefMatirx[r2 + 1][c2 + 1] -
    // top minus and left minus and common add
    //
    preefMatirx[r1][c2 + 1] -
    preefMatirx[r2 + 1][c1] +
    preefMatirx[r1][c1]
  );
}
console.log(sumRegion(0, 0, 1, 1)); // 14
console.log(sumRegion(0, 1, 1, 1)); // 8
console.log(sumRegion(1, 0, 1, 1)); // 9

// query kya hai
// r1=2 ,c1=1
// r2=4, c2=3

// ① Total rectangle — PLUS
// prefMatrix[r2 + 1][c2 + 1]
// Yaani prefMatrix[5][4].
// Ye starting point se lekar ending point tak ka poora rectangle deta hai,
//  jisme extra unwanted areas bhi hain.

// ② Top area — MINUS
// prefMatrix[r1][c2 + 1]
// Yaani prefMatrix[2][4].
// Ye target rectangle ke upar wala area hai.
//  Humein woh nahi chahiye, isliye minus.

// ③ Left area — MINUS
// prefMatrix[r2 + 1][c1]
// Yaani prefMatrix[5][1].
// Ye target rectangle ke left wala area hai.
//  Woh bhi nahi chahiye, isliye minus.

// Common area — PLUS
// prefMatrix[r1][c1]
// Yaani prefMatrix[2][1].
// Top aur left areas subtract karte waqt unka common area do baar minus ho gaya.
// Isliye ek baar plus karke wapas add karte hain.

// LeetCode 304: Range Sum Query 2D

let matris = [
  [3, 0, 1, 4, 2],
  [5, 6, 3, 2, 1],
  [1, 2, 0, 1, 5],
  [4, 1, 0, 1, 7],
  [1, 0, 3, 0, 5],
];

let mt = matris.length;
let nt = matris[0].length;
let prefMatrix = [];

for (let i = 0; i <= mt; i++) {
  let row = [];
  for (let j = 0; j <= nt; j++) {
    row.push(0);
  }
  prefMatrix.push(row);
}

// adding sum to matirx
for (let i = 1; i <= mt; i++) {
  for (let j = 1; j <= nt; j++) {
    prefMatrix[i][j] =
      matris[i - 1][j - 1] +
      prefMatrix[i][j - 1] +
      prefMatrix[i - 1][j] -
      prefMatrix[i - 1][j - 1];
  }
}

// rnage the rnage sum of the matrix
function rangeSum(row1, col1, row2, col2) {
  let P = prefMatrix;
  console.log(
    P[row2 + 1][col2 + 1] -
      P[row1][col2 + 1] -
      P[row2 + 1][col1] +
      P[row1][col1],
  );
}
console.log(prefMatrix);
rangeSum(1, 1, 3, 3);

// Range sum MUTALBE DATA TYPES:
let nm = [1, 3, 5, 7, 9];
// step 1 : pref array banato 1d
let jrex = new Array(nm.length + 1);
jrex[0] = 0;

for (let i = 0; i < nm.length; i++) {
  jrex[i + 1] = jrex[i] + nm[i];
}
console.log(jrex);

// range sum function banao
function range(left, right) {
  console.log(jrex[right + 1] - jrex[left]);
}
range(1, 2);
// update function
function update(index, value) {
  // kita 1 nu 8 ch convert kita
  // nm[index]=value

  // for optimized jut do
  let delta = value - nm[index];
  nm[index] = value;
  // pref sum kadya doobar again
  // jrex[0]=0;

  for (let i = index + 1; i < jrex.length; i++) {
    jrex[i] += delta;
  }
  console.log(jrex);
}
update(1, 8);
console.log(nm);

// using fenwick tree

let p = [2, 4, 6, 8, 10];
let mo = p.length;
let tree = new Array(mo + 1).fill(0);
console.log(p);
console.log(tree);

// udpate tree
function updateTree(index, delta) {
  let i = index + 1;

  while (i <= mo) {
    tree[i] += delta;
    i += i & -i;
  }
}

// update trre ke badd
// Step 2: First element
updateTree(0, p[0]);
console.log(tree);

// Step 3: Second element
updateTree(1, p[1]);
console.log(tree);

// Step 4: Third element
updateTree(2, p[2]);
console.log(tree);

// cosntructore basis
var NumArray = function (nums) {
  // step 1 store origna aray and elgnth
  this.nums = nums;
  this.n = nums.length;

  // create a tree fenwick tree yeh so tuhada
  this.tree = new Array(this.n + 1).fill(0);

  // step 3 : build fenwick tree
  for (let i = 0; i < this.n; i++) {
    this.updateTree(i, nums[i]);
  }
  // [0,1,3,3,10,5]
};

// update tee
NumArray.prototype.updateTree = function (index, delta) {
  let i = index + 1;

  while (i <= this.n) {
    this.tree[i] += delta;

    i += i & -i;
  }
}; // yeh help krega tree ko update krne mei

//cla prefix sum
NumArray.prototype.query = function (index) {
  let i = index + 1;
  let sum = 0;

  while (i > 0) {
    sum += this.tree[i];
    i -= i & -i;
  }
  return sum;
};

// udpate an array elemetn
NumArray.prototype.update = function (index, val) {
  let delta = val - this.nums[index];

  this.nums[index] = val;

  this.updateTree(index, delta);
};

// cal range sum
NumArray.prototype.sumRange = function (left, right) {
  return this.query(right) - this.query(left - 1);
};

// step 8:
let obj = new NumArray([1, 2, 3, 4, 5]);
console.log(obj.sumRange(1, 3));
obj.update(2, 10);
console.log(obj.sumRange(1, 3));










// Mutable 2d sum range = hard
var NumMatrix = function (matrix) {
  // matrix size
  let m = matrix.length;
  let n = matrix[0].length;

  // actual matrix ko track krna ke liye sotorgage bana a
  // [[0,0] ,[0,0]] -> khal hai , baddd mei update() wala dekhaga 
  this.matrix =Array.from(
    {length:m},
    ()=>new Array(n).fill(0)
  )
  this.tree = [];
  this.m = m;
  this.n = n;

  // fenwick tree banaya
  for (let i = 0; i <= m; i++) {
    let row = [];
    for (let j = 0; j <= n; j++) {
      row.push(0);
    }
    this.tree.push(row);
  }
  
  // udpate tree
// original matrix se tree build
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      this.update(i, j, matrix[i][j]);
    }
  }

 
};

// same delta wala kaam kro index wala
NumMatrix.prototype.update = function (row, col, val) {

  //(1,1,10) -> row1 col1 =10 
  // odl value =4 new vlaue =10
  // delta 10-4=6
  let delta = val - this.matrix[row][col];

  // original matrix udate karna hai isme 
  // [[1,2] , [3,10]]
  this.matrix[row][col] = val;

  // isme 2 parts ik sath krta 1d vich siraf ik part hunda si update
  // konse row update hogi
  for (let i = row + 1; i <= this.m; i += i & -i) {
    // konsa col update hoga 
    for (let j = col + 1; j <= this.n; j += j & -j) {
      // delta ko update krdo in tree
      this.tree[i][j] += delta;
    }
  }
};

NumMatrix.prototype.sumPrefix = function (row, col) {
  // if(row<0 || col<0) return 0;
  let sum = 0;

  //step2: 0 based index 1 ko based kro 
  let i=row+1
  // step 3:row ka fenwick blocks traverse kro 
  // original mei indexing start =0 

  // denwick mei 1 se start hoga kyoki saro 0 index par 0 hai 
  while(i>0){
    j=col+1
    // col ke fedwick blocks traverse kro 
    while(j>0){
      sum+=this.tree[i][j]
      j-=j&-j
    }
    i-=i&-i
  }
  return sum;
};

NumMatrix.prototype.sumRegion = function (row1, col1, row2, col2) {
  return (
    this.sumPrefix(row2, col2)
    - this.sumPrefix(row1 - 1, col2)
    - this.sumPrefix(row2, col1 - 1)
    + this.sumPrefix(row1 - 1, col1 - 1)
);
};
let objd = new NumMatrix([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]);
objd.update(1, 1, 10);
console.log(objd.sumRegion(0, 0, 1, 1)); // 17
console.log(objd.sumRegion(0,0,2,2))
