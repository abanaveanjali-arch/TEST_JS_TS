"use strict";
class Institude {
}
class Student extends Institude {
    getInstituationType() {
        console.log("type of institude");
    }
}
const s = new Student();
console.log(s.getInstituationType());
