// 16. Find the maximum sum of consecutive K elements
// Input: [2, 1, 5, 1, 3, 2]
// K: 3
// Output: 9

const arr = [2, 1, 5, 1, 3, 2];

const k = 4;

let maxSum = -Infinity;

for (let i = 0; i <= arr.length - k; i++) {
  let sum = 0;
  for (let j = i; j < i + k; j++) {
    sum += arr[j];
  }
  if (maxSum < sum) {
    maxSum = sum;
  }
}

console.log(maxSum);
