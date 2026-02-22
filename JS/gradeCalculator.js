let subject1 = parseFloat(prompt("Enter marks for Subject 1:"));
let subject2 = parseFloat(prompt("Enter marks for Subject 2:"));
let subject3 = parseFloat(prompt("Enter marks for Subject 3:"));
let subject4 = parseFloat(prompt("Enter marks for Subject 4:"));
let subject5 = parseFloat(prompt("Enter marks for Subject 5:"));

console.log(`subject1: ${subject1}, subject2: ${subject2}, subject3: ${subject3}, subject4: ${subject4}, subject5: ${subject5}`);
let totalMarks = subject1 + subject2 + subject3 + subject4 + subject5;

console.log("Total marks obtained is ", totalMarks);

let averageMarks = totalMarks / 5;

console.log("Your average is ", averageMarks);

let grade;

if (averageMarks >= 90) {
    grade = "A+";
} else if (averageMarks >= 80) {
    grade = "A";
} else if (averageMarks >= 70) {
    grade = "B";
} else if (averageMarks >= 60) {
    grade = "C";
} else if (averageMarks >= 50) {
    grade = "D";
} else {
    grade = "F";
}

alert("Your total marks are " + totalMarks + ", your average marks are " + averageMarks.toFixed(2) + ", and your grade is " + grade);