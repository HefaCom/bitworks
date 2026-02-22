const fs = require('fs');
const filePath = '/Users/spur/Desktop/Projects/Personal/bitworks/app/data/projects.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Replace typing
content = content.replace(/image: string;/g, 'images: string[];');

// Replace single image strings with arrays
content = content.replace(/image:\s*(['"`].*?['"`]),/g, 'images: [$1],');

fs.writeFileSync(filePath, content);
console.log('Done replacing image with images array.');
