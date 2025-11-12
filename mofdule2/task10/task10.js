let numCandidates = Number(prompt("Enter the number of candidates:"));

let candidates = [];

for (let i = 0; i < numCandidates; i++) {
  let name = prompt(`Enter name for candidate ${i + 1}:`);
  candidates.push({ name: name, votes: 0 });
}

let numVoters = Number(prompt("Enter the number of voters:"));


for (let i = 0; i < numVoters; i++) {
  let vote = prompt(`Voter ${i + 1}, enter the candidate's name (or leave empty for blank vote):`);
  if (vote === "") {
    console.log(`Voter ${i + 1} made a blank vote.`);
    continue;
  }

  let candidate = candidates.find(c => c.name.toLowerCase() === vote.toLowerCase());
  if (candidate) {
    candidate.votes++;
  } else {
    console.log(`Invalid vote for: ${vote}`);
  }
}

candidates.sort((a, b) => b.votes - a.votes);

let winner = candidates[0];

console.log(`The winner is ${winner.name} with ${winner.votes} votes.`);
console.log("Results:");
for (let i = 0; i < candidates.length; i++) {
  console.log(`${candidates[i].name}: ${candidates[i].votes} votes`);
}
