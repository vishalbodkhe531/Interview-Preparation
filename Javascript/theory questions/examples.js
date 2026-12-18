// function outer() {
//   let name = "Vishal";

//   function inner1() {
//     console.log(name);
//   }
//   function inner2() {
//     console.log("Ram");
//   }

//   return (inner1, inner2);
// }

// const result = outer();

// result();

const obj1 = {
  name: "Ram",
  email: "ram@gmail.com",
};

const obj2 = { ...obj1 };

obj2.name = "Sita";

console.log(obj1);
