const fruits = ["apple", "banana", "cherry", "date", "kivi", "elderberry"];

for (const fruit of fruits) {
    console.log(fruit)
}

console.log("Reverse Order...")

for (let i = fruits.length - 1; i>=0; i--) {
    console.log(fruits[i])
}