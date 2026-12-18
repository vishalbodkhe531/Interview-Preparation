// 11. Move all zeros to the end of an array
// Input: [0, 1, 0, 3, 12, 0, 5]
// Output: [1, 3, 12, 5, 0, 0, 0]

const arr = [0, 0, 0, 0, 1, 0, 3, 12, 0, 5];

let idx = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] != 0) {
    let temp = arr[idx];
    arr[idx] = arr[i];
    arr[i] = temp;
    idx++;
  }
}

console.log(arr);
