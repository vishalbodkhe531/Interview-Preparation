// 14. Rotate an array to the right by K positions
// Input: [1, 2, 3, 4, 5]
// K: 2
// Output: [4, 5, 1, 2, 3]

const arr = [1, 2, 3, 4, 5];
const k = 3;

const arrSlice = arr.splice(arr.length - k, k);
const result = [...arrSlice, ...arr];

console.log(result);
