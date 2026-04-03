interface Management {
  addStudent(): void;
  removeStudent(): void;
}
class Student implements Management {
  addStudent(): void {
    console.log("add the student");
  }
  removeStudent(): void {
    console.log("remove the student");
  }
}
const s = new Student();
console.log(s.addStudent());
console.log(s.removeStudent());
