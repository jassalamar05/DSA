// Level 2 – Arrays and Strings (Day 3–4)
// No.	Problem	Difficulty
// 11	Print array elements	Easy
function Array(arr,index=0){

    if(index === arr.length) return 

    console.log(arr[index])

    return Array(arr,index+=1)
}
(Array([1,2,3,4,5]))
// 12	Sum of array elements	Easy

function SumArray(arr,index=0){
    
    if(index === arr.length) 
        return 0

    return arr[index]+ SumArray(arr,index+=1)
     
}
console.log(SumArray([1,2,3,4]))

// 13	Find maximum in array	Easy
// 14	Find minimum in array	Easy
// 15	Check sorted array	Easy
// 16	Linear search	Easy
// 17	Binary search	Medium
// 18	Reverse an array	Easy
// 19	Reverse a string	Easy
// 20	Check palindrome string	Easy