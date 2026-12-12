// 1] Find the second largest number in an array
// Input: [10, 25, 8, 45, 30, 45]
// Output: 30

const arr = [45,111,21, 25, 8, 10, 30];

let larg = -Infinity;
let secLarg = -Infinity;

for (let i = 0; i < arr.length; i++) {
  if (larg < arr[i]) {
    secLarg = larg
    larg = arr[i];
  }
  if(secLarg < arr[i] && arr[i] < larg){{
    secLarg = arr[i];
  }

  }
}

console.log(larg);
console.log(secLarg);