const fs = require('fs');
const file = 'e:/my_web_project/index.html';
let content = fs.readFileSync(file, 'utf8');

// Replace all occurrences of "category_laws.html?category=Something & SomethingElse"
// We use a regex that matches href="category_laws.html?category=..." and replaces & with %26
content = content.replace(/href="category_laws\.html\?category=([^"]*?)&([^"]*?)"/g, 'href="category_laws.html?category=$1%26$2"');

fs.writeFileSync(file, content, 'utf8');
console.log('Fixed URLs in index.html');
