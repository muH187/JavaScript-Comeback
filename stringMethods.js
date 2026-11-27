let userEmail = "    alipbfirst@gmail.com    "

console.log(userEmail)

console.log(userEmail.trim())
console.log(userEmail.trimStart())
console.log(userEmail.trimEnd())

let message = "I love Pakistan"

console.log(message.includes("love"))
console.log(message.includes("Hate"))

let programmingLanguage = "JavaScript"

console.log(programmingLanguage.indexOf("a"))
console.log(programmingLanguage.lastIndexOf("a"))
console.log(programmingLanguage.indexOf("z"))

let countryName = "Pakistan"

console.log(countryName.slice(0,3))
console.log(countryName.slice(5))
console.log(countryName.slice(-3))

let text = "I love JavaScript, Python, and C languages"

console.log(text.replace("JavaScript", "C++"))

let text2 = "apple apple apple"

console.log(text2.replace("apple", "mango"))
console.log(text2.replaceAll("apple", "banana"))

let fruits = "apple,mango,banana"

let result = fruits.split(",")
console.log(result)

let myName = "Muhammad Ali"
let result2 = myName.split(" ")
console.log(result2)

let firstName = "Muhammad"
let lastName = "Ali"

console.log(firstName.concat(" ", lastName))
console.log(`${firstName} ${lastName}`)

let website = "https://example.com"

console.log(website.startsWith("https"))
console.log(website.endsWith(".com"))

console.log(website.startsWith("example"))

let str = "JavaScript"

console.log(str.charAt(0))
console.log(str.charAt(4))
console.log(str.at(-2))

// padStart

const hour = "9";
console.log(hour.padStart(5, "0"))