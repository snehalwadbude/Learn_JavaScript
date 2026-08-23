console.log("snehal")

const accountId = 1
var accountEmail = "abc@google.com"
let accountPassword = "123456"
accountCity = "jaipur" //output will be undefined
let accountState;

console.log(accountId)
console.log(accountEmail)
console.log(accountPassword)
console.log(accountCity)
console.log(accountState)  //here we get seperate output

//to run everything in one go we run in we use console.table

console.table([accountId ,accountEmail,accountPassword, accountCity,accountState])

