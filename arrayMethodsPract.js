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