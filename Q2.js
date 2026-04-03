function student(age) {
    if (age<=5) {
        try {
            throw new Error
        } catch (error) {
            console.log(error.name+" "+error.message);
        }
    } else {
        console.log("age is valid");
    }
}
student(9)