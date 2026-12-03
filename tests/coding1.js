const numbers = [1, 2, 3, 4, 5, 4, 6, 2, 5];
const duplicate = numbers.filter((index, value) => numbers.indexOf(index) !== value);
console.log("Original array:", numbers);
console.log("Duplicate elements:", duplicate);