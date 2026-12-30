const students = [
  { name: "Ali", marks: 70 },
  { name: "Sara", marks: 85 },
  { name: "John", marks: 60 },
  { name: "Ayesha", marks: 90 },
];
//give 5 bonus marks to each student
const updatedStudents = students.map(student => {
  return {
    name: student.name,
    marks: student.marks + 5
  };
});
console.log(updatedStudents);
//select only students having marks greater than or equal to 75
const passedStudents = updatedStudents.filter(updatedstudent => updatedstudent.marks >= 75 );
console.log(passedStudents);
//add students marks
const totalMarks = passedStudents.reduce((total, student) => {
    total = total + student.marks;
    return total;
}, 0);

console.log(totalMarks);