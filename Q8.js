function student(age) {
    return new Promise((resolve) => {
        setTimeout(()=>{
            if (age>18) {
                resolve("student data is correct")
            } else {
                console.log("student data is incorrect");
                
            }
        },2000)
    });
}
async function isValid() {
    try {
        let data=await student(19);
        console.log(data);
    } catch (error) {
        console.log(error.name+" "+error.message);
    }
}
isValid()