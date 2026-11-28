function NGE(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = 0; i < arr.length; i++) {

        while (stack.length && arr[stack[stack.length - 1]] < arr[i]) {

            let index = stack.pop();
            result[index] = arr[i];
        }

        stack.push(i);
    }

    return result;
}
console.log(NSE([4, 5, 2, 10, 8]))
function NSE(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = 0; i < arr.length; i++) {

        while (stack.length && arr[stack[stack.length - 1]] > arr[i]) {

            let index = stack.pop();
            result[index] = arr[i];
        }

        stack.push(i);
    }

    return result;
}
console.log(NSE([4, 5, 2, 10, 8]))

function PGE(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = 0; i < arr.length; i++) {

        while (stack.length && arr[stack[stack.length - 1]] <= arr[i]) {
            stack.pop();
        }

        if (stack.length) {
            result[i] = arr[stack[stack.length - 1]];
        }

        stack.push(i);
    }

    return result;
}
console.log(PGE([4, 5, 2, 10, 8]))


function PSE(arr) {
    let result = new Array(arr.length).fill(-1);
    let stack = [];

    for (let i = 0; i < arr.length; i++) {

        while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) {
            stack.pop();
        }

        if (stack.length) {
            result[i] = arr[stack[stack.length - 1]];
        }

        stack.push(i);
    }

    return result;
}
console.log(PSE([4, 5, 2, 10, 8]))