function student(record) {
  return new Promise((resolve, reject) => {
    if (record) {
      resolve("student record is found");
    } else {
      reject("student record is not found");
    }
  });
}
student(false)
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });
