const { readFileSync, writeFileSync } = require('fs'); // destructuring
const fs = require('fs'); // getting all the properties of fs

console.log('start');
const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log(first);
console.log(second);

writeFileSync(
    './content/result-sync.txt', 
    `Here is the result : ${first}, ${second}\n`,
    { flag: 'a' }
);

const resultSync = readFileSync('./content/result-sync.txt', 'utf8');
console.log(resultSync);
console.log('done with this task');
console.log('starting the next one');