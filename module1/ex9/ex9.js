let number = Number(prompt("Enter an integer:"));
let isPrime = true; // Assume the number is prime until proven otherwise

if (number < 2) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break; // no need to check further
    }
  }
}

if (isPrime) {
  document.body.innerHTML = `<h2>${number} is a prime number.</h2>`;
} else {
  document.body.innerHTML = `<h2>${number} is not a prime number.</h2>`;
}
