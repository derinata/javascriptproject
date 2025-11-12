// Create an empty array to store numbers
let numbers = [];

while (true) {
  let input = prompt("Enter a number (0 to stop):");
  let num = Number(input);

  // If user enters 0, stop asking
  if (num === 0) {
    break;
  }

  // Store the number
  numbers.push(num);
}

// Sort numbers from largest to smallest
numbers.sort(function(a, b) {
  return b - a; // descending order
});

// Print the result in the console
console.log("Numbers from largest to smallest:");
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
