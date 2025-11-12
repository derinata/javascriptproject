function even(numbers) {
  let evens = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evens.push(numbers[i]);
    }
  }

  return evens; // Return the new array (do not modify the original)
}

const originalArray = [2, 7, 4, 9, 10, 13];  // You can change these numbers
const evenArray = even(originalArray);


console.log("Original array:", originalArray);
console.log("Even numbers array:", evenArray);
