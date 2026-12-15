// 9. Find all pairs whose sum equals the target
// Input: [2, 4, 3, 5, 7, 8, 1]
// Target: 9

// Output: [[2, 7], [4, 5], [8, 1]]

const arr = [2, 4, 3, 5, 7, 8, 1];
const target = 9;

for (let i = 0; i < arr.length; i++) {
  for (let j = i+1; j < arr.length; j++) {
    if(arr[i] + arr[j] == 9){
        console.log(`[${arr[i]},${arr[j]}]`)
    }
  }
}
