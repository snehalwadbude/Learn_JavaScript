// strings can be given in single or double course
// we store that strings in variables 

//concatination
const name ="snehal" //declaring string
const repoCount = 50
console.log(name+repoCount)

//instead of writing like this above we use backtics( ` ` ) , it causes string interpollation
// we can directly write variables there 

console.log(`hello my name is ${`name`} and my repocount is ${repoCount}`)

const gamename = new String('snehal') //one more way to declare string

// if you write this gamename in console it will show every letter of snehal along with its keys like indexing

console.log(gamename[0])
console.log(gamename[1])
console.log(gamename[2])
console.log(gamename[3])
console.log(gamename[4])
console.log(gamename[5])
console.log(gamename.__proto__) //we get object  like  0:"s" , 1:"n" , 2:"e"

console.log(gamename.length) // length method
console.log(gamename.toUpperCase()) // original value change nhi hui hai
console.log(gamename.charAt(2)); //To checking position of particular character , we passes numbers
console.log(gamename.indexOf('t'))//it will provide index no.

const newString = gamename.substring(0,3) // 0 is starting index and 3rd index incluse nhi hoga in substring
console.log(newString)

const anotherString = gamename.slice(-8 , 2) // we can give negative elements in it , negative shows ki wo picche se shuru hoga
console.log(anotherString)

const newstr1 = "    snehal    "
console.log(newstr1);
console.log(newstr1.trim()); // start and end space ko remove krega

const url = "htttps;//abc.com/snehal%15me" ;

console.log(url.replace( '%15', '100')) // find %15 and replace it by 100

console.log(url.includes('snehal'))  // do our string have this 
console.log(url.includes('sundar'))

// we can also convert a string into array , here ex, on the basis of "-" we are spliting


const yess = "snehal-is-very-good"

console.log(yess.split('-')) // '-' acts as a 'seperator' here