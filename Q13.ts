class Student{
    name:String;
    studentid:number;
    grade:string;
    address:string

    constructor(name:string,studentId:number,grade:string,address:string) {
        this.name=name;
        this.studentid=studentId;
        this.grade=grade;
        this.address=address;
    }
    displayInfo():void{
        console.log(this.name+" "+this.studentid+" "+this.grade+" "+this.address);
    }
}
const s=new Student("anjali",12,"A","mumbai");
console.log(s.displayInfo());
