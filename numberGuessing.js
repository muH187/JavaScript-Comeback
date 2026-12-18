const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const computerGuess = Math.floor(Math.random() * 100) + 1
let attempts = 0
let limitedAttempts = 0

function guessNumber() {

    rl.question("Enter your guess: ", (userGuess) => {

        if(Number.isNaN(Number(userGuess)) || Number(userGuess) > 100 || Number(userGuess) <= 0 || userGuess === "") {
            console.log("Please Enter Valid Number...")
            guessNumber()
        }

        if(Number(userGuess) > computerGuess) {
            console.log("Too High, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                guessNumber()
            }
        } else if (Number(userGuess) < computerGuess) {
            console.log("Too Low, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                guessNumber()
            }
        } else {
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            console.log(`Your remaining attempts were ${12 - limitedAttempts}`)
            rl.close()
        }
    })

}

guessNumber()
