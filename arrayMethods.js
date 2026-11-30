// push adds element at the end of the array

let numbers = [10, 20, 30]
numbers.push(40)

console.log(numbers)

// pop removes element at the end of the array

let evenNumbers = [2, 4, 6, 8, 10]
evenNumbers.pop()

console.log(evenNumbers)

// unshift() - add at the beginning

let countriesName = ["USA", "China", "Russia"]
countriesName.unshift("Pakistan")

console.log(countriesName)

// shift() - Remove from the beginning

let citiesOfPakistan = ["New York City", "Karachi", "Lahore"]
citiesOfPakistan.shift()

console.log(citiesOfPakistan)

// splice - remove elements

let oddNumbers = [1, 3, 7, 9, 11, 13]
oddNumbers.splice(0, 3)
console.log(oddNumbers)

let studentNames = ["Ali", "Zohaib", "Yasir", "Bilal", "Mirza", "Wali"]
studentNames.splice(1, 2)
console.log(studentNames)

// splice - insert elements

{
    let numbers = [10, 30, 40]
    numbers.splice(1, 0, 20)
    console.log(numbers)

    let cityNames = ["Lahore", "Islamabad", "Multan"]
    cityNames.splice(0, 0, "Karachi", "Hyderabad")
    console.log(cityNames)
}

// splice - replace elements

{
    let numbers = [10, 20, 30, 40]
    numbers.splice(0, 1, 5)
    console.log(numbers)

    let cityNames = ["Lahore", "Islamabad", "Multan"]
    cityNames.splice(2, 1, "Karachi")
    console.log(cityNames)
}

// slice - doesn't modify the original array

{
    let numbers = [10, 20, 30, 40, 50, 60]
    let result = numbers.slice(1, 4)
    console.log(result)
}

// indexOf() & include()

let fruitNames = ["apple", "banana", "mango", "kivi"]
console.log(fruitNames.indexOf("kivi"))
console.log(fruitNames.includes("mango"))
console.log(fruitNames.includes("orange"))

// forEach()

{ 
    let numbers = [10, 20, 30, 40, 50]

    numbers.forEach((num, index) => {
        console.log(index, num)
    })

    let countryNames = ["Pakistan", "China", "Turkey", "Malaysia"]
    countryNames.forEach((country, index) => {
        console.log(index, country)
    })
}

// map()

{
    let numbers = [2, 3, 4, 5, 6, 7, 8]
    let result = numbers.map((square) => {
        return square*square
    })
    console.log(result)

    let double = numbers.map((num) => num * 2)
    console.log(double)
}

// filter()

{
    let marks = [82, 90, 68, 29, 39, 20, 100, 94]
    let result = marks.filter((num) => num > 30)
    console.log(result)

    let users = [
        {name: "Ali", age: 22},
        {name: "Yasir", age: 20},
        {name: "Umer", age: 17}
    ]

    let adults = users.filter(user => user.age >= 18)
    console.log(adults)
}

// find() & findIndex()

{
    let numbers = [10, 20, 30, 40]
    let result = numbers.find(num => num > 20)
    console.log(result)

    let result2 = numbers.findIndex(num => num > 30)
    console.log(result2)
}

// reduce()

{ 
    let numbers = [10, 20, 30, 40, 50, 60]
    let result = numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue
    }, 0)

    console.log(result)
}

// some and every

{
    let numbers = [10, 20, 30, 40, 50, 60]
    let result = numbers.some(num => num > 40)
    console.log(result) //True

    let numbers2 = [10, 20, 30, 40, 50, 60]
    let result2 = numbers2.every(num => num > 30) //false
    console.log(result2)
}

// sort()

{
    let fruits = ["mango", "apple", "kivi", "banana", "grapes"]
    let result = fruits.sort()
    console.log(result)
}

// reverse()

{
    let numbers = [2, 4, 6, 8]
    numbers.reverse()
    console.log(numbers)

    let cityNames = ["Lahore", "Islamabad", "Karachi"]
    cityNames.reverse()
    console.log(cityNames)
}