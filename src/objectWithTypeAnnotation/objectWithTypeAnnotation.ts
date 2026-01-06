let personObj : {
    name:string
    age:number
    jobTitle?:string //this ? represent optional so we can undefine it 
    address:{
        province:number
        city:string
    }

} = {
    name:"ram",
    age:33,
    jobTitle:"it", //we can igonre or undefine it since its optional no error will be there if i have undefine it 
    address:{
        province:2,
        city:"birat-2"
    }


}


// console.log(personObj.jobTitle) 
//  optional chaining, works even if undefined


console.log(personObj) 
