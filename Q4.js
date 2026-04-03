class Student {
  name = "anjali";
  studentId = 12;
  grade = "A";

  displayStudentnfo() {
    console.log(this.name + " " + this.studentId + " " + this.grade);
  }
}
const stud = new Student();
console.log(stud.displayStudentnfo());
