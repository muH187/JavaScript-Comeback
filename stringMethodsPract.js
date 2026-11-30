let fullName = "Muhammad Ali"

let result = fullName.slice(0, 8)
console.log(result)

let email = "ali.developer@gmail.com";

let result2 = email.slice(-9)
console.log(result2)

let email2 = "ahmed.developer@gmail.com";

let indexAt = email2.indexOf("@")
let result3 = email2.slice(0, indexAt)
console.log(result3)

// remove extra spaces

let message = "   JavaScript is an amazing language   ";

console.log(message.trim())

// count words

let sentence = "JavaScript is very powerful and interesting";

let result4 = sentence.split(" ")
console.log(result4.length)

// replace words

let sentence2 = "I love Python because Python is easy";

console.log(sentence2.replaceAll("Python", "JavaScript"))

// includes

let message2 = "I am learning JavaScript string methods";

if(message2.includes("JavaScript")) {
    console.log("Word Found")
} else {
    console.log("Word not Found")
}

// extract .pdf

let fileName = "project_report.pdf";

let atIndex = fileName.indexOf(".")

console.log(fileName.slice(atIndex, fileName.length))

// last occurence of dot

let website2 = "www.example.com";

console.log(website2.lastIndexOf("."))

let atIndex2 = website2.lastIndexOf(".")
console.log(website2.slice(atIndex2 + 1, website2.length))

// check whether strings are case sensitive

let userInput = "JavaScript";
let correctWord = "javascript";

if (userInput.toLowerCase() === correctWord.toLowerCase()) {
    console.log("Both strings are equal")
} else {
    console.log("Strings are not equal")
}

// whether the website starts with "https://" and ends with ".com"

let website3 = "https://www.google.com";

if(website3.startsWith("https://") && website3.endsWith(".com")) {
    console.log("True")
} else {
    console.log("False")
}

// mask the number

let phoneNumber = "03001234567";

console.log(phoneNumber.slice(-4).padStart(phoneNumber.length, "*"))

// mask the account number

const accountNumber = "2502730625210"

console.log(accountNumber.slice(-4).padStart(accountNumber.length, "*"))

// mask the email

let email3 = "muhammadali@gmail.com";

let indexAt2 = email3.indexOf("@")

let username = email3.slice(0, indexAt2)

let maskedUsername = username.slice(0, 2).padEnd(username.length, "*")

let domain = email3.slice(indexAt2)

let result5 = maskedUsername + domain

console.log(result5)

// mask the another email

const myEmail = "ali.corp.pk@gmail.com"

let indexOfAt = myEmail.indexOf("@")
let myUsername = myEmail.slice(0, indexOfAt)
let maskedEmail = myUsername.slice(0, 2).padEnd(myUsername.length, "*")
let domainOfEmail = myEmail.slice(indexOfAt)
let finalEmail = maskedEmail + domainOfEmail
console.log(finalEmail)

// extract the year

let productCode = "PROD-2026-XYZ";

let productCodeArray = productCode.split("-")
let theYear = productCodeArray.slice(1, 2)

console.log(theYear)

// extract the year in string

let productCode2 = "PROD-2026-XYZ";

let firstHyphen = productCode2.indexOf("-")
let lastHyphen = productCode2.lastIndexOf("-")

console.log(productCode2.slice(firstHyphen + 1, lastHyphen))