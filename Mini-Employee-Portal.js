// CURD using "push()" and "splice()"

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
    name: "Rahul",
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
  employees.push({
    id: id,
    name: name,
    salary: salary,
  });

  console.log("Employee Added Successfully");
  console.log("");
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
  console.log("Employee Bonus Details :");

  for (let emp of employees) {
    console.log("Name : " + emp.name);
    console.log("Salary : " + emp.salary);

    if (emp.salary >= 50000) {
      let bonus = (emp.salary * 10) / 100;
      console.log("Bonus : " + bonus);
    } else {
      console.log("Bonus : Not Eligible");
    }

    console.log("----------------------");
  }
}

calculateBonus();

// Search Employee
let id = prompt("Search Employee by ID");
function searchEmployee(id) {
  let found = false;

  for (let emp of employees) {
    if (emp.id == id) {
      console.log("Employee Found :");
      console.log("");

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

searchEmployee(id);

console.log("----------------------");

// Delete Employee
function deleteEmployee(id) {
  for (let i = 0; i < employees.length; i++) {
    if (employees[i].id == id) {
      employees.splice(i, 1);
      console.log("Employee Deleted Successfully");
      return;
    }
  }

  console.log("Employee Not Found");
}

deleteEmployee(103);

console.log("----------------------");

// Total Employee Count
function totalEmployees() {
  console.log("Total Employees : " + employees.length);
}

totalEmployees();

console.log("----------------------");

// View Employees After Delete
viewEmployees();
