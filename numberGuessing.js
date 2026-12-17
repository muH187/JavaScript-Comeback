const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const computerGuess = 60
let attempts = 0

function guessNumber() {

    rl.question("Enter your guess: ", (userGuess) => {
        if(Number(userGuess) > computerGuess) {
            console.log("Too High, try again.")
            attempts++
            guessNumber()
        } else if (Number(userGuess) < computerGuess) {
            console.log("Too Low, try again.")
            attempts++
            guessNumber()
        } else {
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            rl.close()
        }
    })

}

guessNumber()




