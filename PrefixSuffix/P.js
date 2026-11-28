let arr=[1,2,3,4,5,6]

// prefix sum template practise
let P=new Array(arr.length)

P[0]=arr[0]
for(let i=1;i<arr.length;i++){
    P[i]=P[i-1]+arr[i]
}
console.log(P)


// Ques 2:☺️☺️
// Sum of Elements Before Each Index
// You are given an array:
// let arr = [3, 5, 2, 7, 4];
// Create a new array P such that:
// P[i] contains the sum of all elements that appear before index i.

let Su=new Array(arr.length)
Su[0]=0

for(let i=1;i<arr.length;i++){
    Su[i]=Su[i-1]+arr[i-1]
}
console.log(Su)


// negitive number
let arrs = [5, -2, 4, -3, 6];

let L=new Array(arrs.length)

L[0]=arrs[0]

for(let i=1;i<arrs.length;i++){
    L[i]=L[i-1]+arrs[i]
}
console.log(L)


let num=[3,1,4,2,5]
let ds=new Array(num.length+1)
ds[0]=num[0] // 0 
for(let i=1;i<=num.length;i++){
    ds[i]=ds[i-1]+num[i]
}
console.log(ds)

// range Sum nikalo iska abb bass
// 3 + 4+2 // left=1 right=3 
// function RangeSum(left,right){
//     return (
//         ds[right+1]-ds[left]
//     )
// }
// console.log(RangeSum(1,3))

// 10 questions 
// 1 
// range Sum 
function Pref(arr,left,right){
    let nums=arr;

    let PrefSum=new Array(nums.length+1)
    PrefSum[0]=0;

    for(let i=0;i<nums.length;i++){
        PrefSum[i+1]=PrefSum[i]+nums[i]
    }
    return PrefSum[right+1]-PrefSum[left]
}
console.log(Pref([1,2,3,4,5],1,3))



var NumMatrix = function(matrix) {
    let m=matrix.length// row
    let n=matrix[0].length // col

    let prefMatix=[]

    for(let i=0;i<=m;i++){
        let row=[]
        for(let j=0;i<=n;j++){
            row.push(0)
        }
          prefMatix.push(row)
    }
    console.log(prefMatix)
};
NumMatrix([1,2,3,4],[1,2,3,4],[1,2,3,4])

let nums=[1,2,3,4]
 let pref = new Array(nums.length+1)
    pref[0] = 0
    for (let i = 1; i <= nums.length; i++) {
        pref[i] = pref[i-1] + nums[i-1]
    }
    console.log(pref)