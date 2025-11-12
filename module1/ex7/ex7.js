let numDice = Number(prompt("How many dice would you like to roll?"));

let sum = 0;

for (let i = 0; i < numDice; i++) {
  let roll = Math.floor(Math.random() * 6) + 1; // random number between 1–6
  sum += roll;
}

document.body.innerHTML = `<h2>You rolled ${numDice} dice.</h2><p>The total sum is ${sum}.</p>`;
