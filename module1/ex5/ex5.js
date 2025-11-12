let year = Number(prompt("Enter a year:"));

let isLeapYear = false;

if (year % 400 === 0) {
  isLeapYear = true;
} else if (year % 100 === 0) {
  isLeapYear = false;
} else if (year % 4 === 0) {
  isLeapYear = true;
} else {
  isLeapYear = false;
}

if (isLeapYear) {
  document.body.innerHTML = `<h2>${year} is a leap year.</h2>`;
} else {
  document.body.innerHTML = `<h2>${year} is not a leap year.</h2>`;
}
