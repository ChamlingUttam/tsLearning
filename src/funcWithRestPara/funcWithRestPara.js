function total() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    var sumOfAll = 0;
    for (var i = 0; i < nums.length; i++) {
        sumOfAll += nums[i];
    }
    return sumOfAll;
}
var sum = total(22, 12, 33, 3, +true);
console.log(sum);
