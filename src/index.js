/**
 * Simple To-Do application
 */

const prompt = require('prompt-sync')({sinint:true});

let toDos = [];

function addTodo(index) {
    const answer = prompt('Enter to-do item #' + index + ': ');
    toDos.push(answer.trim());
}

function displayToDos() {
    console.log('Your to-do list:');
    toDos.forEach((todo, index) => {
        console.log(`${index + 1}. ${todo}`);
    });
}

function makeToDoList(count) {
    console.log('To-Do application started.');
    for (let i = 0; i < count; i++) {
        addTodo(i + 1);
    }
    displayToDos();
}

makeToDoList(10);