class Course {
  coursename: string;
  courseCode: number;
  instructor: string;
  constructor(coursename: string, courseCode: number, instructor: string) {
    this.coursename = coursename;
    this.courseCode = courseCode;
    this.instructor = instructor;
  }
  displayCoruseInfo(): void {
    console.log(
      this.coursename + " " + this.courseCode + " " + this.instructor,
    );
  }
}
const c = new Course("java", 123, "abc");
console.log(c.displayCoruseInfo());
