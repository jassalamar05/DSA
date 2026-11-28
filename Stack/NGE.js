function nextgreter(arr) {
  let stack = new Array(arr.length).fill(-1);
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] < arr[j]) {
        stack[i] = arr[j];
        break;
      }
    }
  }
  return stack;
}
console.log(nextgreter([4, 2, 7, 1, 5]));

// monotonic stack ka dekho abb ara
function monotonic(arr) {
  // reuslt name da array baano
  let res = new Array(arr.length).fill(-1);
  let stack = [];

  for (let i = arr.length - 1; i >= 0; i--) {
    while (stack.length && stack[stack.length - 1] <= arr[i]) {
      stack.pop();
    }

    if (stack.length) {
      res[i] = stack[stack.length - 1];
    }

    stack.push(arr[i]);
  }
  return res;
}
console.log(monotonic([4, 2, 7, 1, 5]));

function indeXpATTERN(arr) {
  let result = new Array(arr.length).fill(-1);
  let stack = [];

  for (let i = 0; i < arr.length; i++) {
    while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {
       
      let index = stack.pop();
      result[index] = arr[i];
    }
    stack.push(i);
  }
  let pl=[]
 for(let ch of result){
    if(!pl.includes(ch)){
        pl.push(ch)
    }
 }
  return pl;
}
console.log(indeXpATTERN([6, 3, 8, 2, 5, 9, 1, 7]));
console.log(indeXpATTERN([5, 3, 3, 6, 2, 8, 8, 4, 10]))
