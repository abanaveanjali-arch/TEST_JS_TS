function getStudentInfo<T>(info:T):T {
    return info;
}

console.log(getStudentInfo<string>("anjali"));
console.log(getStudentInfo<number>(12));
console.log(getStudentInfo<boolean>(true));


