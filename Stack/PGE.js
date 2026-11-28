function PGE(arr){
    let stack=[]
    let ans=new Array(arr.length).fill(-1)

    for(let i=0;i<arr.length;i++){
        while(stack.length && arr[stack[stack.length-1]] <=arr[i]){
            stack.pop()
        }
        if(stack.length){
            ans[i]=arr[stack[stack.length-1]]
        }
        stack.push(i)
    }
    return ans
}
console.log(PGE(arr = [4, 2, 7, 3, 5]))


// questions kita (HARD) number of visible queue da dekho jara
function Hard(arr){
    let stack=[]
    let result=new Array(arr.length).fill(0)

    for(let i=arr.length-1;i>=0;i--){
        while(stack.length && arr[stack[stack.length-1]] <= arr[i]){
            stack.pop()
            result[i]++
        }
        // agar woh hai then usko bhi add krdo
        if(stack.length){
            result[i]++
        }
        stack.push(i)
    }
    return result
}
console.log(Hard([10,6,8,5,11,9]))

// ramp rage medium life that is normal one
function rage(high){
    let stack=[]
    let max=-Infinity

    for(let i=0;i<high.length;i++){
        if(!stack.length || high[i] < high[stack[stack.length-1]]){
            stack.push(i)
        }
    }

    for(let j=high.length-1;j>=0;j--){
        while(stack.length && high[stack[stack.length-1]] <= high[j]){
            let pop=stack.pop()
            max=Math.max(max,j-pop)
        }
    }
    return max === -Infinity?0:max
}
console.log(rage([6,0,8,2,1,5]))