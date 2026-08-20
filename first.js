class Node {
    constructor() {
        this.name = 'First';
    }

}

// @leet 33 – Search in Rotated Sorted Array
// Category: searching-sorting
// Language: JavaScript (Node.js)

/**
 * Write your solution below. Export the function for testing.
 * Replace the default implementation.
 */
let arr = [12, 2, 3, 3, 42, 3, 4];

<<<<<<< HEAD
export function solve(input) {
    if (!input || input.length === 0) {
        return "enter the value first";
    }
    for (let i = 1; i < arr.length; i++) {
        if (input == arr[i]) {
            return i;
        }
    }

    // TODO: implement
    return null;
}
let ass = solve(42);
console.log(ass);

// --- simple manual run ---
if (import.meta.url === `file://${process.argv[1]}`) {
    // Add manual tests here
    console.log("Run your samples here. Example:");
    console.log("solve()", solve());
}
=======
//This example for centralized system
//Here, one function processRequest() handles everything.

function processRequest(type ,a,b){
    if(type == "add"){
        return a+b;
    }else if(type == "sub"){
        return a-b;
    }else if(type == "mul"){
        return a*b;
    }else if(type == "div"){
        return a/b;
    }else{
        return "Invalid Operation";
    }
}

const ans = processRequest("div", 5, 6);
console.log(ans);

//2. Decentralized Coding
//In decentralized coding, different modules/functions handle different responsibilities.

function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

console.log(sum(10, 5));       // 15
console.log(multiply(10, 5));  // 50
>>>>>>> 1d95418 (Descibing centralized and decentralized example)
