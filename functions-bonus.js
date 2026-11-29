function getStudentName() {
  return prompt("Enter student name:");
}

function getMarks() {
  const m1 = Number(prompt("Enter marks for Subject 1:"));
  const m2 = Number(prompt("Enter marks for Subject 2:"));
  const m3 = Number(prompt("Enter marks for Subject 3:"));
  return [m1, m2, m3];
}

function calculateTotal(m1, m2, m3) {
  return m1 + m2 + m3;
}

function calculatePercentage(total) {
  return (total / 300) * 100;
}

function calculateGrade(percentage) {
  if (percentage >= 90) return "A+";
  else if (percentage >= 80) return "A";
  else if (percentage >= 70) return "B";
  else if (percentage >= 60) return "C";
  else if (percentage >= 50) return "D";
  else return "F";
}

function checkResult(m1, m2, m3) {
  // Must score at least 40 in every subject
  if (m1 >= 40 && m2 >= 40 && m3 >= 40) {
    return "PASS";
  }
  return "FAIL";
}

function displayResult(name, marks, total, percentage, grade, result) {
  console.log("Student Name: " + name);
  console.log("Subject 1: " + marks[0]);
  console.log("Subject 2: " + marks[1]);
  console.log("Subject 3: " + marks[2]);
  console.log("Total Marks: " + total);
  console.log("Percentage: " + percentage.toFixed(2) + "%");
  console.log("Grade: " + grade);
  console.log("Result: " + result);
}

function main() {
  const name = getStudentName();
  const marks = getMarks();
  const total = calculateTotal(marks[0], marks[1], marks[2]);
  const percentage = calculatePercentage(total);
  const grade = calculateGrade(percentage);
  const result = checkResult(marks[0], marks[1], marks[2]);
  displayResult(name, marks, total, percentage, grade, result);
}

main();
