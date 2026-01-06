function total (...nums:number[]):number{
    let sumOfAll = 0
    for(let i=0;i<nums.length;i++)
    {
        sumOfAll += nums[i]!
    }

    return sumOfAll
}
//+true means 1 so its optional only
// let sum = total(22,12,33,3, +true) 
let sum = total(22,12,33,3) //+true means 1 so its optional only


console.log(`the total is ${sum}`)