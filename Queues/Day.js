//CREATE A QUEUE using a JS array
let res = [10, 20, 30];

// 1. Add 40 to Queue
res.push(40);
// 2. Remove first element
res.shift();
// 3. Print front element
console.log(res[0]);
// 4. Print rear element
console.log(res[res.length - 1]);
// 5. Print queue size
console.log(res.length);

// #	Question
// 1	Implement Queue using Array
// basic implementation
let queue = [];

// enquque
queue.push(10);
queue.push(20);
queue.push(30);
queue.push(40);
console.log(queue);

// deququq
queue.shift();
console.log(queue);

// Front
console.log(queue[0]);

// Rear
console.log(queue[queue.length - 1]);

// 2	Implement Queue using Class
// 3	Implement Queue using Linked List
// 4	Find Front and Rear

// 5	Search an Element
// Searching
function find(arr) {
  let target = 4;

  for (let ch of arr) {
    if (ch !== target) {
      continue;
    } else {
      return ch;
    }
  }
}
console.log(find([1, 2, 3, 4, 5, 6]));

// 6	Find Maximum and Minimum
function findMAXMIN(arr) {
  let max = arr[0];
  let min = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    } else if (arr[i] > max) {
      max = arr[i];
    }
  }
  return [min, max, `totol of both sum ${min + max}`];
}
console.log(findMAXMIN([1, 2, 3, 4, 5, 6]));

// 7	Count Frequency of Element
// has map that is easy
function Freq(arr) {
  let hash = new Map();

  while (arr.length > 0) {
    let front = arr.shift();
    hash.set(front, (hash.get(front) || 0) + 1);
  }
  return hash;
}
console.log(Freq([1, 1, 1, 2, 2, 2, 1, 1, 14, 3, 5, 5]));

// bina hashmap de but frea jayada
function frequency(arr) {
  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    // Skip duplicate
    let found = false;

    for (let j = 0; j < i; j++) {
      if (arr[i] === arr[j]) {
        found = true;
        break;
      }
    }

    if (found) continue;

    // Count frequency
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) count++;
    }

    console.log(arr[i], count);
  }
}

frequency([1, 1, 2, 2, 2, 3]);

// 8	Remove All Occurrences of X
function remove(arr) {
  let lk = [];
  let x = 4;

  for (let ch of arr) {
    if (ch !== x) {
      lk.push(ch);
    } else {
    }
  }
  return lk;
}
console.log(remove([1, 1, 1, 4, 3, 5, 6, 7, 8, 9, 0, 8, 7, 6, 5, 4, 3, 2, 1]));

// 9	Reverse a Queue
// reversing a quque
let pot = [1, 2, 3, 4, 5, 6, 7, 8];
let left = 0;
let right = pot.length - 1;

while (left < right) {
  if (([pot[left], pot[right]] = [pot[right], pot[left]])) {
    left++;
    right--;
  }
}
console.log(pot);

// 10	Copy One Queue into Another
let arr1 = [1, 2, 3, 4];
let arr2 =[...arr1]
console.log(arr2);