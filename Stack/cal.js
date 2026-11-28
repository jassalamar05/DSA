function addTwoNumber(num) {
  let stack = [];
  let sign = "+";
  let number = 0;

  for (let i = 0; i <= num.length; i++) {
    let ch = num[i];

    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
    }

    if (ch < "0" || ch > "9" || i === num.length) {
      if (sign === "+") {
        stack.push(number);
      } else if (sign === "-") {
        stack.push(-number);
      } else if (sign === "*") {
        stack.push(stack.pop() * number);
      } else if (sign === "/") {
        stack.push(Math.trunc(stack.pop() / number));
      }
      number = 0;
      sign = ch;
    }
  }

  let res = 0;

  for (let i of stack) {
    res += i;
  }
  return res;
}
console.log(addTwoNumber("2+3*4")); // 14

// Problem 6 – Spaces and multiple digits
// " 12 + 3 * 2 " ka answer 18.
function spaces(arr) {
  // steps
  //  // dikhde pye hai like kya +
  // // hai kya kya mul // kya division hai
  // // kya substractions
  let stack = [];
  let num = 0;
  let sign = "+";

  for (let i = 0; i <= arr.length; i++) {
    let ch = arr[i];

    if (ch === " ") {
      continue;
    }

    // ek loop sambhugi number
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + Number(ch);
    }

    // ek loop bas opeartiion sambhugi
    if (ch < "0" || ch > "9" || i === arr.length) {
      if (sign === "+") {
        stack.push(num);
      } else if (sign === "-") {
        stack.push(-num);
      } else if (sign === "*") {
        stack.push(stack.pop() * num);
      } else if (sign === "/") {
        stack.push(Math.trunc(stack.pop() / num));
      }
      num = 0;
      sign = ch;
    }
  }
  let res = 0;
  for (let i of stack) {
    res += i;
  }
  return res;
}
console.log(spaces(" 12 + 3 * 2 "));



// chota example basic questions of 224 simple parenthesis of that
function Simple(arr) {
  let temp = [];
  for(let i=0;i<arr.length;i++){
    let ch =arr[i]

    if(ch === "(" || ch === ")"){
        continue
    }
    temp.push(ch)
  }
let stack = [];
  let num = 0;
  let sign = "+";

  for (let i = 0; i <= temp.length; i++) {
    let ch = temp[i];

    if (ch === " ") {
      continue;
    }

    // ek loop sambhugi number
    if (ch >= "0" && ch <= "9") {
      num = num * 10 + Number(ch);
    }

    // ek loop bas opeartiion sambhugi
    if (ch < "0" || ch > "9" || i === temp.length) {
      if (sign === "+") {
        stack.push(num);
      } else if (sign === "-") {
        stack.push(-num);
      } else if (sign === "*") {
        stack.push(stack.pop() * num);
      } else if (sign === "/") {
        stack.push(Math.trunc(stack.pop() / num));
      }
      num = 0;
      sign = ch;
    }
  }
  let res = 0;
  for (let i of stack) {
    res += i;
  }
  return res;
}

console.log(Simple("(9+7)-(1+2)"));


// 224 hardest ()nested al things
function Sr(arr){
    let stack=[]
    let num=0;
    let sign="+"

    for(let i=0;i<=arr.length;i++){
        let ch =arr[i]
        
        if(ch === "("){
            continue
        }

        if(ch >="0" && ch<="9"){
            num=num*10 +Number(ch)
        }

        // stack return number
        if((ch <'0' || ch>'9') || i===arr.length){
            if(sign === "+"){
                stack.push(num)
            }else if (sign ==="-"){
                stack.push(-num)
            }
        num=0
        sign=ch
        }
    }
    return stack
}
console.log(Sr("(123+34-99)"))



// parenthesis handle kida krna hai 
function calculate(s) {
    // PART 1: Stack initialize
    let stack = [];
    // PART 2: Current calculation ka result
    let result = 0;
    // PART 3: Current number ke saath sign
    // 1 = positive, -1 = negative
    let sign = 1;


    // PART 4: String ko character by character traverse karo
    for (let ch of s) {

        // PART 5: Agar digit hai toh number build karo
        if (ch >= "0" && ch <= "9") {
            result = Number(ch);
        }

        // PART 6: Plus operator mila
        else if (ch === "+") {
            sign = 1;
        }

        // PART 7: Minus operator mila
        else if (ch === "-") {
            sign = -1;
        }

        // PART 8: Opening parenthesis mila
        else if (ch === "(") {

            // Previous result save karo
            stack.push(result);

            // Previous sign save karo
            stack.push(sign);

            // New parentheses ki calculation reset karo
            result = 0;
            sign = 1;
        }

        // PART 9: Closing parenthesis mila
        else if (ch === ")") {

            // Previous sign retrieve karo
            let previousSign = stack.pop();

            // Previous result retrieve karo
            let previousResult = stack.pop();

            // Current result ko previous context ke saath combine karo
            result = previousResult + previousSign * result;
        }
    }

    // PART 10: Final answer return karo
    return result;
}

console.log(calculate("8-(3)")); // 5


//  compleet dry run 

function Hard(arr) {
    let stack = [];
    let result = 0;
    let num = 0;
    let sign = 1;

    for (let i = 0; i <= arr.length; i++) {
        let ch = arr[i];

        // Spaces ko skip karo
        if (ch === " ") {
            continue;
        }

        // Part 1: Number building
        if (ch >= "0" && ch <= "9") {
            num = num * 10 + Number(ch);
        }

        // Part 2: Number complete hone par calculate karo
        if (
            ch === "+" ||
            ch === "-" ||
            ch === "(" ||
            ch === ")" ||
            i === arr.length
        ) {
          //result add rko 
            result += sign * num;
            num = 0;

            if (ch === "+") {
                sign = 1;
            } else if (ch === "-") {
                sign = -1;
            }

            // Opening parenthesis
            else if (ch === "(") {
                stack.push(result);
                stack.push(sign);

                result = 0;
                sign = 1;
            }

            // Closing parenthesis
            else if (ch === ")") {
                let previousSign = stack.pop();
                let previousResult = stack.pop();

                result = previousResult + previousSign * result;
            }
        }
    }

    return result;
}

console.log(Hard("1-(2+(3-4))")); // 0
console.log(Hard("10-(2+3)"));    // 5
console.log(Hard("(12+34)"));     // 46
console.log(Hard("1-(5-2)"));     // -2


// basic calcualtor 
// ppractise it to understand the pattern of stack and cal
function Basic(arr){
  let stack=[]
  num=0

  for(let i=0;i<arr.length;i++){
    let ch=arr[i]
    if(ch >=0 && ch<=9){
      stack.push(num*10+Number(ch))
    }
  }
  return stack.join("")
}
console.log(Basic("123"))

// next part step 2:
function Secind(arr){
  let stack=[]
  let num=0
  let sign="+"

  for(let i=0;i<=arr.length;i++){

    let ch=arr[i]

    if(ch ===" "){
      continue
    }

    if(ch >="0" && ch<="9"){
      num=num*10+Number(ch)
    }

    if((ch < "0" || ch>"9")|| i===arr.length){
      if(sign==="+"){
        stack.push(num)
      }else if(sign ==="-"){
        stack.push(-num)
      }else if(sign === "*"){
        stack.push(stack.pop() * num)
      }else if(sign ==="/"){
        stack.push(Math.trunc(stack.pop() / num))
      }
      // reset at each
      num=0
      sign=ch
    }
  }
  let pot=0;
  for(let i of stack){
    pot+=i
  }
  return pot
}
console.log(Secind("12*34-56"))


// parenthesis basic
function basic(arr){

  let stack=[]
  let num=0;
  let result=0
  let sign=1

  for(let i=0;i<=arr.length;i++){
    // here tic checks dekhlo
    let ch=arr[i]

    if(ch ===" "){
      continue
    }

    if(ch >="0" && ch<="9"){
      num=num*10+Number(ch)
    }
    else if(ch === "+" || ch ==="-" || ch==="(" || ch ===")" || i===arr.length){
      result+=sign*num

      num=0

      // 
      if(ch === "+"){
        sign=1
      }else if(ch==="-"){
        sign=-1
      }
      else if (ch ==="("){
        stack.push(result)
        stack.push(sign)

        result=0
        sign=1
      }
      else if( ch ===")"){
        let prevsign=stack.pop()
        let prevcaptian=stack.pop()

        result=prevcaptian+prevsign*result
      }
    } 
  }
  return result
}
console.log(basic("1-(2+(3-4))")); // 0
console.log(basic("10-(2+3)"));    // 5
console.log(basic("(12+34)"));     // 46
console.log(basic("1-(5-2)"));     // -2