// 8. Find the longest word in a sentence
// Input: "I am a JavaScript developer"
// Output: "JavaScript"

const str = "I am a JavaScript developer";

const arr = str.split(" ");
let maxLeng = 0;
let ans = ""
arr.forEach((e, i) => {
   if(maxLeng < e.length){
    maxLeng = e.length;
    ans = e;
   }
});


console.log(maxLeng);
console.log(ans);