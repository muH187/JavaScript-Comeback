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