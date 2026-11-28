// 5 questions :
// tokens = ["2","1","+","3","*"]

function PolishNotations(token){
    let stack=[]
  

  for(let i=0;i<token.length;i++){
    if(token[i] ==="+" || token[i] ==="*" || token[i] ==="-" || token[i] ==="/"){
        let b=Number(stack.pop())
        let a=Number(stack.pop())

        if(token[i] === "+"){
            stack.push(a+b)
        }else if(token[i] === "-"){
            stack.push(a-b)
        }else if(token[i] ==="/"){
            stack.push(Math.trunc(a/b))
        }else if(token[i] ==="*"){
            stack.push(a*b)
        }
    }else{
        stack.push(Number(token[i]))
    }
  }
  return Number(stack)
}
console.log(PolishNotations(["3","2","+","3","*"]))



// calcaulator :


function calculate(s) {

    let first = "";
    let second = "";
    let operator = "";

    for (let ch of s) {

        if (ch === "+" || ch === "*" ||
            ch === "-" || ch === "/") {

            operator = ch;

        } else if (operator === "") {

            first += ch;

        } else {

            second += ch;
        }
    }

    let a = Number(first);
    let b = Number(second);

    if (operator === "+") return a + b;
    if (operator === "-") return a - b;
    if (operator === "*") return a * b;
    if (operator === "/") return a / b;
}

console.log(calculate("5+3"));   // 8
console.log(calculate("10-4"));  // 6
console.log(calculate("6*3"));   // 18
console.log(calculate("20/5"));  // 4
