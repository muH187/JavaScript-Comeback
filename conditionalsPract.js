// check pass or fail

{
    let marks = 65;
    if(marks >= 50) {
        console.log("Congratulations! You passed.")
    } else {
        console.log("Sorry! You failed.")
    }
}

// even or odd

{
    let number = 17
    if(number % 2 === 0) {
        console.log("The number is even.")
    } else {
        console.log("The number is odd.")
    }
}

// positive, negative, or zero

{
    let number = 0;
    if(number > 0) {
        console.log("The number is positive.")
    } else if (number < 0) {
        console.log("The number is negative.")
    } else {
        console.log("The number is zero.")
    }
}

// grades based on marks

{
    let marks = 90;

    if(marks >= 90 && marks <= 100) {
        console.log("A+")
    } else if (marks >= 80 && marks <= 89) {
        console.log("A")
    } else if (marks >= 70 && marks <= 79) {
        console.log("B")
    } else if (marks >= 60 && marks <= 69) {
        console.log("C")
    } else if (marks >= 50 && marks <= 59) {
        console.log("D")
    } else if (marks < 50 && marks >= 0) {
        console.log("F")
    } else {
        console.log("Invalid Marks")
    }
}

// login authentication system

{
    let username = "admin";
    let password = "12345";

    if (username === "admin" && password === "12345") {
        console.log("Login Successful")
    } else if (username !== "admin" && password === "12345") {
        console.log("Invalid Username")
    } else if (password !== "12345" && username === "admin") {
        console.log("Invalid Password")
    } else {
        console.log("Both are incorrect")
    }
}

// electricity consumption based on units

{
    let units = 250;
    let bill = 0

    if(units < 0) {
        console.log("Invalid Units.")
    } else if (units <= 100) {
        bill = units * 10
    } else if (units <= 200) {
        bill = (100 * 10) + ((units - 100) * 15)
    } else if (units <= 300) {
        bill = (100 * 10) + (100 * 15) + ((units - 200) * 20) 
    } else {
        bill = (100 * 10) + (100 * 15) + (100 * 20) + ((units - 300) * 25)
    }
    if(units >= 0) {
        console.log(`Your monthly bill is Rs. ${bill}.`)
    }
}