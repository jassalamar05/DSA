// baseic logic building
function Parentesis(ar) {
  let stack = [];
  let pl = ar;

  // jinne ve brackets a opening wali push hojugi in stack

  // step 1: stack push kro ki krna hai
  for (let i = 0; i < pl.length; i++) {
    if (pl[i] === "(" || pl[i] === "{" || pl[i] === "[") {
      stack.push(pl[i]);
    }

    // step 2: top of stack
    let top = stack[stack.length - 1];

    //step 3: compare kita

    if (
      (top === "(" && pl[i] === ")") ||
      (top === "{" && pl[i] === "}") ||
      (top === "[" && pl[i] === "]")
    ) {
      stack.pop();
    }
  }
  return stack.length === 0 ? true : false;
}
console.log(Parentesis("({[]})"));

// adjecnt dup ka code
function AdjecentDup(arr) {
  let stack = [];
  let result = "";

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === stack[stack.length - 1]) {
      stack.pop();
    } else {
      stack.push(arr[i]);
    }
  }
  for (let i of stack) {
    result += i;
  }
  return result;
}
console.log(AdjecentDup("abbaca"));

// lowercase and uppercase
function LowerCaseUpperCsae(nums) {
  let stack = [];

  for (let i = 0; i < nums.length; i++) {
    if (
      stack.length > 0 &&
      nums[i].toLowerCase() === stack[stack.length - 1].toLowerCase() &&
      nums[i] !== stack[stack.length - 1]
    ) {
      stack.pop();
    } else {
      stack.push(nums[i]);
    }
  }
  return stack.join("");
}
console.log(LowerCaseUpperCsae("leetCcccode"));

// del before ahs
function deleteHash(num1, num2) {
  let stack1 = [];
  let stack2 = [];

  for (let i = 0; i < num1.length; i++) {
    if (num1[i] === "#") {
      if (stack1.length > 0) {
        stack1.pop();
      }
    } else {
      stack1.push(num1[i]);
    }
  }

  for (let i = 0; i < num2.length; i++) {
    if (num2[i] === "#") {
      if (stack2.length > 0) {
        stack2.pop();
      }
    } else {
      stack2.push(num2[i]);
    }
  }
  return stack1.join("") === stack2.join("") ? true : false;
}
console.log(deleteHash("ab#c", "ad#c"));

//17. Remove Outermost Parentheses

function removePara(para) {
  let result = "";
  let stack = [];

  for (let i = 0; i < para.length; i++) {
    // ke stack de vich is singel opening bracket bhi hai kya
    if (para[i] === "(") {
      // result mei push ohi kruge like jehri tuhdai 1 oth jayda hegi hai
      if (stack.length > 0) {
        result += para[i];
      }
      stack.push(para[i]);
    } else {
      stack.pop();

      // closing brackets ke rehediya hai stack ch
      if (stack.length > 0) {
        result += para[i];
      }
    }
  }
  return result;
}
console.log(removePara("(()())(())")); // ()()()

// 18. Minimum Additions to Make Parentheses Valid
// Input: "()))(("

function checkValid(str) {
  let stack = [];
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === "(") {
      stack.push(str[i]);
    } else {
      let top = stack[stack.length - 1];

      if (str[i] === ")" && top === "(") {
        stack.pop();
      } else {
        count++;
      }
    }
  }

  count += stack.length;
  return count;
}
console.log(checkValid("()))(("));

// count score of that nested loops ka count kro okay


function checkscore(str) {
    let stack = [];

    for (let i = 0; i < str.length; i++) {

        if (str[i] === "(") {
            stack.push(str[i]);

        } else {
            let score = 0;
            let top = stack[stack.length - 1];

            if (top === "(") {
              // stacke mpty psuh 1 bas pop krke
                stack.pop();
                stack.push(1);

            } else {
                while (stack.length > 0 && 
                       stack[stack.length - 1] !== "(") {
                        // stack se score nikal rahe hai add kar hege hai
                        // scstoke socepj
                    score += stack.pop();
                }
                // Mathcing operining
                stack.pop();
                stack.push(score * 2);
            }
        }
    }

    let result = 0;

    while (stack.length > 0) {
        result += stack.pop();
    }

    return result;
}

console.log(checkscore("((()))")); // 4
console.log(checkscore("(()())")); // 4
console.log(checkscore("(()(()))")); // 6