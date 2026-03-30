let students = [
  { name: "ifeanyi", math: 70, english: 75, science: 77 },
  { name: "emma", math: 85, english: 90, science: 88 },
  { name: "John", math: 60, english: 65, science: 70 },
  { name: "chiboy", math: 95, english: 92, science: 94 },
  { name: "chima", math: 78, english: 80, science: 82 },
  { name: "chidinma", math: 88, english: 84, science: 86 }
];

let highestAverage = 0;
let topStudent = "";

for (let i = 0; i < students.length; i++) {
  let student = students[i];

  let average = (student.math + student.english + student.science) / 3;

  console.log(student.name + "'s average is " + Math.round(average));

  if (average > highestAverage) {
    highestAverage = average;
    topStudent = student.name;
  }
}

console.log("Top student is " + topStudent + " with an average of " + Math.round(highestAverage));