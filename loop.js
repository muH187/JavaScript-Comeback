// for loops
{
    for(let i = 0; i < 5; i++) {
        console.log(i)
    }

    let ourNames = ["Ali", "Umer", "Wali", "Mirza"]

    for (let i = 0; i < ourNames.length; i++) {
        console.log(ourNames[i])
    }
}

// while loop

{
    let i = 0

    while(i <= 5) {
        console.log(i)
        i++
    }

    let a = 0

    while (a <= 5) {
        console.log("I love Pakistan")
        a++
    }

    let p = 1
    let sum = 0

    while (p <= 5) {
        sum = sum + p
        p++
    }

    console.log(sum)
}

// for of loops

{
    let fruits = ["apple", "mango", "banana", "grapes"]

    for (let fruit of fruits) {
        console.log(fruit)
    }

    for (let i = fruits.length - 1; i >= 0; i--) {
        console.log(fruits[i])
    }

    let name = "Ali"

    for (let character of name) {
        console.log(character)
    }

    let employees = [
    { name: "Ali", salary: 50000 },
    { name: "Ahmed", salary: 70000 },
    { name: "Daniyal", salary: 60000 }
    ];

    for (let employee of employees) {
        console.log(employee.name, employee.salary)
    }
}

// for in loop

{
    let user = {
    name: "Ali",
    age: 25,
    address: "Maymar",
    city: "Karachi"
    }; 
    
    for (let key in user) {
        console.log(key)
    }

    for (let key in user) {
        console.log(key, user[key])
    }
}