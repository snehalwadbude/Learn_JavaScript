let score = "33" 

console.log(typeof score)
console.log(typeof (score))

let valueInNumber= Number(score)
console.log(typeof valueInNumber)

//converting into number
//"33" =33
//"33abc"=NaN
// true =1, false=0


let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

/*
converting into boolean
1= true
0= false
"" (empty string) = true
"snehal "= true
*/

let somenumber = 33
let stringNumber = String(somenumber)
console.log( stringNumber) //output is 33
console.log(typeof stringNumber)  //really they are converting into string



//OPERATIONS*********************************


let value=3
let negValue= -value
// console.log(negValue)

// console.log(2+2)
// console.log(2-2)
// console.log(2*2)
// console.log(2/2)
// console.log(2%3)


let str1 = "snehal"
let str2 = " snehal"

let str3 = str1 + str2

console.log(str3)

console.log( 1 + "2")  // problematic situations are here
console.log("1" + 2)
console.log("1" + "2")
console.log("1" + 2 +2)
console.log(1 + 2 +"2")

console.log(true);
console.log(+true);
console.log(+"");

let num1,num2,num3

num1 = num2 =num3=2+2 // foccus on readability 

// +++++++++++++++++++++++++++++++++++++

let gamecounter =100
gamecounter++;
console.log(gamecounter); //prrefix and postfix operations ,,,,,,,,,,,,go on MDN 







