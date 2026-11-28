// // ==================================================
// // KADANE ALGORITHM PRACTICE
// // ==================================================


// // ==================================================
// // PATTERN 1: BASIC KADANE
// // ==================================================

// Q1. Maximum Subarray Sum
function q1(arr) {
    let BestEnding=arr[0]
    let result=arr[0]

    for(let i=0;i<arr.length;i++){
        let current=arr[i]

        BestEnding=Math.max(current,BestEnding+current)
        result=Math.max(result,BestEnding)
    }
    return result
}

console.log("Q1:", q1([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
// Expected: 6


// // Q2. All Negative
function q2(arr) {
    let BestEnding=arr[0]
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

        BestEnding=Math.max(current,BestEnding+current)
        result=Math.max(result,BestEnding)
    }
    return result

}

console.log("Q2:", q2([-5, -2, -8, -1]));
// // Expected: -1



// // ==================================================
// // PATTERN 2: SUBARRAY TRACKING
// // ==================================================

// // Q4. Return Maximum Subarray
function q4(arr) {
let BestEnding=arr[0]
let result=arr[0]
let start=0;
let beststart=0;
let end=0;

for(let i=0;i<arr.length;i++){
    let current=arr[i]

    // staring labuge upper toh   steo barya startng
    if(current>=BestEnding+current){
        start=i
    }
    // best ending labli
    BestEnding=Math.max(current,BestEnding+current)
    // kya besteinding best hai    steo barya ending ka
    if(BestEnding>result){
        beststart=start
        end=i
    }
    // result update krde
     result=Math.max(result,BestEnding)

}     
return {result,"Array":arr.slice(beststart,end+1)}
}

console.log(
    "Q4:",
    q4([-2, 1, -3, 4, -1, 2, 1, -5, 4])
)
// // Expected: [4, -1, 2, 1]


// // Q5. Return Start and End Index
function q5(arr) {
    // siraf undex dauga abb ok

    let BestEnding=arr[0]
    let result=arr[0]

    let start=0;
    let bestStart=0
    let end=0;

    for(let i=0;i<arr.length;i++){
        let current=arr[i]

        if(current>BestEnding+current){
            start=i
        }

        BestEnding=Math.max(current,BestEnding+current)

        if(BestEnding>result){
            bestStart=start
            end=i
        }

        result=Math.max(result,BestEnding)
    }

    return {start:bestStart , end:end+1 ,lenght:end-bestStart+1}
}

console.log("Q5:", q5([1, -3, 5, -2, 9, -8, -6, 4]));



// // ==================================================
// // PATTERN 3: ONE DELETION ⭐
// // ==================================================

// // Q6. Maximum Sum With One Deletion
function q6(arr) {  
    let noDelete=arr[0]
    let oneDelete=-Infinity;
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

        let newnoDelete=Math.max(current,noDelete+current)

        let newOneDelete=Math.max(noDelete,oneDelete+current)

       noDelete=newnoDelete
     oneDelete=newOneDelete

        result=Math.max(result,newOneDelete,newnoDelete)
    }
    return result
}

console.log("Q6:", q6([1, -2, 3, 4]));
// // Expected: 8


// // Q7
function q7(arr) {
 let noDelete=arr[0]
    let oneDelete=-Infinity;
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

        let newnoDelete=Math.max(current,noDelete+current)

        let newOneDelete=Math.max(noDelete,oneDelete+current)

       noDelete=newnoDelete
     oneDelete=newOneDelete

        result=Math.max(result,newOneDelete,newnoDelete)
    }
    return result

}

console.log("Q7:", q7([2, 1, -2, -5, -2]));
// // Expected: 3


// // Q8
function q8(arr) {

 let noDelete=arr[0]
    let oneDelete=-Infinity;
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

        let newnoDelete=Math.max(current,noDelete+current)

        let newOneDelete=Math.max(noDelete,oneDelete+current)

       noDelete=newnoDelete
     oneDelete=newOneDelete

        result=Math.max(result,newOneDelete,newnoDelete)
    }
    return result

}

console.log("Q8:", q8([8, -1, 6, -7, 2]));


// // Q9. All Negative

function q9(arr) {

 let noDelete=arr[0]
    let oneDelete=-Infinity;
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

        let newnoDelete=Math.max(current,noDelete+current)

        let newOneDelete=Math.max(noDelete,oneDelete+current)

       
      

       noDelete=newnoDelete
     oneDelete=newOneDelete


   

        result=Math.max(result,newOneDelete,newnoDelete)
    }
    return result

}

console.log("Q9:", q9([10, -5, 10, -5, 10]));
// Expected: -2



// // ==================================================
// // PATTERN 4: MAXIMUM PRODUCT
// // ==================================================

// // Q10
function q10(arr) {
    let maxSum=arr[0]
    let minSum=arr[0]
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]


   let  LmaxSum=Math.max(current,maxSum*current,minSum*current)
   let  LminSum=Math.min(current,minSum*current,maxSum*current)

    maxSum=LmaxSum
    minSum=LminSum

    result=Math.max(result,maxSum)
    }
    return result
}
console.log("Q10:", q10([2, 3, -2, 4]));
// // Expected: 6


// // Q11
function q11(arr) {
    let MP=arr[0]
    let MINP=arr[0]
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    let Max=Math.max(current,MP*current,MINP*current)

    let Min=Math.min(current,MP*current,MINP*current)

    // UPDATE IT
    MP=Max
    MINP=Min

    result=Math.max(result,MP)
    }
    return result
}

console.log("Q11:", q11([-2, 3, -4]));
// // Expected: 24


// // Q12
function q12(arr) {
    let MP=arr[0]
    let MINP=arr[0]
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    let Max=Math.max(current,MP*current,MINP*current)

    let Min=Math.min(current,MP*current,MINP*current)

    // UPDATE IT
    MP=Max
    MINP=Min

    result=Math.max(result,MP)
    }
    return result
}


console.log("Q12:", q12([-2, 0, -1]));


// // Q13
function q13(arr) {
    let MP=arr[0]
    let MINP=arr[0]
    let result=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    let Max=Math.max(current,MP*current,MINP*current)

    let Min=Math.min(current,MP*current,MINP*current)

    // UPDATE IT
    MP=Max
    MINP=Min

    result=Math.max(result,MP)
    }
    return result
}


console.log("Q13:", q13([2, -5, -2, -4, 3]));



// // ==================================================
// // PATTERN 5: MAXIMUM ABSOLUTE SUM
// // ==================================================

// Q14
function q14(arr) {

    let be=arr[0]
    let ms=arr[0]

    let me=arr[0]
    let mms=arr[0]

    let abs=Math.abs(arr[0])


    for(let i=1;i<arr.length;i++){
        let current=arr[i]
        // max SUM nad MIN sum da ABS

    be=Math.max(current,current+be)
    ms=Math.max(ms,be)


    me=Math.min(current,current+me)
    mms=Math.min(mms,me)

    abs=Math.abs(mms)
    }
    // usss usm da absolute kadlo then ode nal tuhada Abs sun nikal jauag oda max 

    return Math.max(ms,abs)
}

console.log("Q14:", q14([1, -3, 2, 3, -4]));


// // Q15
function q15(arr) {

    let be=arr[0]
    let ms=arr[0]

    let me=arr[0]
    let mms=arr[0]

    let abs=Math.abs(arr[0])


    for(let i=1;i<arr.length;i++){
        let current=arr[i]
        // max SUM nad MIN sum da ABS

    be=Math.max(current,current+be)
    ms=Math.max(ms,be)


    me=Math.min(current,current+me)
    mms=Math.min(mms,me)

    abs=Math.abs(mms)
    }
    // usss usm da absolute kadlo then ode nal tuhada Abs sun nikal jauag oda max 

    return Math.max(ms,abs)
    

}

console.log("Q15:", q15([2, -5, 1, -4, 3]));



// // ==================================================
// // PATTERN 6: CIRCULAR SUBARRAY
// // ==================================================

// Q16
function q16(arr) {
    let total=arr[0]

    let ms=arr[0]
    let be=arr[0]

    let mms=arr[0]
    let me=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    be=Math.max(current,be+current)
    ms=Math.max(ms,be)

    me=Math.min(current,me+current)
    mms=Math.min(mms,me)

    total+=current
    }

    if(ms < 0){
        return ms
    }

    return Math.max(ms,total-mms)

}

console.log("Q16:", q16([5, -3, 5]));


// // Expected: 10


// // Q17
function q17(arr) {

      let total=arr[0]

    let ms=arr[0]
    let be=arr[0]

    let mms=arr[0]
    let me=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    be=Math.max(current,be+current)
    ms=Math.max(ms,be)

    me=Math.min(current,me+current)
    mms=Math.min(mms,me)

    total+=current
    }

    if(ms < 0){
        return ms
    }

    return Math.max(ms,total-mms)

}


console.log("Q17:", q17([3, -2, 2, -3]));


// // Q18. All Negative
function q18(arr) {


      let total=arr[0]

    let ms=arr[0]
    let be=arr[0]

    let mms=arr[0]
    let me=arr[0]

    for(let i=1;i<arr.length;i++){
        let current=arr[i]

    be=Math.max(current,be+current)
    ms=Math.max(ms,be)

    me=Math.min(current,me+current)
    mms=Math.min(mms,me)

    total+=current
    }

    if(ms < 0){
        return ms
    }

    return Math.max(ms,total-mms)

}
console.log("Q18:", q18([-3, -2, -5]));
// // Expected: -2



// // ==================================================
// // PATTERN 7: K DELETIONS
// // ==================================================

// // Q19
function q19(arr, k) {
    

}

console.log("Q19:", q19([1, -2, 3, 4], 1));


// // Q20
// function q20(arr, k) {

//     // Write code here

// }

// console.log("Q20:", q20([5, -2, -3, 4, -1], 2));


// // Q21
// function q21(arr, k) {

//     // Write code here

// }

// console.log("Q21:", q21([8, -1, -2, 5, -3, 4], 2));



// // ==================================================
// // PATTERN 8: ONE MODIFICATION
// // ==================================================

// // Q22
// function q22(arr) {

//     // Write code here

// }

// console.log("Q22:", q22([1, -2, 3, 4]));


// // Q23
// function q23(arr) {

//     // Write code here

// }

// console.log("Q23:", q23([-5, 2, -3, 4]));



// // ==================================================
// // PATTERN 9: ADVANCED STATE
// // ==================================================

// // Q24
// function q24(arr) {

//     // Write code here

// }

// console.log("Q24:", q24([1, -2, 3, -4, 5]));


// // Q25
// function q25(arr) {

//     // Write code here

// }

// console.log("Q25:", q25([4, -1, -2, 3, -5, 6]));