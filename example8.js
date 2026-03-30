let words = [
  { word: "apple" },
  { word: "banana" },
  { word: "grape" },
  { word: "orange" },
  { word: "kiwi" },
  { word: "mango" },
  { word: "pear" },
  { word: "avocado" }
];

let vowelCount = 0;

for (let i = 0; i < words.length; i++) {
  let currentWord = words[i].word;

  console.log(currentWord.toUpperCase());

  if (currentWord.length > 4) {
    console.log("More than 4 chars:", currentWord);
  }

  let firstLetter = currentWord[0].toUpperCase();

  if (
    firstLetter === "A" ||
    firstLetter === "E" ||
    firstLetter === "I" ||
    firstLetter === "O" ||
    firstLetter === "U"
  ) {
    vowelCount++;
  }
}

console.log("Words starting with vowel:", vowelCount);