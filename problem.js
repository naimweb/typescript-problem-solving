"use strict";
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
// const user:{name:string, email?:string} = {
//     name:"Amina",
//     // email:"naim@gmail.com"  email for optional 
// }
// if(user.email) {
//     console.log(`${user.name} is provided`)
// } else {
//     console.log(`${user.name} is not provided`)
// }
// problem 6
// function evenNumber(num:number):string {
//      if(num % 2 == 0) {
//        return (`${num} is even`)
//      } 
//      else{
//           return(`${num} id odd`);
//     }
// } 
// console.log(evenNumber(4));
// problem 7
// function allSum(...allNum:number[]):number {
//     let total:number = 0;
//     for(let num of allNum) {
//         total += num
//     }
//     return total
// }
// console.log(allSum(1,2,3,4));
// problem 8 
// const arr1: number[] = [10, 20, 30];
// const arr2: number[] = [40, 50, 60];
// const mergeArray: number[] = [...arr1, ...arr2];
// console.log(mergeArray);
// problem 9    
// function checkNumber(num: number): string {
//     if (num > 5) {
//         return `${num} is Positive`;
//     } else if (num < 5) {
//         return `${num} is Negative`;
//     } else {
//         return `${num} is Equal to 5`;
//     }
// }
// console.log(checkNumber(10));
// console.log(checkNumber(3));
// console.log(checkNumber(5));
// problem 10
// let userName: string | undefined;
// console.log(userName || "Guest");
// problem 11
const allinfo = {
    name: "naim",
    email: "naim@gmail.com",
    skills: ["html,css,typescript"],
    active: true
};
console.log((allinfo.name));
console.log((allinfo.email));
console.log((allinfo.skills));
console.log((allinfo.active));
