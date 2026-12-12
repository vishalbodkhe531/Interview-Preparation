// 3. Remove duplicate elements from an array
// Input: [1, 2, 3, 2, 4, 5, 1]
// Output: [1, 2, 3, 4, 5]

const arr = [1, 2, 3, 3, 1, 2, 2, 4, 5, 1, 5, 5, 5, 5];
// const res = arr.filter((e,i)=> arr.indexOf(e) === i);  // using filter also we can do it

const newArr = [];

arr.forEach((e, i) => {
  if (!newArr.includes(e)) {
    newArr.push(e);
  }
});

console.log(newArr);
