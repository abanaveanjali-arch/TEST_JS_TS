function student() {
  console.log(age);
}
function studentAge() {
  student();
}
function validAge() {
  try {
    studentAge();
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
validAge();
