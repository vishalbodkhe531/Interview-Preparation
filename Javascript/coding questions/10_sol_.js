// 10. Group an array of objects by a property
// Input: [
//   { name: "Amit", role: "Developer" },
//   { name: "Rahul", role: "Designer" },
//   { name: "Vishal", role: "Developer"}
// ]
// Output: {
//   Developer: ["Amit", "Vishal"],
//   Designer: ["Rahul"]
// }

const arr = [
  { name: "Amit", role: "Developer" },
  { name: "Rahul", role: "Designer" },
  { name: "Vishal", role: "Developer" },
];

const obj = {};

for (let i of arr) {
  if (!obj[i.role]) {
    obj[i.role] = [i.name];
  } else {
    obj[i.role].push(i.name);
  }
}

console.log(obj);




