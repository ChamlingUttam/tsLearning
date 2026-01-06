function opt(name, age) {
    if (age !== undefined) {
        console.log("hello ".concat(name, "! you are ").concat(age, " years old"));
    }
    else {
        console.log("hello ".concat(name, "!"));
    }
}
opt('ram');
opt('ram', 34);
