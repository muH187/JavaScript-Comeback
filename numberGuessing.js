const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const computerGuess = Math.floor(Math.random() * 100) + 1
let attempts = 0
let limitedAttempts = 0

while(limitedAttempts === 12){


function guessNumber() {

    rl.question("Enter your guess: ", (userGuess) => {
        if(Number(userGuess) > computerGuess) {
            console.log("Too High, try again.")
            attempts++
            limitedAttempts++
            guessNumber()
        } else if (Number(userGuess) < computerGuess) {
            console.log("Too Low, try again.")
            attempts++
            limitedAttempts++
            guessNumber()
        } else {
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            rl.close()
        }
    })

}

guessNumber()
}
