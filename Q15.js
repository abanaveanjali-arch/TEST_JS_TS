"use strict";
class Course {
    coursename;
    courseCode;
    instructor;
    constructor(coursename, courseCode, instructor) {
        this.coursename = coursename;
        this.courseCode = courseCode;
        this.instructor = instructor;
    }
    displayCoruseInfo() {
        console.log(this.coursename + " " + this.courseCode + " " + this.instructor);
    }
}
const c = new Course("java", 123, "abc");
console.log(c.displayCoruseInfo());
