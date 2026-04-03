class validateAge extends Error{
    constructor(message) {
        super(message);
        this.name="validateAge"
    }
}
function isValid(age) {
    if (age<18) {
        try {
            throw new validateAge(age < 18);
        } catch (error) {
            console.log(error.name+" "+error.message);
        }
    } else {
        console.log("student age is valid");
    }
}
isValid(16)