let doCalculation = confirm("Should I calculate the square root?");

if (doCalculation) {
  let number = Number(prompt("Enter a number:"));


  if (number < 0) {
    document.body.innerHTML = `<h2>The square root of a negative number is not defined.</h2>`;
  } else {
    let result = Math.sqrt(number);
    document.body.innerHTML = `<h2>The square root of ${number} is ${result}</h2>`;
  }
} else {
  document.body.innerHTML = `<h2>The square root is not calculated.</h2>`;
}
