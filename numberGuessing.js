const { escape } = require("querystring")
const readline = require("readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const computerGuess = Math.floor(Math.random() * 100) + 1
const easyCompGuess = Math.floor(Math.random() * 50) + 1
const hardCompGuess = Math.floor(Math.random() * 500) + 1

let attempts = 0
let limitedAttempts = 0

function selectingMode() {
    rl.question("Choose Mode 1. Easy(1-50) 2. Medium(1-100) 3. Hard(1-500): ", (modeLevel) => {
        if(Number(modeLevel) === 1) {
            easyMode()
        } else if(Number(modeLevel) === 2) {
            guessNumber()
        } else if(Number(modeLevel) === 3) {
            hardMode()
        } else if(Number.isNaN(Number(modeLevel))) {
            console.log("Please enter valid number...")
            selectingMode()
        } else if (Number(modeLevel) < 1 || Number(modeLevel) > 3) {
            console.log("Please enter a number between 1 - 3")
            selectingMode()
        } else {
            console.log("Please select a valid mode.")
            selectingMode()
        }
    })
}

function invalidInputCheckMedium(userGuess) {
    if(Number.isNaN(Number(userGuess)) || Number(userGuess) > 100 || Number(userGuess) <= 0 || userGuess === "") {
            console.log("Please Enter Valid Number...")
            return false
    }
    return true
}

function invalidInputCheckEasy(userGuess) {
    if(Number.isNaN(Number(userGuess)) || Number(userGuess) > 50 || Number(userGuess) <= 0 || userGuess === "") {
            console.log("Please Enter Valid Number...")
            return false
    }
    return true
}

function invalidInputCheckHard(userGuess) {
    if(Number.isNaN(Number(userGuess)) || Number(userGuess) > 500 || Number(userGuess) <= 0 || userGuess === "") {
            console.log("Please Enter Valid Number...")
            return false
    }
    return true
}

function easyMode() {

    rl.question("Enter your guess: ", (userGuess) => {

        if(!invalidInputCheckEasy(userGuess)) {
            return false
            
        }        
              
        if(Number(userGuess) > easyCompGuess) {
            console.log("Too High, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                easyMode(userGuess)
            }
        } else if (Number(userGuess) < easyCompGuess) {
            console.log("Too Low, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                easyMode(userGuess)
            }
        } else if (Number(userGuess) === easyCompGuess) {
            attempts++
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            console.log(`Your remaining attempts were ${12 - attempts}`)
            rl.close()
        }
    })

}

function hardMode() {

    
    rl.question("Enter your guess: ", (userGuess) => {
        
        if(!invalidInputCheckHard(userGuess)) {
            return false
        }
        hardMode()

        if(Number(userGuess) > hardCompGuess) {
            console.log("Too High, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                hardMode()
            }
        } else if (Number(userGuess) < hardCompGuess) {
            console.log("Too Low, try again.")
            attempts++
            limitedAttempts++
            if(limitedAttempts === 12) {
                console.log("Sorry your attempts are exhausted")
                rl.close()
            } else {
                hardMode()
            }
        } else if (Number(userGuess) === hardCompGuess) {
            attempts++
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            console.log(`Your remaining attempts were ${12 - attempts}`)
            rl.close()
        }
    })
}

function guessNumber() {

    
    rl.question("Enter your guess: ", (userGuess) => {
        
        if(!invalidInputCheckMedium(userGuess)) {
            return false
        }
        guessNumber()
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
        } else if (Number(userGuess) === computerGuess) {
            attempts++
            console.log(`Congratulations you guessed right in ${attempts} attempt(s)`)
            console.log(`Your remaining attempts were ${12 - attempts}`)
            rl.close()
        }
    })

}

selectingMode()
