var Auth;
(function (Auth) {
    Auth[Auth["admin"] = 0] = "admin";
    Auth[Auth["users"] = 1] = "users";
})(Auth || (Auth = {}));
var state = Auth.admin;
console.log(state);
