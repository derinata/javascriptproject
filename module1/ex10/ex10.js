let numDice = Number(prompt("Enter the number of dice:"));
let desiredSum = Number(prompt("Enter the desired sum of eyes:"));

const simulations = 10000;
let successCount = 0;

for (let i = 0; i < simulations; i++) {
  let sum = 0;

  for (let j = 0; j < numDice; j++) {
    sum += Math.floor(Math.random() * 6) + 1; // 1–6
  }

  if (sum === desiredSum) {
    successCount++;
  }
}

let probability = (successCount / simulations) * 100;

document.body.innerHTML = `
  <h2>Dice Probability Simulation</h2>
  <p>Number of dice: ${numDice}</p>
  <p>Desired sum: ${desiredSum}</p>
  <p>Simulations: ${simulations.toLocaleString()}</p>
  <h3>Probability to get sum ${desiredSum} with ${numDice} dice is ${probability.toFixed(2)}%</h3>
`;
