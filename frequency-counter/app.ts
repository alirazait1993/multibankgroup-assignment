import promptSync from "prompt-sync";
const prompt = promptSync();

// 1. Read input from the user
const input = prompt("Enter a string: ");

// 2. Use a Map to store characters and their frequency.
const frequencyMap = new Map<string, number>();

for (const char of input) {
  if (frequencyMap.has(char)) {
    frequencyMap.set(char, frequencyMap.get(char)! + 1);
  } else {
    frequencyMap.set(char, 1);
  }
}

// 3. Build a readable output string
let result = "";
for (const [char, count] of frequencyMap) {
  result += `${char}:${count}, `;
}

// Remove trailing comma and space
if (result.endsWith(", ")) {
  result = result.slice(0, -2);
}

// 4. Output the result
console.log("Character frequencies:");
console.log(result);