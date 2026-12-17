// 2. Find the frequency of each character in a string
// Input: "javascript"
// Output: { j: 1, a: 2, v: 1, s: 1, c: 1, r: 1, i: 1, p: 1, t: 1 }

const inputString = "javascript";
const obj = {};

for(let i of inputString){
   if(obj[i]){
    obj[i]++;
   }else{
    obj[i] = 1;
   }
}

console.log(obj);