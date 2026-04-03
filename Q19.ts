abstract class Institude {
  abstract getInstituationType(): void;
}
class Student extends Institude {
  getInstituationType(): void {
    console.log("type of institude");
  }
}
const s = new Student();
console.log(s.getInstituationType());
