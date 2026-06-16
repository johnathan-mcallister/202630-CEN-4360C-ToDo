/**
 * Simple To-Do application
 */

const prompt = require('prompt-sync')({sinint:true});

let toDos = [];

let count = 1;

console.log('To-Do application started.');

while (count <= 10) {
    const answer = prompt(`Enter to-do item ${count}: `);
    toDos.push(answer.trim());
    count++;
}

console.log('Your to-do list:');
toDos.forEach((todo, index) => {
    console.log(`${index + 1}. ${todo}`);
});