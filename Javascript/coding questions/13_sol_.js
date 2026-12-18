// 4. Find the most frequently occurring element in an array
// Input: [1, 3, 2, 3, 4, 3, 2]
// Output: 3

const arr = [1, 3, 2, 3, 7, 4, 3, 2];

const obj = {};

for (let i of arr) {
  if (obj[i]) {
    obj[i]++;
  } else {
    obj[i] = 1;
  }
}

let frequencyCounter = 0;
let ans;

for (let i in obj) {
  if (frequencyCounter < obj[i]) {
    frequencyCounter = obj[i];
    ans = Number(i);
  }
}

console.log("Most frequent element : ", ans);
console.log("Frequency : ", frequencyCounter);
