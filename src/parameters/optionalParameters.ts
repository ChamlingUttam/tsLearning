function opt (name:string,age?:number){
    if(age !== undefined){
        console.log(`hello ${name}! you are ${age} years old`)
    }else{
        console.log(`hello ${name}`)
    }
}

opt('ram')
opt('ram',34)