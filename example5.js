let employees = [
  { name: "Tunde", role: "Manager", salary: 350000 },
  { name: "Sola", role: "Developer", salary: 280000 },
  { name: "Kemi", role: "Designer", salary: 220000 },
  { name: "Femi", role: "Manager", salary: 370000 },
  { name: "Lola", role: "Developer", salary: 260000 }
];

let totalSalary = 0;
let lowestPaid = employees[0];

for (let i = 0; i < employees.length; i++) {
  let emp = employees[i];

  if (emp.role === "Developer") {
    console.log("Developer:", emp.name);
  }

  totalSalary += emp.salary;

  if (emp.salary < lowestPaid.salary) {
    lowestPaid = emp;
  }
}

console.log("Total Salary Bill:", totalSalary);
console.log("Lowest Paid Employee:", lowestPaid.name, "-", lowestPaid.salary);