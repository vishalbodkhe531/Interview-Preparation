// 8. Find the first non-repeating character
// Input: "aabbcddee"
// Output: "c"

const str = "baabb21";
const obj = {};

for (let e of str) {
  if (obj[e]) {
    obj[e]++;
  } else {
    obj[e] = 1;
  }
}

console.log(obj);

for (let i of str) {
  if (obj[i] === 1) {
    console.log(i);
    break;
  }
}
