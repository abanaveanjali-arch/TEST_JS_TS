"use strict";
class Student {
    name;
    studentid;
    grade;
    address;
    constructor(name, studentId, grade, address) {
        this.name = name;
        this.studentid = studentId;
        this.grade = grade;
        this.address = address;
    }
    displayInfo() {
        console.log(this.name + " " + this.studentid + " " + this.grade + " " + this.address);
    }
}
const s = new Student("anjali", 12, "A", "mumbai");
console.log(s.displayInfo());
