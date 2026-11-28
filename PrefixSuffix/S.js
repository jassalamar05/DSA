let arr=[1,2,3,4,5,6]

let S=new Array(arr.length)

S[arr.length-1]=arr[arr.length-1]
for(let i=arr.length-2;i>=0;i--){
    S[i]=S[i+1]+arr[i]
}
console.log(S)


// Basic Suffix ka sum check krna hai abb ke kya hoga right

let arrs=[2,4,1,5,3]
let D=new Array(arrs.length)

D[arrs.length-1]=arrs[arrs.length-1]

for (let i=arrs.length-2; i>=0;i--){
    D[i]=D[i+1]+arrs[i]
}
console.log(D)


// After each index ki sum si
// array set banalya
let ar=[4,2,7,1,5]
// new array create kro same lenght as ar
let P=new Array(ar.length)
// last ch add krdo 0
P[ar.length-1]=0

for (let i=ar.length-1;i>0;i--){
    P[i-1]=P[i]+ar[i]
}
console.log(P)




/**
 * @param {number[]} nums
 * @param {number} lower
 * @param {number} upper
 * @return {number}
 */
var countRangeSum = function(nums, lower, upper) {
    // Step 1: Prefix Sum banao
    let pref = new Array(nums.length + 1);
    pref[0] = 0;

    for (let i = 1; i <= nums.length; i++) {
        pref[i] = pref[i - 1] + nums[i - 1];
    }

    // Step 2: Merge Sort + counting
    function mergeSort(left, right) {
        // Ek element ya empty range: koi pair nahi
        if (left >= right) return 0;

        let mid = Math.floor((left + right) / 2);

        // Step 3: Left aur right halves mein count karo
        let count = mergeSort(left, mid);
        count += mergeSort(mid + 1, right);

        // Step 4: Cross-half valid range sums count karo
        let low = mid + 1;
        let high = mid + 1;

        for (let i = left; i <= mid; i++) {
            // pref[j] - pref[i] >= lower
            while (
                low <= right &&
                pref[low] - pref[i] < lower
            ) {
                low++;
            }

            // pref[j] - pref[i] <= upper
            while (
                high <= right &&
                pref[high] - pref[i] <= upper
            ) {
                high++;
            }

            count += high - low;
        }

        // Step 5: Dono sorted halves ko merge karo
        let temp = [];
        let i = left;
        let j = mid + 1;

        while (i <= mid && j <= right) {
            if (pref[i] <= pref[j]) {
                temp.push(pref[i++]);
            } else {
                temp.push(pref[j++]);
            }
        }

        while (i <= mid) {
            temp.push(pref[i++]);
        }

        while (j <= right) {
            temp.push(pref[j++]);
        }

        // Sorted result ko original prefix array mein copy karo
        for (let k = 0; k < temp.length; k++) {
            pref[left + k] = temp[k];
        }

        return count;
    }
    return mergeSort(0, pref.length - 1);
};


