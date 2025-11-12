let dogs = [];

for (let i = 0; i < 6; i++) {
  let name = prompt(`Enter the name of dog ${i + 1}:`);
  dogs.push(name);
}

dogs.sort();

dogs.reverse();

let listHTML = "<ul>";
for (let i = 0; i < dogs.length; i++) {
  listHTML += `<li>${dogs[i]}</li>`;
}
listHTML += "</ul>";

// Display it on the web page
document.body.innerHTML = "<h2>Dog Names (Reverse Alphabetical Order)</h2>" + listHTML;
