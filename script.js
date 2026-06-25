console.log("===========================================");
console.log(" TASK 1 - Employee Management System ");
console.log("-------------------------------------------");

let employees1 = [
  {
    name: "Vipul",
    id: 101,
    salary: 30000,
  },
  {
    name: "Abhi",
    id: 102,
    salary: 60000,
  },
];

console.log("Employee Details");
console.log("");

for (let emp of employees1) {
  console.log("Name : " + emp.name);
  console.log("Id : " + emp.id);
  console.log("Salary : " + emp.salary);

  if (emp.salary >= 50000) {
    console.log("Employee Eligible for Bonus");
  } else {
    console.log("Employee Not Eligible for Bonus");
  }
  console.log("");
}

console.log("");
console.log("===========================================");
console.log(" TASK 2 - Student Result Portal ");
console.log("-------------------------------------------");

alert("Welcome");

let cs = Number(prompt("Enter Marks of CS"));
let physics = Number(prompt("Enter Marks of Physics"));
let maths = Number(prompt("Enter Marks of Maths"));
let science = Number(prompt("Enter Marks of Science"));
let js = Number(prompt("Enter Marks of JS"));

if (
  cs > 100 ||
  cs < 0 ||
  physics > 100 ||
  physics < 0 ||
  maths > 100 ||
  maths < 0 ||
  science > 100 ||
  science < 0 ||
  js > 100 ||
  js < 0
) {
  console.log("Invalid Marks");
} else {
  let total = cs + physics + maths + science + js;
  let percent = total / 5;

  console.log("Marks in CS      : " + cs);
  console.log("Marks in Physics : " + physics);
  console.log("Marks in Maths   : " + maths);
  console.log("Marks in Science : " + science);
  console.log("Marks in JS      : " + js);
  console.log("");

  console.log("Total Marks : " + total);
  console.log("Percentage  : " + percent);

  if (percent >= 90) {
    console.log("Grade : A+");
  } else if (percent >= 80) {
    console.log("Grade : A");
  } else if (percent >= 70) {
    console.log("Grade : B");
  } else if (percent >= 60) {
    console.log("Grade : C");
  } else {
    console.log("Fail");
  }
}

console.log("");
console.log("===========================================");
console.log(" TASK 3 - E-Commerce Cart ");
console.log("-------------------------------------------");

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 1000 },
  { name: "Keyboard", price: 2000 },
];

console.log("Products :");

for (let product of products) {
  console.log(product.name + " : " + product.price);
}
console.log("");

function totalBill() {
  let total = 0;

  for (let product of products) {
    total = total + product.price;
  }
  console.log("Total Bill : " + total);

  if (total > 5000) {
    let discount = (total * 10) / 100;
    console.log("Discount : " + discount);
    console.log("Final Bill : " + (total - discount));
  } else {
    console.log("No Discount");
    console.log("Final Bill : " + total);
  }
}

totalBill();

console.log("");
console.log("===========================================");
console.log(" TASK 4 - Login Authentication ");
console.log("-------------------------------------------");

let username = "admin";
let password = "12345";

let enterUsername = prompt("Enter Username");
let enterPassword = prompt("Enter Password");

enterUsername == username && enterPassword == password
  ? console.log("Login Successful")
  : console.log("Invalid Credentials");

console.log("");
console.log("===========================================");
console.log(" TASK 5 - Traffic Signal System ");
console.log("-------------------------------------------");

let signal = prompt("Enter Signal (Red/Yellow/Green)").toLowerCase();
switch (signal) {
  case "red":
    console.log("Stop");
    break;
  case "yellow":
    console.log("Ready");
    break;
  case "green":
    console.log("Go");
    break;

  default:
    console.log("Invalid Signal");
    break;
}

console.log("");
console.log("===========================================");
console.log(" TASK 6 - ATM Withdrawal System ");
console.log("-------------------------------------------");

let balance = Number(prompt("Enter Balance"));
let withdrawal = Number(prompt("Enter Withdrawal Amount"));

console.log("Balance           : " + balance);
console.log("Withdrawal Amount : " + withdrawal);
let availableBalance = balance - withdrawal;

if (withdrawal <= 0) {
  console.log("Invalid Withdrawal Amount");
} else if (balance >= withdrawal) {
  console.log("Withdrawal Success");
  console.log("Your Available Balance is: " + availableBalance);
} else {
  console.log("Insufficient Balance");
}

console.log("");
console.log("===========================================");
console.log(" TASK 7 - Online Food Order ");
console.log("-------------------------------------------");

function orderPlaces(callback) {
  console.log("Order Received");
  callback();
}

function foodPrepared() {
  console.log("Food Preparing");
  foodDelivered();
}
function foodDelivered() {
  console.log("Food Delivered");
}

orderPlaces(foodPrepared);

console.log("");
console.log("===========================================");
console.log(" TASK 8 - Cashback Generator ");
console.log("-------------------------------------------");

function* cashback() {
  yield "10% Cashback";
  yield "20% Cashback";
  yield "50% Cashback";
  yield "Better Luck Next Time";
}

let offer = cashback();

for (let value of offer) {
  console.log(value);
}

console.log("");
console.log("===========================================");
console.log(" TASK 9 - Hospital Patient Check ");
console.log("-------------------------------------------");

let age = Number(prompt("Enter your Age"));
let weight = Number(prompt("Enter your Weight"));

if (age > 18) {
  if (weight > 50) {
    console.log("Eligible for Treatment");
  } else {
    console.log("Your weight is Not Eligible for Treatment");
  }
} else {
  console.log("Your Age is Not Eligible for Treatment");
}

console.log("");
console.log("===========================================");
console.log(" TASK 10 - Mini Employee Portal ");
console.log("-------------------------------------------");

let employees = [
  {
    id: 101,
    name: "Vipul",
    salary: 30000,
  },
  {
    id: 102,
    name: "Rohan",
    salary: 50000,
  },
  {
    id: 103,
    name: "Abhi",
    salary: 70000,
  },
];

// Add Employee

function addEmployee(id, name, salary) {
  console.log("Employee Added Successfully");
  console.log("ID : " + id);
  console.log("Name : " + name);
  console.log("Salary : " + salary);
  console.log("----------------------");
}

addEmployee(104, "Rohit", 45000);

// View Employees

function viewEmployees() {
  console.log("Employee Details :");

  for (let emp of employees) {
    console.log("ID : " + emp.id);
    console.log("Name : " + emp.name);
    console.log("Salary : " + emp.salary);
    console.log("----------------------");
  }
}

viewEmployees();

// Calculate Bonus

function calculateBonus() {
  console.log("Employee Bonus :");

  for (let emp of employees) {
    console.log("Name : " + emp.name);
    console.log("Salary : " + emp.salary);

    if (emp.salary >= 50000) {
      console.log("Bonus : " + (emp.salary * 10) / 100);
    } else {
      console.log("Bonus : Not Eligible");
    }

    console.log("----------------------");
  }
}

calculateBonus();

// Search Employee

function searchEmployee(id) {
  let found = false;

  for (let emp of employees) {
    if (emp.id == id) {
      console.log("Employee Found :");
      console.log("ID : " + emp.id);
      console.log("Name : " + emp.name);
      console.log("Salary : " + emp.salary);

      found = true;
    }
  }

  if (found == false) {
    console.log("Employee Not Found");
  }
}

searchEmployee(102);
console.log("----------------------");

// Delete Employee

function deleteEmployee(id) {
  let found = false;

  for (let emp of employees) {
    if (emp.id == id) {
      console.log("Employee Deleted Successfully");
      found = true;
    }
  }

  if (found == false) {
    console.log("Employee Not Found");
  }
}

deleteEmployee(103);

// Total Employees

function totalEmployees() {
  console.log("Total Employees : " + employees.length);
}

console.log("----------------------");
totalEmployees();
