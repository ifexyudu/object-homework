let students = [
  { name: "Chioma", scores: [65, 70, 60, 75, 68] },
  { name: "Tunde", scores: [80, 85, 78, 90, 88] },
  { name: "Aisha", scores: [55, 58, 52, 50, 57] },
  { name: "Emeka", scores: [40, 42, 38, 45, 41] },
  { name: "Blessing", scores: [30, 35, 28, 32, 31] },
  { name: "David", scores: [72, 74, 70, 68, 71] }
];

let countA = 0;
let countF = 0;

for (let i = 0; i < students.length; i++) {
  let student = students[i];

  let total = 0;

  for (let j = 0; j < student.scores.length; j++) {
    total += student.scores[j];
  }

  let average = total / student.scores.length;
  let grade = "";

  if (average >= 70) {
    grade = "A";
    countA++;
  } else if (average >= 60) {
    grade = "B";
  } else if (average >= 50) {
    grade = "C";
  } else if (average >= 40) {
    grade = "D";
  } else {
    grade = "F";
    countF++;
  }

  console.log(student.name + " | Avg: " + average.toFixed(0) + " | Grade: " + grade);
}

console.log("Number of A students:", countA);
console.log("Number of F students:", countF);