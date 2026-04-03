interface Attedance {
  markAttendance(): void;
}
class Student implements Attedance {
  markAttendance(): void {
    console.log("mark attendance");
  }
}
const s = new Student();
console.log(s.markAttendance());
