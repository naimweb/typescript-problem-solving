// problem 1 : 

// function man(name:string , year:number):string {
//      return `${name} is ${year} years old`
// }

// console.log(man("amina", 2));

// problem 2

// const productCard:{name:string; price:number; isAvailble:boolean} = {
//     name:"laptop",
//     price:45000,
//     isAvailble: true
// }

// const fullProductName:string = productCard.name + " " +  "cost " + productCard.price + " "+ "and is abilable: " + productCard.isAvailble;
// console.log(fullProductName)

// problem 3


// const stdunet:string[] =["Amina", "Rahim","Karim", "Salma", "Rafi"];
// console.log(stdunet.length)    //ans 5

//problem 4: tuple declear

// const tuplename:[string,number] = ["Amina", 22]
// console.log(tuplename);


// problem 5

const user:{name:string, email?:string} = {
    name:"Amina",
    // email:"naim@gmail.com"  email for optional 
    
}
if(user.email) {
    console.log(`${user.name} is provided`)
} else {
    console.log(`${user.name} is not provided`)
}

