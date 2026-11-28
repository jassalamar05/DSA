let nums = [1, 2, 3, 2, 1];
let o = 3;

// hashmap banao
let map = new Map();

let count = 0;
let Sum = 0;

map.set(0, 1);

for (let i = 0; i < nums.length; i++) {
  Sum += nums[i];
  let required = Sum - o;

  if (map.has(required)) {
    count += map.get(required);
  }

  map.set(Sum, (map.get(Sum) || 0) + 1);
}
console.log(count);

// Negitive numbers
function negitive(arr, k) {
  let Sum = 0;
  let count = 0;
  let map = new Map();

  map.set(0, 1);
  for (let i = 0; i < arr.length; i++) {
    Sum += arr[i];

    let required = Sum - k;

    if (map.has(required)) {
      count += map.get(required);
    }
    map.set(Sum, (map.get(Sum) || 0) + 1);
  }
  return count;
}
console.log(negitive([3, 4, -2, 1, 2, -3], 5));

// . Repeated Prefix Sums
let m = [2, -2, 2, -2, 2];
let op = 0;

let Sim = 0;
let Count = 0;
let mep = new Map();

mep.set(0, 1);

for (let i = 0; i < m.length; i++) {
  Sim += m[i];

  let req = Sim - op;

  if (mep.has(req)) {
    Count += mep.get(req);
  }

  mep.set(Sim, (mep.get(Sim) || 0) + 1);
}
console.log(Count);

// hashmap + pref sum with indecides rerturn ro
function PrevIndices(arr, k) {
  let hash = new Map();
  let Sum = 0;
  hash.set(0, -1);

  for (let i = 0; i < arr.length; i++) {
    Sum += arr[i];

    let needed = Sum - k;

    if (hash.has(needed)) {
      return [hash.get(needed) + 1, i];
    }

    if (!hash.has(Sum)) {
      hash.set(Sum, i);
    }
  }
}

console.log(PrevIndices([2, 3, 1, 2, 4], 5));

// 2. Prefix Sum + HashMap: Modulo
//
function CountDivisible(arr, k) {
  let map = new Map();

  map.set(0, 1);

  let sum = 0;
  let count = 0;

  for (let x of arr) {
    sum += x;

    let rem=((sum%k) +k)%k

    count += map.get(rem) || 0;

    map.set(rem,(map.get(rem) || 0) +1)
  }
  return count
}
console.log(CountDivisible([4, 5, 0, -2, -3, 1],5))