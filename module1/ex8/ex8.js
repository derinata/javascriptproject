let startYear = Number(prompt("Enter the start year:"));
let endYear = Number(prompt("Enter the end year:"));

let listHTML = "<h2>Leap years between " + startYear + " and " + endYear + ":</h2><ul>";

for (let year = startYear; year <= endYear; year++) {
  // Check if it's a leap year
  if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    listHTML += `<li>${year}</li>`;
  }
}

listHTML += "</ul>";

document.body.innerHTML = listHTML;
