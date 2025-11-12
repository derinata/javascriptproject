// Function that returns a random dice roll between 1 and 'sides'
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

let sides = prompt("Enter the number of sides on the dice:");
sides = Number(sides);

let result = 0;
let listHTML = "<ul>";

do {
  result = rollDice(sides);
  listHTML += `<li>Rolled: ${result}</li>`;
} while (result !== sides);

listHTML += "</ul>";

document.body.innerHTML = `<h2>Rolling a ${sides}-sided dice</h2>` + listHTML;
