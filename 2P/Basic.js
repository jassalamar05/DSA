// 1. Swap First and Last
// Given an integer array nums, swap the first element with the last element using two pointers.
// Example:
// Input:  [1, 2, 3, 4, 5]
// Output: [5, 2, 3, 4, 1]
function Swap(nums){
    let left=0;
    let right=nums.length-1;
    let p=nums;

    let swap=p[left];
    p[left]=p[right]
    p[right]=swap;
  
    return p
}
console.log(Swap([1,2,3,4,5]))

// both are cprrect
function swapFirstLast(nums){
    let left = 0;
    let right = nums.length - 1;

    let temp = nums[left];
    nums[left] = nums[right];
    nums[right] = temp;

    return nums;
};
console.log(swapFirstLast([1,2,3,4,5]))
// 2. Reverse an Array
// Given an integer aray nums, reverse the array in-place using two pointers.
// Example:
// Input:  [1, 2, 3, 4, 5]
// Output: [5, 4, 3, 2, 1]

function Reverse(arr){
    let L=0;
    let R=arr.length-1;
    
    while(L<R){
        let swap=arr[L];
        arr[L]=arr[R]
        arr[R]=swap;

        L++
        R--
    } return arr; 
}
console.log(Reverse([1,2,3,4,5]))

// 3. Check Array Palindrome
// Given an integer array nums, return true if the array reads the same from left to right and right to left. Otherwise, return false.
// Example:
// Input:  [1, 2, 3, 2, 1]
// Output: true
// Input:  [1, 2, 3, 4]
// Output: false


function Palindrome(num){
    let l=0;
    let r=num.length-1;

    while(l<r){
        if(num[l] !==num[r]){
            return false;
        }
        l++;
        r--;
    } return true; 
  
}
console.log(Palindrome([1,2,3,2,1]))
console.log(Palindrome([1,2,3,4]))

// 4. Reverse a String
// Given a string s, reverse the string using two pointers.
// Example:
// Input:  "hello"
// Output: "olleh"
function reverseString(a){
    let arr=a.split("")
    let l=0;
    let r=a.length-1

   while(l<r){
    let p=arr[l];
    arr[l]=arr[r]
    arr[r]=p

    l++;
    r--;
   }return arr.join("")
}
console.log(reverseString("hello"))

// 5. Check String Palindrome
// Given a string s, return true if it is a palindrome. Otherwise, return false.
// Example:
// Input:  "madam"
// Output: true
// Input:  "hello"
// Output: false

function checkString(a){
let arr=a.split("")

let l=0;
let r=a.length-1;

    while(l<r){
        if(arr[l] !== arr[r]){
            return false
        };
    l++;
    r--;
    }
    return true
}
console.log(checkString("madam"))
console.log(checkString("hello"))

// 6. Compare Opposite Elements
// Given an integer array nums, compare the first element with the last element, the second element with the second-last element, and so on.
// Return true if all opposite pairs are equal, otherwise return false.
// Example:
// Input:  [1, 2, 3, 3, 2, 1]
// Output: true
// Input:  [1, 2, 3, 4, 2, 1]
// Output: false



// 7. Count Equal Opposite Pairs
// Given an integer array nums, use two pointers to compare elements from both ends and return the number of pairs whose values are equal.
// Example:
// Input:  [1, 2, 3, 3, 2, 5]
// Output: 2
// Explanation:
// 1 ≠ 5
// 2 = 2  → pair 1
// 3 = 3  → pair 2
// 8. Print Sum of Opposite Pairs
// Given an integer array nums, use two pointers and print the sum of each pair formed by the first and last elements, second and second-last elements, etc.
// Example:
// Input: [1, 2, 3, 4, 5, 6]
// Output:
// 7
// 6
// 6
// Pairs:
// 1 + 6 = 7
// 2 + 5 = 7
// 3 + 4 = 7





















// 🟡 Level 1 — Basic Logic
// 9. Two Sum in Sorted Array
// Given a sorted integer array nums and an integer target, determine whether there exists a pair of elements whose sum is equal to target.
// Use two pointers.
// Example:
// Input:  nums = [1, 2, 4, 6, 8], target = 10
// Output: true
// Because:
// 2 + 8 = 10
// 4 + 6 = 10




// 10. Find Pair With Sum Less Than Target
// Given a sorted integer array nums and an integer target, find whether there exists a pair whose sum is less than target.
// Example:
// Input:  nums = [1, 2, 3, 5, 8], target = 7
// Output: true
// Because:
// 1 + 5 = 6 < 7





// 11. Find Pair With Sum Greater Than Target
// Given a sorted integer array nums and an integer target, find whether there exists a pair whose sum is greater than target.
// Example:
// Input:  nums = [1, 2, 4, 6, 8], target = 10
// Output: true
// Because:
// 4 + 8 = 12 > 10





// 12. Merge From Both Ends
// Given a sorted integer array nums, create a new array by repeatedly comparing the elements at the left and right pointers and adding the smaller element to the new array.
// Example:
// Input: [1, 3, 5, 7, 9]
// Output: [1, 3, 5, 7, 9]
// Goal: Is question mein focus result se zyada left aur right pointer movement samajhna hai.






// MERGE TWO SORTED ARRAY:
// Question 1 — Basic Merge
// Do sorted arrays diye hain:
// arr1 = [1, 3, 5]
// arr2 = [2, 4, 6]
// In dono ko merge karke ek sorted array return karo.
// ???????????????????????????????????????????????????????????????????
// Expected Output
// [1, 2, 3, 4, 5, 6]
// Rules
// 2 pointers use karne hain.
// i → arr1
// j → arr2
// Har step pe arr1[i] aur arr2[j] compare karo.
// Jo chhota ho, result mein daalo.
// Abhi code mat dekho — khud try karo.

function MergeTwoArray(arr1,arr2){
    let i=0;      // 2pointers
    let j=0;

    let n=arr1.length;    //length of each arrry;
    let m=arr2.length;

    let arraySorted=[]
   

    while(i<n && j<m){
        if(arr1[i]<=arr2[j]){
            arraySorted.push(arr1[i])
            i++;
        }else{
            arraySorted.push(arr2[j])        
                j++;
        }
    }

    // last ki cond dekho ke array pura complete ho gya hau ke nai 
    while(i<n){
        arraySorted.push(arr1[i])
        i++;
    }

    while(j<m){
        arraySorted.push(arr2[j])
        j++
    } return arraySorted;          // returned array ke bare mie socho jara okay
}
console.log(MergeTwoArray([1,3,5] , [2,4,6]))



// Abhi tumhara next question 👇
// Q2:
// arr1 = [1, 2, 7, 10]
// arr2 = [3, 4, 5, 6]


function Sort(a,b){
    // 2pointers 

    let r=0;
    let t=0;

    // length dekho dona di
    let n=a.length;
    let m=b.length;

    // array jidde ch push krna result 
    let array=[];

    while(r<n && t<m){   // bache bus ch hi bnaithe a hun compare krlo
        if(a[r] < b[t]){
            array.push(a[r]);
            r++;
        }else{
            array.push(b[t])
            t++
        }
    }

    // je koi bhar reh gya ya koi extra bcaga bachay aohnu dekho jo comapre ni houga tat is 

    // if n=2   and m=3   toh jehra m wala last bacha a ohh kidde nal compare houga kise nal nai soo ohnu bass add krdooo

    while(r<n){
        array.push(a[r])
        r++
    }
    while(t<m){
        array.push(array[t])
        t++
    }

    return array
}

console.log(Sort([1,2,7,10] , [3,4,5,6]))
