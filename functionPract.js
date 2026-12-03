// calculate the sum of the two numbers

{
    function sum(numberA, numberB) {
        console.log(numberA + numberB)
    }
    
    sum(10, 50)
}

// check whether even or odd

{
    function checkEvenOdd (number) {
        if(number % 2 === 0) {
            return "the number is even"
        } else if(number % 2 !== 0) {
            return "the number is odd"
        }
    }

    console.log(checkEvenOdd(7))
}