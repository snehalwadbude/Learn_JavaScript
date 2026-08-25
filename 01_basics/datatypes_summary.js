// # primitive 7 

// 7 types : String , Number , Boolean , null , undefined , Symbol , BigInt

// JavaScript is a dynamically typed language.
// This means that you do not need to declare a variable's data type when you create it.

// # reference type (non primitive)
//arrays , Objects , Functions


const score =100
const scoreValue = 100.3 //number

const isLoggedIn = false
const outsidetemp = null
 let userEmail ; //boolean

 //symbol ====checks unique values
 const id = Symbol('123')
 const anotherId = Symbol('123') 

 //BigInt

 const bigNumber = 323743548320468023732048n   // lat me "n" shows bigint


 //referenced typed

//arrays
 const  heros = [ "shaktiman" , "nagraj", "doga"]

//object "in curly braces ==key value pair"

let myObj = {
    name : "snehal",
    age:22,
}

//function

// function(){}           //only function

// we can store a function in a variable
// let myfunction(){
//     console.log("hello world");
// }


// ++++++++++++++++++++ 

// stack (primitive ---copy is changes) , heap (non-primitive)

let myYoutubeName = "spw"
let anotherName =myYoutubeName 
anotherName = "chaiaurcode"

console.log(anotherName)
console.log(myYoutubeName)

// ye below object is non primitive so this will go in heap and original object will change
let user ={
    email : "user@gmail.com",
    upi :"userybl"
}
let user2 = user

user2.email="snehal.ybl"  // we can access by using dot (.) in the objects
console.log(user.email)
console.log(user2.email)




