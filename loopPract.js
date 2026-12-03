// print 1 to 10.

{
    for (let i = 1; i <= 10; i++) {
        console.log(i)
    }
}

// calculate sum from 1 to 100

{
    let sum = 0;

    for (let i = 1; i <= 100; i++) {
        sum = sum + i
    }
    console.log(sum)
}

// display only even numbers from 1 to 50

// {
//     for (let i = 1; i <= 50; i++) {
//         if(i % 2 === 0) {
//             console.log(i)
//         }
//     }
// }

// 7 table generator

{
    let number = 7

    for (let i = 1; i <= 10; i++) {
        console.log(`7 x ${i} = ${number*i}`)
    }
}

// count zero, positive, and negative numbers

{
    let numbers = [10, -5, 0, 25, -12, 0, 8, -3, 15];

    let countZero = 0
    let countPositive = 0
    let countNegative = 0

    for (let i = 0; i < numbers.length; i++) {
        if(numbers[i] > 0) {
            countPositive++
        } else if(numbers[i] < 0) {
            countNegative++
        } else if(numbers[i] === 0) {
            countZero++
        }
    }

    console.log(`Positive: ${countPositive}, Negative: ${countNegative}, Zero: ${countZero}`)
}

// find largest number

{
    let numbers = [45, 12, 89, 34, 67, 23, 95, 10, 101];
    let largestNum = numbers[0]

    for (let i = 1; i < numbers.length; i++) {
        if(numbers[i] > largestNum) {
            largestNum = numbers[i]
        }
    }

    console.log(largestNum)
}

// find smallest number

{
    let numbers = [45, 12, 89, 34, 67, 23, 95, 10, 5, 72];
    let smallestNum = numbers[0]

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < smallestNum) {
            smallestNum = numbers[i]
        }
    }

    console.log(smallestNum)
}

// reverse an array

{
    let numbers = [10, 20, 30, 40, 50];

    for(let i = numbers.length - 1; i >= 0; i--) {
        console.log(numbers[i])
    }
}

// count occurrences 

{
    let numbers = [5, 10, 5, 20, 5, 30, 10, 5, 40];
    let target = 5
    let count = 0

    for (let i = 0; i < numbers.length; i++) {
        if(target === numbers[i]) {
            count++
        }
    }
    console.log(`The occurrences of 5 is: ${count}`)
}

// find second largest number

{
    let numbers = [45, 12, 89, 34, 67, 23, 95, 10, 72];
    let largest = numbers[0]
    let secondLargest = -Infinity

    for (let i = 1; i < numbers.length; i++) {
        if(numbers[i] > largest) {
            secondLargest = largest
            largest = numbers[i]
        }
    }

    console.log("Largest: ", largest)
    console.log("Second Largest: ", secondLargest)
}

// for of loop: find total

{
    let prices = [1500, 2500, 1000, 3500, 2000];
    let totalPrice = 0

    for (let price of prices) {
        totalPrice = totalPrice + price
    }

    console.log("Total Price is: ", totalPrice)
}

// count vowels

{
    let text = "JavaScript is an amazing programming language";
    const vowels = "aeiou"
    let count = 0

    for (let character of text) {
        if(vowels.includes(character)) {
            count++
        }
    }

    console.log("Total Vowels in the sentence are: ", count)
}

// count uppercase & lowercase

{
    let text = "JavaScript Is VERY Interesting";
    let upperCase = 0;
    let lowerCase = 0;

    for(let character of text) {
        if(character >= "A" && character <= "Z") {
            upperCase++
        } else if (character >= "a" && character <= "z") {
            lowerCase++
        }
    }

    console.log("Uppercase: ", upperCase)
    console.log("LowerCase: ", lowerCase)
}

// While loop - print 1 to 10

{
    let i = 1
    while(i <= 10) {
        console.log(i)
        i++
    }
}

// sum of 100

{
    let sum = 0
    let counting = 1
    while (counting <= 100) {
        sum = sum + counting
        counting++
    }
    console.log(sum)
}

// print even number

{
    let i = 1
    while(i <= 50) {
        if(i % 2 === 0) {
            console.log(i)
        }
        i++
    }
}

// simple guessing game

// {
//     let secretNumber = 7;
//     let guess = 0;

//     while (guess !== secretNumber) {
//         guess = Number(prompt("Guess the secret number:"));

//         if (guess !== secretNumber) {
//             console.log("Wrong guess! Try again.");
//         } else {
//             console.log("Congratulations! You guessed it.");
//         }
//     }
// }

// reverse with while loop

// {
//     let number = 12345;
//     let i = number.length
//     while(i === 0) {
//         console.log(number[i])
//         i--
//     }
// }