interface Management {
  addstudent(): void;
  removeStudent(): void;
}
abstract class Institude {
  abstract getInstitude(): void;
}
class School extends Institude implements Management {
  getInstitude(): void {
    console.log("get institude");
  }
  addStudent(): void {
    console.log("add student");
  }
  removeStudent(): void {
    console.log("remove student");
  }
}
const s=new School();
console.log(s.addStudent());
console.log(s.removeStudent());
console.log(s.getInstitude());


