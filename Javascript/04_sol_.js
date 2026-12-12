// 4. Check whether two strings are anagrams
// Input: "listen", "silent"
// Output: true

const str1 = "listen";
const str2 = "silent";

const res1 = str1.split("").sort();
const res2 = str2.split("").sort();

if (str1.length !== str2.length) {
  console.log("two strings are not anagrams");
  return;
}

if (res1.join("") === res2.join("")) {
  console.log("two strings are anagrams");
} else {
  console.log("two strings are not anagrams");
}
