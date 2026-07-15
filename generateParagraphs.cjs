const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, 'src-tauri', 'Paragraphs');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Character sets
const homeRowChars = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'];
const topRowChars = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const bottomRowChars = ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'];
const numberChars = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

function getRandomChar(charSet) {
  return charSet[Math.floor(Math.random() * charSet.length)];
}

function generateWord(charSet, minLen = 3, maxLen = 7) {
  const len = Math.floor(Math.random() * (maxLen - minLen + 1)) + minLen;
  let word = '';
  for (let i = 0; i < len; i++) {
    word += getRandomChar(charSet);
  }
  return word;
}

function generateParagraph(charSets, minWords = 30, maxWords = 50) {
  const combinedSet = charSets.flat();
  const numWords = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
  const words = [];
  for (let i = 0; i < numWords; i++) {
    words.push(generateWord(combinedSet));
  }
  return words.join(' ');
}

// Define categories and their character sets
const categories = {
  'HomeRow': [homeRowChars],
  'TopRow': [topRowChars],
  'BottomRow': [bottomRowChars],
  'HomeTop': [homeRowChars, topRowChars],
  'HomeBottom': [homeRowChars, bottomRowChars],
  'Numbers': [numberChars],
  'FullKeyboard': [homeRowChars, topRowChars, bottomRowChars, numberChars]
};

// Real english-like words for FullKeyboard to make it realistic
const commonWords = ["the", "be", "to", "of", "and", "a", "in", "that", "have", "I", "it", "for", "not", "on", "with", "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up", "out", "if", "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time", "no", "just", "him", "know", "take", "people", "into", "year", "your", "good", "some", "could", "them", "see", "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", "also", "back", "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", "new", "want", "because", "any", "these", "give", "day", "most", "us"];

function generateRealParagraph(minWords = 30, maxWords = 50) {
  const numWords = Math.floor(Math.random() * (maxWords - minWords + 1)) + minWords;
  const words = [];
  for (let i = 0; i < numWords; i++) {
    words.push(commonWords[Math.floor(Math.random() * commonWords.length)]);
  }
  let paragraph = words.join(' ');
  // Capitalize first letter and add a period
  paragraph = paragraph.charAt(0).toUpperCase() + paragraph.slice(1) + '.';
  return paragraph;
}

// Generate 100 paragraphs for each category
for (const [categoryName, charSets] of Object.entries(categories)) {
  const lines = [];
  for (let i = 0; i < 10000; i++) {
    if (categoryName === 'FullKeyboard') {
        lines.push(generateRealParagraph(30, 60));
    } else {
        lines.push(generateParagraph(charSets, 20, 40));
    }
  }
  
  const filePath = path.join(outputDir, `${categoryName}.txt`);
  fs.writeFileSync(filePath, lines.join('\n'));
  console.log(`Generated ${filePath}`);
}
