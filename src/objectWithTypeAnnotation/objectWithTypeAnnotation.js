var _a;
var personObj = {
    name: "ram",
    age: 33,
    jobTitle: "it", //we can igonre or undefine it since its optional no error will be there if i have undefine it 
    address: {
        province: 2,
        city: "birat-2"
    }
};
console.log((_a = personObj.jobTitle) === null || _a === void 0 ? void 0 : _a.toUpperCase());
//  optional chaining, works even if undefined
