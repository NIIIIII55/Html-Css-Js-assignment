// Q1. Create and display an object
{
  const student = { name: "Ram", age: 20, section: "A", course: "JavaScript" };
  console.log("Q1:");
  console.log("Name:", student.name);
  console.log("Age:", student.age);
  console.log("Section:", student.section);
  console.log("Course:", student.course);
}

// Q2. Access object properties
{
  const employee = { name: "John", age: 25, salary: 30000, department: "IT" };
  console.log("Q2: Name:", employee.name, "| Salary:", employee.salary);
}

// Q3. Add new properties
{
  const book = { title: "JavaScript Basics", author: "David", price: 500 };
  book.publisher = "ABC Publication";
  book.pages = 250;
  console.log("Q3:", book);
}

// Q4. Update properties
{
  const mobile = { brand: "Samsung", model: "Galaxy A15", price: 25000, color: "Black" };
  mobile.price = 30000;
  mobile.color = "Blue";
  console.log("Q4:", mobile);
}

// Q5. Delete a property
{
  const car = { brand: "Toyota", model: "Corolla", year: 2022, color: "White" };
  delete car.color;
  console.log("Q5:", car);
}

// Q6. Check whether a property exists
{
  const user = { username: "admin", email: "admin@gmail.com", password: "12345" };
  if ("email" in user) {
    console.log("Q6: Email property exists");
  } else {
    console.log("Q6: Email property does not exist");
  }
}

// Q7. Loop through an object
{
  const product = { name: "Laptop", brand: "Dell", price: 80000, quantity: 5 };
  console.log("Q7:");
  for (let key in product) {
    console.log(key + ": " + product[key]);
  }
}

// Q8. Total price of products
{
  let shoppingCart = { laptop: 80000, mouse: 1500, keyboard: 2500, headphones: 3000 };
  let total = 0;
  for (let item in shoppingCart) {
    total += shoppingCart[item];
  }
  console.log("Q8: Total Price:", total);
}

// Q9. Update object property using user input
{
  let student = { name: "Ram", age: 20, section: "A", address: "Kathmandu" };
  student.address = prompt("Q9: Enter a new address:");
  console.log("Q9:", student);
}

// Q10. Find a specific value in an object
{
  let student = { name: "Hari", age: 21, section: "B", marks: 85 };
  if (student.marks >= 40) {
    console.log("Q10: Student Passed");
  } else {
    console.log("Q10: Student Failed");
  }
}

// Q11 (Bonus). Student Management System Using Objects
{
  let student = {
    name: "Ram",
    rollNumber: 101,
    section: "A",
    age: 20,
    marks: 75,
    address: "Kathmandu"
  };

  // 1. Display all student details
  console.log("Q11 - 1. Student details:", student);

  // 2. Add phone number
  student.phone = prompt("Q11: Enter a phone number:");

  // 3. Update address
  student.address = prompt("Q11: Enter a new address:");

  // 4. Update marks
  student.marks = 82;

  // 5. Pass or fail (pass mark = 40)
  if (student.marks >= 40) {
    console.log("Q11 - 5. Result: Passed");
  } else {
    console.log("Q11 - 5. Result: Failed");
  }

  // 6. Add college
  student.college = "ABC College";

  // 7. Delete age
  delete student.age;

  // 8. Check rollNumber
  console.log("Q11 - 8. Has rollNumber?", "rollNumber" in student);

  // 9. Loop through all properties
  console.log("Q11 - 9. All properties:");
  for (let key in student) {
    console.log(key + ": " + student[key]);
  }

  // 10. Final object
  console.log("Q11 - 10. Final student object:", student);
}
