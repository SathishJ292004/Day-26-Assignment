// Extract values from an array using destructuring.
let numbers = [10, 20, 30];
let [a, b, c] = numbers;

console.log(a);
console.log(b);
console.log(c);
// Extract values from an object using destructuring.
let person = {
    name: "King",
    age: 29
}
let { name, age } = person;

console.log(name);
console.log(age);

// Copy an array using spread operator.
let arr1 = [10, 20, 30];
let arr2 = [...arr1];
arr2[0] = 100;

console.log(arr1);
console.log(arr2);

// Write a function using rest operator.
function sum(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(sum(10, 20));
console.log(sum(1, 2, 3, 4));   