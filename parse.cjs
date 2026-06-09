const fs = require('fs');
const code = fs.readFileSync('index-BWpFf2DO.js', 'utf8');

// Find all URLs
const urlRegex = /https?:\/\/[^\s"'\\`]+/g;
const urls = code.match(urlRegex) || [];

// Find all /api/ paths
const apiRegex = /\/api\/[^\s"'\\`]+/g;
const apis = code.match(apiRegex) || [];

console.log('--- URLs ---');
console.log([...new Set(urls)].join('\n'));
console.log('\n--- APIs ---');
console.log([...new Set(apis)].join('\n'));
