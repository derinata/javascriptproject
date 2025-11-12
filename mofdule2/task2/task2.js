let count = prompt("How many participants?");

count = Number(count);

let participants = [];

for (let i = 0; i < count; i++) {
  let name = prompt(`Enter the name of participant ${i + 1}:`);
  participants.push(name);
}

participants.sort();

let listHTML = "<ol>";
for (let i = 0; i < participants.length; i++) {
  listHTML += `<li>${participants[i]}</li>`;
}
listHTML += "</ol>";

document.body.innerHTML = "<h2>List of Participants</h2>" + listHTML;
