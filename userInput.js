// const readline = require("readline")

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// rl.question("Enter your name: ", (name) => {

//     rl.question("Enter your age: ", (age) => {
        
//         console.log(`The name is ${name}`)
//         console.log(`The age is ${age}`)

//         rl.close()
//     })

   
// })

// getting numerical values

{
    const readline = require("readline")

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    rl.question("Enter first number: ", (num1) => {
        rl.question("Enter second number: ", (num2) => {
            let sum = Number(num1) + Number(num2)
            console.log("Sum", sum)
            rl.close
        })
    })
}