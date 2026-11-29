// Q1. Create and call a function
function greet() {
  console.log("Welcome to JavaScript Programming!");
}
greet();

// Q2. Function with parameters
function displayName(name) {
  console.log("Hello, " + name + "! Welcome to the class.");
}
displayName("Ram");

// Q3. Add two numbers
function addNumbers(a, b) {
  console.log("Sum: " + (a + b));
}
addNumbers(10, 20);

// Q4. Square of a number
function findSquare(number) {
  console.log("Square: " + number * number);
}
findSquare(5);

// Q5. Function with return value
function calculateArea(length, width) {
  return length * width;
}
let area = calculateArea(10, 5);
console.log("Area:", area);

// Q6. Even or odd
function checkEvenOdd(number) {
  if (number % 2 == 0) {
    console.log("Even Number");
  } else {
    console.log("Odd Number");
  }
}
checkEvenOdd(8);
checkEvenOdd(7);

// Q7. Largest of two numbers
function findLargest(a, b) {
  if (a > b) {
    console.log("Largest Number: " + a);
  } else if (b > a) {
    console.log("Largest Number: " + b);
  } else {
    console.log("Both numbers are equal.");
  }
}
findLargest(25, 40);
findLargest(30, 30);

// Q8. Sum of array elements
function calculateSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
let numbers = [10, 20, 30, 40, 50];
let result = calculateSum(numbers);
console.log("Total Sum:", result);

// Q9. Student grade
function calculateGrade(marks) {
  if (marks < 0 || marks > 100) return "Invalid marks";
  else if (marks >= 90) return "A+";
  else if (marks >= 80) return "A";
  else if (marks >= 70) return "B";
  else if (marks >= 60) return "C";
  else if (marks >= 50) return "D";
  else return "F";
}
console.log("Student Grade:", calculateGrade(85));
console.log("Student Grade:", calculateGrade(95));
console.log("Student Grade:", calculateGrade(45));
console.log("Student Grade:", calculateGrade(120));

// Q10. Arrow function
const multiplyNumbers = (a, b) => {
  return a * b;
};
let product = multiplyNumbers(5, 4);
console.log("Multiplication:", product);
console.log("Multiplication:", multiplyNumbers(7, 6));
