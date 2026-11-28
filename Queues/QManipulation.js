// Interleave First Half with Second Half
let s1 = [1, 2, 3];
let s2 = [4, 5, 6];

let sp = [];

for (let i = 0; i < s1.length; i++) {
  sp.push(s1[i], s2[i]);
}
console.log(sp);

// Nested Loop =Har element ke saht doosre array ke sare elements
//Single Loop = same index ke elemetns ko pair krna hai

// QUEUE MEI KAISE SOCHNA HAI KAISE HOGA

let rs = [];

// shift ndex based
let p = s1.length;

for (let i = 0; i <= p - 1; i++) {
  rs.push(s1.shift([i]), s2.shift([i]));
}
console.log(rs);

//////////////////////////// Lc = Interleave of arrays //////////////////////////////

function InterlEve(arr1, arr2) {
  let stack1 = [];
  let stack2 = [];

  let combined = [];

  if (arr1.length === 0 && arr2.length === 0) {
    return "empty hai array ";
  }

  // handle kro je ko ve ik duje toh ght hai like a1  // a2 kon ght hai dekhlo ede ch
  // check kro ke dono side barabar hai kya
  if (arr1.length === arr2.length) {
    while (arr1.length > 0 && arr2.length > 0) {
      stack1.push(arr1.shift());
      stack2.push(arr2.shift());
    }

    while (stack1.length > 0 && stack2.length > 0) {
      combined.push(stack1.shift(), stack2.shift());
    }
  }

  if (arr1.length !== arr2.length) {
    while (arr1.length > 0) {
      stack1.push(arr1.shift());
    }
    while (arr2.length > 0) {
      stack2.push(arr2.shift());
    }
  }

  // abb mere ko combine mei dalna hai
  let len1 = stack1.length;
  let len2 = stack2.length;

  while (len1 > 0 && len2 > 0) {
    combined.push(stack1.shift(), stack2.shift());
    len1--;
    len2--;
  }

  while (len1 > 0) {
    combined.push(stack1.shift());
    len1--;
  }

  while (len2 > 0) {
    combined.push(stack2.shift());
    len2--;
  }

  return combined;
}
console.log(InterlEve([], []));
console.log(InterlEve([1, 2, 3], [4, 5, 6]));
console.log(InterlEve([1, 2, 3], [1, 2]));

// Direclt chaklo otho hi
function Interleave(a1, a2) {
  let comibned = [];

  // ke empty hai
  if (a1.length === 0 && a2.length === 0) {
    return "empty hia ";
  }

  while (a1.length > 0 && a2.length > 0) {
    comibned.push(a1.shift(), a2.shift());
  }

  while (a1.length > 0) {
    comibned.push(a1.shift());
  }

  while (a2.length > 0) {
    comibned.push(a2.shift());
  }
  return comibned;
}

console.log(Interleave([], []));
console.log(Interleave([1, 2, 3], [4, 5, 6]));
console.log(Interleave([1, 2, 3], [1, 2]));

// // // First Non repating elemetn

function FirstNonRepeating(arr) {
  let quque = [];
  let result = [];
  let split = arr[0].split("");
  let hashmap = new Map();
  let length = split.length;

  for (let i = 0; i < length; i++) {
    let ch = split[i];

    // update kruga freq nu
    hashmap.set(ch, (hashmap.get(ch) || 0) + 1);

    // queue push kro sare aplhabet
    quque.push(split[i]);

    /// jado tak length >0 hai then dodo tak queue dekhlo appni jake
    while (quque.length > 0 && hashmap.get(quque[0]) > 1) {
      quque.shift();
    }

    if (quque.length === 0) {
      result.push(-1);
    } else {
      result.push(quque[0]);
    }
  }

  return result;
}

console.log(FirstNonRepeating(["aabc"]));
