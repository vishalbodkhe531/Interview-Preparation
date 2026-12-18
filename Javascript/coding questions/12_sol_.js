// 12. Find the intersection of two arrays
// Input: [1, 2, 3, 4, 5], [3, 4, 5, 6, 7]
// Output: [3, 4, 5]

const arr = [1, 2, 3, 4, 5];
const brr = [3, 4, 5, 6, 7];

const newArr = [];

arr.forEach((e, i) => {
  if (brr.includes(e) && !newArr.includes(e)) {
    newArr.push(e);
  }
});

console.log(newArr);
