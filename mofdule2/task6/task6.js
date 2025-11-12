// Function that returns a random dice roll (1–6)
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}


let result = 0;
let listHTML = "<ul>";

do {
  result = rollDice();
  listHTML += `<li>Rolled: ${result}</li>`;
} while (result !== 6);

listHTML += "</ul>";

document.body.innerHTML = "<h2>Dice Roll Results</h2>" + listHTML;
