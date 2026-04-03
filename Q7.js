const stutDetails=[
    {name:"anjali",age:20,grade:"A"},
    {name:"disha",age:18,grade:"A+"},
    {name:"pranali",age:19,grade:"B"}
]

function student(stutDetails) {
    return new Promise((resolve, reject) => {
        if (stutDetails) {
            resolve("student details fetched")
        } else {
            reject("error occurred")
        }
    });
}
student(true).then((result) => {
    console.log(result);
}).catch((err) => {
    console.log(err);

});