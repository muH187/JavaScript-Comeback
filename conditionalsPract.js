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

// calculate bonus according to experience and rating

{
    let experience = 4;
    let rating = 4;
    let salary = 50000;
    let bonus = 0;

    if (experience < 0 || rating < 1 || rating > 5) {
        console.log("Invalid Employee Information.")
    } else if (experience >= 5 && rating === 5) {
        bonus = salary * 20/100
    } else if (experience >= 5 && rating === 4) {
        bonus = salary * 15/100
    } else if (experience >= 3 && rating === 5) {
        bonus = salary * 10/100
    } else if (experience >= 3 && rating === 4) {
        bonus = salary * 8/100
    } else {
        bonus = 0
    }

    if (experience >= 0 && rating >= 1 && rating <= 5) {
        console.log(`Your bonus is Rs. ${bonus}.`)  
    }
    
}

// discount calculation

{
    let purchaseAmount = 12000;
    let membership = "gold";
    let discount = 0;
    let discountAmount = 0
    let finalAmount = 0

    if (purchaseAmount < 0) {
        console.log("Invalid purchase amount.")
    } else if (membership !== "gold" && membership !== "silver" && membership !== "regular") {
        console.log("Invalid membership.")
    } else if (membership === "gold" && purchaseAmount >= 10000) {
        discount = 20
        discountAmount = purchaseAmount * discount / 100
        finalAmount = purchaseAmount - discountAmount
    } else if (membership === "gold" && purchaseAmount < 10000) {
        discount = 15
        discountAmount = purchaseAmount * discount / 100
        finalAmount = purchaseAmount - discountAmount
    } else if (membership === "silver" && purchaseAmount >= 10000) {
        discount = 10
        discountAmount = purchaseAmount * discount / 100
        finalAmount = purchaseAmount - discountAmount
    } else if (membership === "silver" && purchaseAmount < 10000) {
        discount = 5
        discountAmount = purchaseAmount * discount / 100
        finalAmount = purchaseAmount - discountAmount
    } else {
        finalAmount = purchaseAmount
    }

    if (purchaseAmount >= 0 && (membership === "gold" || membership === "silver" || membership === "regular")) {
        console.log(`Your discount amount is Rs. ${discountAmount}`)
        console.log(`Your invoice after discount is Rs. ${finalAmount}`)
    }
}

// ATM withdrawal system

{
    let balance = 50000;
    let withdrawalAmount = 15000;
    let remainingBalance = 0;

    if(withdrawalAmount <= 0) {
        console.log("Invalid withrawal amount.")
    } else if (withdrawalAmount > balance) {
        console.log("Insufficient Balance.")
    } else if (withdrawalAmount % 500 !== 0) {
        console.log("Please enter an amount in multiples of 500.")
    } else {
        remainingBalance = balance - withdrawalAmount
        console.log("Withdrawal Successful.")
        console.log(`Your remaining balance is: Rs. ${remainingBalance}.`)
    }
}

// salary increment calculator

{
    let salary = 60000;
    let experience = 6;
    let rating = 5;
    let increment = 0;
    let incrementAmount = 0;
    let salaryAfterIncrement = 0;

    if (salary <= 0) {
        console.log("Invalid Salary.")
    } else if (experience < 0) {
        console.log("Invalid Experience.")
    } else if (rating < 1 || rating > 5) {
        console.log("Invalid performance rating.")
    } else {
            if (experience >= 5 && rating === 5) {
            increment = 20
            } else if (experience >= 5 && rating === 4) {
                increment = 15
            } else if (experience >= 3 && experience < 5 && rating === 5) {
                increment = 15
            } else if (experience >= 3 && experience < 5 && rating === 4) {
                increment = 10
            } else if (experience < 3 && rating === 5) {
                increment = 10
            } else if (experience < 3 && rating === 4) {
                increment = 5
            } else {
                increment = 0
            }

        incrementAmount = salary * increment / 100
        salaryAfterIncrement = salary + incrementAmount

        console.log(`Your increment amount is: Rs. ${incrementAmount}.`)
        console.log(`Your salary after increment: Rs. ${salaryAfterIncrement}.`)
    }    
    
}