// 6. Flatten a nested array
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

// const arr = [1, [2, 3], [4, [5, 6]]];

// console.log(arr.flat(Infinity));

const arr = [1, [2, 3], [4, [5, 6]]];

const result = [];

const flateArr = (arr) => {
  for (let e of arr) {
    if (Array.isArray(e)) {
      flateArr(e);
    } else {
      result.push(e);
    }
  }
};

flateArr(arr);
console.log(result);
