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

// calculate discount on a product

{
    function calculateDiscount (price) {
        let discount = 0
        let discountedAmount = 0
        if(price >= 10000) {
            discount = 20
            discountedAmount = price * discount / 100
            return price - discountedAmount
        } else if(price >= 5000 && price < 10000) {
            discount = 10
            discountedAmount = price * discount / 100
            return price - discountedAmount
        } else {
            discountedAmount = price
            return price
        }
    }

    console.log(calculateDiscount(12000))
}

// find largest number

{
    
    function findLargest (numbers) {
        let largestNum = numbers[0]
        for(let i = 1; i < numbers.length; i++) {
            if(numbers[i] > largestNum) {
                largestNum = numbers[i]
            }
        }
        return largestNum
    }

    let numbers = [45, 89, 23, 100, 67, 34, 95];
    console.log(findLargest(numbers))
}

// total marks and percentage

{
    function calculateResult (marks) {
        let totalMarks = 0
        let percentage = 0
        for(let i = 0; i < marks.length; i++) {
            totalMarks = totalMarks + marks[i]
        }

        percentage = (totalMarks / (marks.length * 100)) * 100

        return {
            totalMarks: totalMarks,
            percentage: percentage
        }
    }
    let marks = [85, 90, 78, 92, 75];
    console.log(calculateResult(marks))
}

// count failed and passed students

{
    function countResults (studentsMarks) {
        let countPassedStd = 0
        let countFailedStd = 0
        for(let i = 0; i < studentsMarks.length; i++) {
            if(studentsMarks[i] >= 50) {
                countPassedStd++
            } else {
                countFailedStd++
            }
        }
        return {
            countPassedStd: countPassedStd,
            countFailedStd: countFailedStd
        }
    }   
    let studentsMarks = [85, 42, 67, 30, 90, 55, 48, 72];
    console.log(countResults(studentsMarks))
}

// find name containing most characters

{
    function findLongestName (studentNames) {
        let longestName = studentNames[0]
        for(let i = 1; i < studentNames.length; i++) {
            if (studentNames[i].length > longestName.length) {
                longestName = studentNames[i]
            }
        }
        return longestName
    }
    let studentNames = [
    "Ali",
    "Muhammad",
    "Ahmed",
    "Abdul Rahman",
    "Daniyal",
    "Alexander"
    ];
    console.log(findLongestName(studentNames))
}

// find expensive product

{
    function findMostExpensive (products) {
        let expensiveProduct = products[0]
        for(let i = 1; i < products.length; i++) {
            if(products[i].price > expensiveProduct.price) {
                expensiveProduct = products[i]
            }
        }
        return expensiveProduct
    }
    let products = [
    { name: "Laptop", price: 120000 },
    { name: "Mouse", price: 2500 },
    { name: "Keyboard", price: 4500 },
    { name: "Monitor", price: 35000 },
    { name: "Headphones", price: 8000 }
    ];

    console.log(findMostExpensive(products))
}

// calculate value of inventory 

{
    function calculateInventoryValue (inventory) {
        let totalValue = 0
        for (let i = 0; i < inventory.length; i++) {
            totalValue += inventory[i].price * inventory[i].quantity
        }
        return totalValue
    }
    let inventory = [
    { name: "Laptop", price: 100000, quantity: 3 },
    { name: "Mouse", price: 2000, quantity: 10 },
    { name: "Keyboard", price: 4000, quantity: 5 },
    { name: "Monitor", price: 30000, quantity: 2 }
    ];
    console.log(calculateInventoryValue(inventory))
}

// filter product by price

{
    function filterProducts (products, maximumPrice) {
        let filteredProducts = []
        for (let i = 0; i < products.length; i++) {
            if(products[i].price <= maximumPrice) {
                filteredProducts.push(products[i])
            }
        }
        return filteredProducts
    }
    let products = [
    { name: "Laptop", price: 120000 },
    { name: "Mouse", price: 2500 },
    { name: "Keyboard", price: 4500 },
    { name: "Monitor", price: 35000 },
    { name: "Headphones", price: 8000 }
    ];
    console.log(filterProducts(products, 10000))
}

// find out of stock products

{
    function findOutOfStock (products) {
        let outOfStockProducts = []
        for (let i = 0; i < products.length; i++) {
            if (products[i].quantity <= 0) {
                outOfStockProducts.push(products[i])
            }
        }
        return outOfStockProducts
    }
    let products = [
    { name: "Laptop", quantity: 5 },
    { name: "Mouse", quantity: 0 },
    { name: "Keyboard", quantity: 3 },
    { name: "Monitor", quantity: 0 },
    { name: "Headphones", quantity: 2 }
    ];
    console.log(findOutOfStock(products))
}

// calculate department salary

{
    function calculateDepartmentSalary (employees, department) {
        let totalSalary = 0
        for (let i = 0; i < employees.length; i++) {
            if (employees[i].department === department) {
                totalSalary += employees[i].salary
            }
        }
        return totalSalary
    }
    let employees = [
    { name: "Ali", salary: 50000, department: "IT" },
    { name: "Ahmed", salary: 45000, department: "HR" },
    { name: "Daniyal", salary: 60000, department: "IT" },
    { name: "Salman", salary: 40000, department: "Finance" },
    { name: "Adeel", salary: 55000, department: "IT" },
    { name: "Usman", salary: 35000, department: "HR" }
    ];
    console.log(calculateDepartmentSalary(employees, "IT"))
    console.log(calculateDepartmentSalary(employees, "HR"))
    console.log(calculateDepartmentSalary(employees, "Finance"))
}

// find high earners

{
    function findHighEarners (employees, minSalary) {
        let highEarners = []

        for (let i = 0; i < employees.length; i++) {
            if(employees[i].salary >= minSalary) {
                highEarners.push(employees[i])
            }
        }
        return highEarners
    }
    let employees = [
    { name: "Ali", salary: 50000 },
    { name: "Ahmed", salary: 45000 },
    { name: "Daniyal", salary: 80000 },
    { name: "Salman", salary: 40000 },
    { name: "Adeel", salary: 95000 },
    { name: "Usman", salary: 35000 }
    ];
    console.log(findHighEarners(employees, 80000))
}

// find second highest salary 

{
    function findSecondHighestSalary(employees) {

        let highestSalary = -Infinity
        let secondHighestSalary = -Infinity

        let highestEmployee = null
        let secondHighestEmployee = null

        for(let i = 0; i < employees.length; i++) {

            if(employees[i].salary > highestSalary) {

                secondHighestSalary = highestSalary
                secondHighestEmployee = highestEmployee

                highestSalary = employees[i].salary
                highestEmployee = employees[i]

            } else if(
                employees[i].salary > secondHighestSalary &&
                employees[i].salary < highestSalary
            ) {

                secondHighestSalary = employees[i].salary
                secondHighestEmployee = employees[i]
            }
        }

        return secondHighestEmployee
    }

    let employees = [
        { name: "Ali", salary: 50000 },
        { name: "Ahmed", salary: 45000 },
        { name: "Daniyal", salary: 80000 },
        { name: "Salman", salary: 40000 },
        { name: "Adeel", salary: 95000 },
        { name: "Usman", salary: 35000 }
    ];

    console.log(findSecondHighestSalary(employees))
}