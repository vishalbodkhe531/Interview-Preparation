// 5. Find the missing number in an array
// Input: [1, 2, 3, 5, 6]
// Output: 4

const arr = [1, 2, 10, 3, 5, 6];

const minNo = Math.min(...arr);
const maxNo = Math.max(...arr);

const missingElements = [];
for (let i = minNo; i <= maxNo; i++) {
  if (!arr.includes(i)) {
    missingElements.push(i);
  }
}

console.log(missingElements);

// const arr = [1, 2, 3, 5, 6];

// const n = arr.length + 1;

// const expectedSum = (n * (n + 1)) / 2;

// const actualSum = arr.reduce((acc, curr) => acc + curr, 0);

// console.log(expectedSum - actualSum);
