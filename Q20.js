"use strict";
class Student {
    addStudent() {
        console.log("add the student");
    }
    removeStudent() {
        console.log("remove the student");
    }
}
const s = new Student();
console.log(s.addStudent());
console.log(s.removeStudent());
