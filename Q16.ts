abstract class Person {
  abstract getDetails(): string;
  abstract getRole(): string;
}
class Student extends Person {
  getDetails(): string {
    return "get student details";
  }
  getRole(): string {
    return "get student role";
  }
}
class Teacher extends Person {
  getDetails(): string {
    return "get teacher details";
  }
  getRole(): string {
    return "get teacher role";
  }
}
const s = new Student();
console.log(s.getDetails());
console.log(s.getRole());

const t = new Teacher();
console.log(t.getDetails());
console.log(t.getRole());
