// variable
const pi=3.14

// function
function add(a,b) {
    console.log(a+b);
}

// class
class Student{
    name="anjali";
    sid=12;

     display() {
        console.log(this.name+" "+this.sid);
    }
}
module.exports={pi,add,Student}