// total price 

let cart = [
    { name: "Laptop", price: 80000, quantity: 1 },
    { name: "Mouse", price: 1500, quantity: 2 },
    { name: "Keyboard", price: 3000, quantity: 1 },
    { name: "Monitor", price: 25000, quantity: 2 },
    { name: "USB Cable", price: 500, quantity: 3 }
];

let result = cart.reduce((acc, product) => {
    return acc + (product.price * product.quantity)
}, 0)

console.log(result)

// filter out Out-Of-Stock

{
    let products = [
    { name: "Laptop", price: 80000, stock: 5 },
    { name: "Mouse", price: 1500, stock: 0 },
    { name: "Keyboard", price: 3000, stock: 8 },
    { name: "Monitor", price: 25000, stock: 0 },
    { name: "USB Cable", price: 500, stock: 12 }
];

    let stock = products.filter((product) => product.stock > 0)

    console.log(stock)
}

// apply 10% discount

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 }
];

    let applyDiscount = products.map((product) => {
        return {
            name: product.name,
            price: product.price,
            discountedPrice: product.price * 0.9
        }
            
            
    })
    
    console.log(applyDiscount)
}

// find 

{
    let products = [
    { id: 101, name: "Laptop", price: 80000 },
    { id: 102, name: "Mouse", price: 1500 },
    { id: 103, name: "Keyboard", price: 3000 },
    { id: 104, name: "Monitor", price: 25000 },
    { id: 105, name: "USB Cable", price: 500 }
];

    let result = products.find(product => product.id === 103)
    console.log(result)
}

// some()

{
    let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mouse", stock: 0 },
    { name: "Keyboard", stock: 8 },
    { name: "Monitor", stock: 0 },
    { name: "USB Cable", stock: 12 }
];

    let result = products.some(product => product.stock === 0)
    console.log(result)
}

// every()

{
    let products = [
    { name: "Laptop", stock: 5 },
    { name: "Mouse", stock: 3 },
    { name: "Keyboard", stock: 8 },
    { name: "Monitor", stock: 2 },
    { name: "USB Cable", stock: 12 }
];

    let result = products.every(product => product.stock > 0)

    console.log(result)
}

// find index 

{
    let products = [
    { id: 101, name: "Laptop", price: 80000 },
    { id: 102, name: "Mouse", price: 1500 },
    { id: 103, name: "Keyboard", price: 3000 },
    { id: 104, name: "Monitor", price: 25000 },
    { id: 105, name: "USB Cable", price: 500 }
];
    
    let result = products.findIndex(product => product.id === 104)

    console.log(result)
}

// sort in ascending order

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 },
    { name: "USB Cable", price: 500 }
];

    let result = products.sort((productA, productB) => productA.price - productB.price)

    console.log(result)
}

// remove

{
    let products = [
    { id: 101, name: "Laptop", price: 80000 },
    { id: 102, name: "Mouse", price: 1500 },
    { id: 103, name: "Keyboard", price: 3000 },
    { id: 104, name: "Monitor", price: 25000 },
    { id: 105, name: "USB Cable", price: 500 }
];

    let updatedProduct = products.filter(product => product.id !== 103)
    console.log(updatedProduct)
}

// filter and total price

{
    let products = [
    { name: "Laptop", price: 80000, stock: 5 },
    { name: "Mouse", price: 1500, stock: 0 },
    { name: "Keyboard", price: 3000, stock: 8 },
    { name: "Monitor", price: 25000, stock: 2 },
    { name: "USB Cable", price: 500, stock: 0 }
];

    let result = products.filter(product => product.stock > 0)

    let totalPrice = result.reduce((acc, product) => {
        return acc + product.price
    }, 0)

    console.log(totalPrice)
}

// find out most expensive product

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 },
    { name: "USB Cable", price: 500 }
];

    let expensiveProduct = products.reduce((productA, productB) => {
        return productA.price > productB.price ? productA:productB
    })

    console.log(expensiveProduct)
}

// total inventory

{
    let products = [
    { name: "Laptop", price: 80000, stock: 5 },
    { name: "Mouse", price: 1500, stock: 10 },
    { name: "Keyboard", price: 3000, stock: 8 },
    { name: "Monitor", price: 25000, stock: 2 },
    { name: "USB Cable", price: 500, stock: 20 }
];

    let totalInventory = products.reduce((acc, product) => {
        return acc + (product.price * product.stock)
    }, 0)

    console.log(totalInventory)
}

// print only names

{
    let products = [
    { id: 101, name: "Laptop", price: 80000 },
    { id: 102, name: "Mouse", price: 1500 },
    { id: 103, name: "Keyboard", price: 3000 },
    { id: 104, name: "Monitor", price: 25000 },
    { id: 105, name: "USB Cable", price: 500 }
];

    let productNames = products.map(product => product.name)
    console.log(productNames)
}

// name of the products are in stock

{
    let products = [
    { name: "Laptop", price: 80000, stock: 5 },
    { name: "Mouse", price: 1500, stock: 0 },
    { name: "Keyboard", price: 3000, stock: 8 },
    { name: "Monitor", price: 25000, stock: 0 },
    { name: "USB Cable", price: 500, stock: 12 }
];

    let availableProducts = products.filter(product => product.stock > 0)

    let productNames = availableProducts.map(product => product.name)

    console.log(productNames)
}

// find average

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 },
    { name: "USB Cable", price: 500 }
];

    let totalPrice = products.reduce((acc, currentValue) => {
        return acc + currentValue.price
    }, 0)

    let averagePrice = totalPrice / products.length

    console.log(averagePrice)
}

// products more than 5000

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 },
    { name: "USB Cable", price: 500 }
];

    let productsMoreThan5K = products.filter(product => product.price > 5000)

    console.log(productsMoreThan5K)
}

// product names less than 10k

{
    let products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 1500 },
    { name: "Keyboard", price: 3000 },
    { name: "Monitor", price: 25000 },
    { name: "USB Cable", price: 500 }
];

    let productsLessThan10K = products.filter(product => product.price < 10000)
    let productNames = productsLessThan10K.map(product => product.name)
    console.log(productNames)
}

// total price of inventory

{
    let products = [
    { name: "Laptop", price: 80000, stock: 5 },
    { name: "Mouse", price: 1500, stock: 0 },
    { name: "Keyboard", price: 3000, stock: 10 },
    { name: "Monitor", price: 25000, stock: 0 },
    { name: "USB Cable", price: 500, stock: 20 }
];

    let availableProducts = products.filter(product => product.stock > 0)
    let totalPrice = availableProducts.reduce((accumulative, product) => {
        return accumulative + (product.price * product.stock)
    }, 0)

    console.log(totalPrice)
}

// more than 5 stock and less than 5000 price

{
    let products = [
    { id: 101, name: "Laptop", price: 80000, stock: 5 },
    { id: 102, name: "Mouse", price: 1500, stock: 10 },
    { id: 103, name: "Keyboard", price: 3000, stock: 8 },
    { id: 104, name: "Monitor", price: 25000, stock: 3 },
    { id: 105, name: "USB Cable", price: 500, stock: 20 }
];

    let productCriteria = products.filter(product => product.stock > 5 && product.price < 5000)
    let productNames = productCriteria.map(product => product.name)
    console.log(productNames)
}

// filter salary based on designation

{
    let employees = [
    { name: "Ali", department: "IT", salary: 80000 },
    { name: "Ahmed", department: "HR", salary: 50000 },
    { name: "Daniyal", department: "IT", salary: 90000 },
    { name: "Salman", department: "Finance", salary: 60000 },
    { name: "Adeel", department: "IT", salary: 70000 }
];

    let employeesOfIT = employees.filter(employee => employee.department === "IT")
    let totalSalaryPaid = employeesOfIT.reduce((accumulative, employee) => {
        return accumulative + employee.salary
    }, 0)

    console.log(totalSalaryPaid) 
}

// total revenue generated from completed orders

{
    let orders = [
    { orderId: 1, customer: "Ali", amount: 5000, status: "completed" },
    { orderId: 2, customer: "Ahmed", amount: 3000, status: "pending" },
    { orderId: 3, customer: "Daniyal", amount: 7000, status: "completed" },
    { orderId: 4, customer: "Salman", amount: 2000, status: "cancelled" },
    { orderId: 5, customer: "Adeel", amount: 4000, status: "completed" }
];

    let completedOrders = orders.filter(product => product.status === "completed")
    let totalRevenue = completedOrders.reduce((revenue, currentRevenue) => {
        return revenue + currentRevenue.amount
    }, 0)
    console.log(totalRevenue)
}

// count employees respective of their departments

{
    let employees = [
    { name: "Ali", department: "IT" },
    { name: "Ahmed", department: "HR" },
    { name: "Daniyal", department: "IT" },
    { name: "Salman", department: "Finance" },
    { name: "Adeel", department: "IT" },
    { name: "Usman", department: "HR" }
];

    let departmentCounts = employees.reduce((count, employee) => {
        count[employee.department] = (count[employee.department] || 0) + 1
        return count
    }, {})

    console.log(departmentCounts)
}