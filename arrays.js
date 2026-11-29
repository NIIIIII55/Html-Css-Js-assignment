// Q1. Create and display an array
{
  const students = ["Asha", "Bikash", "Chandra", "Dipesh", "Elina"];
  console.log("Q1:");
  for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
  }
}

// Q2. Add elements to an array
{
  const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
  const newFruit = prompt("Q2: Enter a new fruit name:");
  fruits.push(newFruit);
  console.log("Q2:", fruits);
}

// Q3. Remove the last element
{
  const numbers = [10, 20, 30, 40, 50, 60];
  numbers.pop();
  console.log("Q3:", numbers);
}

// Q4. Remove the first element
{
  const cities = ["Kathmandu", "Pokhara", "Lalitpur", "Biratnagar", "Butwal"];
  cities.shift();
  console.log("Q4:", cities);
}

// Q5. Add an element at the beginning
{
  const languages = ["JavaScript", "Python", "Java", "C++"];
  languages.unshift("Go");
  console.log("Q5:", languages);
}

// Q6. Search for an element
{
  const names = ["Ram", "Hari", "Sita", "Gita", "Shyam", "Rita", "Mina", "Bikram"];
  const searchName = prompt("Q6: Enter a student name:");
  if (names.includes(searchName)) {
    console.log("Q6: Student Found");
  } else {
    console.log("Q6: Student Not Found");
  }
}

// Q7. Sum of array elements
{
  const numbers = [10, 20, 30, 40, 50];
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log("Q7: Total Sum:", sum);
}

// Q8. Largest number
{
  const numbers = [12, 45, 7, 89, 23, 56, 10];
  let largest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
      largest = numbers[i];
    }
  }
  console.log("Q8: Largest Number:", largest);
}

// Q9. Update an array element
{
  const subjects = ["Math", "Science", "English", "Nepali", "Social"];
  subjects[2] = "JavaScript";
  console.log("Q9:", subjects);
}

// Q10. Reverse an array
{
  const numbers = [10, 20, 30, 40, 50];

  // Method 1: built-in reverse() (on a copy so the original is kept)
  console.log("Q10 (reverse()):", [...numbers].reverse());

  // Method 2: using a loop
  const reversed = [];
  for (let i = numbers.length - 1; i >= 0; i--) {
    reversed.push(numbers[i]);
  }
  console.log("Q10 (loop):", reversed);
}

// Q11 (Bonus). Student Marks Management System
{
  let marks = [75, 45, 90, 32, 60];

  // 1. Display all marks
  console.log("Q11 - 1. All marks:");
  for (let i = 0; i < marks.length; i++) {
    console.log("Student " + (i + 1) + ": " + marks[i]);
  }

  // 2. Add a new mark
  marks.push(55);

  // 3. Remove the last mark
  marks.pop();

  // 4. Total
  let total = 0;
  for (let i = 0; i < marks.length; i++) total += marks[i];
  console.log("Q11 - 4. Total marks:", total);

  // 5. Average
  console.log("Q11 - 5. Average marks:", total / marks.length);

  // 6 & 7. Highest and lowest
  let highest = marks[0];
  let lowest = marks[0];
  for (let i = 1; i < marks.length; i++) {
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
  }
  console.log("Q11 - 6. Highest mark:", highest);
  console.log("Q11 - 7. Lowest mark:", lowest);

  // 8 & 9. Passed students (>= 40)
  let passedCount = 0;
  console.log("Q11 - 9. Students who passed:");
  for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
      passedCount++;
      console.log("Student " + (i + 1) + ": " + marks[i]);
    }
  }
  console.log("Q11 - 8. Number passed:", passedCount);

  // 10. Updated array
  console.log("Q11 - 10. Updated array:", marks);
}
