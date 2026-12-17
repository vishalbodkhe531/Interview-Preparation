function outer() {
  let name = "Vishal";

  function inner1() {
    console.log(name);
  }
  function inner2() {
    console.log("Ram");
  }

  return (inner1, inner2);
}

const result = outer();

result();
