/**
 Do not return anything, modify nums in-place instead.
 */

// reverse function
function reverse(nums: number[], start: number, end: number): void{
    while (start < end) {
        let temp = nums[start];
        nums[start] = nums[end];
        nums[end] = temp;
        start++;
        end--;
    }
}

function rotate(nums: number[], k: number): void {
    const n = nums.length;
    k = k % n;
    let temp: number[] = [];

    reverse(nums, 0, n - 1);

    // Step 2: Reverse first k elements
    reverse(nums, 0, k - 1);

    // Step 3: Reverse remaining elements
    reverse(nums, k, n - 1);

};

// brute force approach
// function rotate(nums: number[], k: number): void {
//     const n = nums.length;
//     k = k % n;
//     let temp: number[] = [];

//     for (let i = (n - k); i < n; i++) {
//         temp[i - (n - k)] = nums[i];
//     }

//     for (let i = (n - k) - 1; i >= 0; i--) {
//         nums[i + k] = nums[i];
//     }

//     for (let i = 0; i < temp.length; i++) {
//         nums[i] = temp[i];
//     }
// };