function concat(arr) {
  let result = "";
  for (let i = 0; i < arr.length; i++) {
    result += arr[i]; // add each string manually
  }
  return result;
}

const names = ["Johnny", "DeeDee", "Joey", "Marky"];


const finalString = concat(names);

document.getElementById("output").textContent = finalString;
