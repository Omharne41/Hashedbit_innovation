// 1. Scope differences
function scopeTest() {
  var a = 1;
  let b = 2;
  const c = 3;

  if (true) {
    var a = 10;
    let b = 20;
    const c = 30;
    console.log("Inside block:", a, b, c); // 10, 20, 30
  }

  console.log("Outside block:", a, b, c); // 10, 2, 3
}
scopeTest();

// 2. Get second fruit
const fruits = ["Apple", "Banana", "Cherry", "Mango", "Orange"];
function getSecondFruit() {
  return fruits[1];
}
console.log("Second fruit:", getSecondFruit());

// 3. Push and Pop
function modifyArray(arr) {
  arr.push("NewElement");
  arr.pop();
  return arr;
}
console.log("Modified array:", modifyArray(["One", "Two", "Three"]));

// 4. Square numbers using map
const numbers = [1, 2, 3, 4, 5];
function squareNumbers(arr) {
  return arr.map(num => num * num);
}
console.log("Squared numbers:", squareNumbers(numbers));

// 5. Filter odd numbers
function filterOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}
console.log("Odd numbers:", filterOddNumbers(numbers));

// 6. Greeting from object
const person = {
  name: "Om",
  age: 25,
  occupation: "Developer"
};
function greetPerson(obj) {
  console.log(`Hello, my name is ${obj.name}, I'm ${obj.age} years old and I work as a ${obj.occupation}.`);
}
greetPerson(person);

// 7. Calculate rectangle area
function calculateArea(rect) {
  return rect.width * rect.height;
}
console.log("Area of rectangle:", calculateArea({ width: 5, height: 10 }));

// 8. Get object keys
function getObjectKeys(obj) {
  return Object.keys(obj);
}
console.log("Object keys:", getObjectKeys(person));

// 9. Merge two objects
function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}
console.log("Merged object:", mergeObjects({ a: 1 }, { b: 2 }));

// 10. Sum using reduce
const numArray = [10, 20, 30, 40];
function sumArray(arr) {
  return arr.reduce((sum, val) => sum + val, 0);
}
console.log("Sum of array:", sumArray(numArray));
