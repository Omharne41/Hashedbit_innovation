// Q1: Display even numbers from 1 to 100
console.log("Q1: Even numbers from 1 to 100:");
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// Q2: Calculator using switch
function calculate(a, b, operator) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b !== 0 ? a / b : "Cannot divide by zero";
    default:
      return "Invalid operator";
  }
}
console.log("\nQ2: Calculator");
console.log("10 + 5 =", calculate(10, 5, '+'));
console.log("10 - 5 =", calculate(10, 5, '-'));
console.log("10 * 5 =", calculate(10, 5, '*'));
console.log("10 / 5 =", calculate(10, 5, '/'));

// Q3: Tax calculator using switch
function findTax(salary) {
  let taxRate;
  switch (true) {
    case (salary > 0 && salary <= 500000):
      taxRate = 0;
      break;
    case (salary > 500000 && salary <= 1000000):
      taxRate = 0.1;
      break;
    case (salary > 1000000 && salary <= 1500000):
      taxRate = 0.2;
      break;
    case (salary > 1500000):
      taxRate = 0.3;
      break;
    default:
      return "Invalid salary";
  }
  return salary * taxRate;
}
console.log("\nQ3: Tax Calculation");
console.log("Tax on 400000 =", findTax(400000));
console.log("Tax on 800000 =", findTax(800000));
console.log("Tax on 1200000 =", findTax(1200000));
console.log("Tax on 2000000 =", findTax(2000000));

// Q4: Sum of products of corresponding digits
function sumOfDigitProducts(n1, n2) {
  let s1 = n1.toString().split('').reverse();
  let s2 = n2.toString().split('').reverse();
  let len = Math.max(s1.length, s2.length);
  let sum = 0;

  for (let i = 0; i < len; i++) {
    let d1 = parseInt(s1[i] || 0);
    let d2 = parseInt(s2[i] || 0);
    sum += d1 * d2;
  }
  return sum;
}
console.log("\nQ4: Sum of Products of Corresponding Digits");
console.log("sumOfDigitProducts(6, 34) =", sumOfDigitProducts(6, 34));
console.log("sumOfDigitProducts(123, 456) =", sumOfDigitProducts(123, 456));
