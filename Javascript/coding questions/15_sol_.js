// 15. Capitalize the first letter of every word
// Input: "hello vishal welcome to javascript"
// Output: "Hello Vishal Welcome To Javascript"

const str = "hello vishal welcome to javascript";

const arr = str.split(" ");

arr.forEach((e, i) => {
  const firstLetter = e.slice(0, 1).toUpperCase();
  arr[i] = firstLetter + e.slice(1, e.length);
});

console.log(arr.join(" "));
