#Centralized vs Decentralized Systems
##Centralized System

A centralized system is a system where the main control and decision-making are handled by one central function, module, or authority.

###Coding Example
function processRequest(type, a, b) {
  if (type === "sum") {
    return a + b;
  }


  if (type === "multiply") {
    return a * b;
  }


  if (type === "subtract") {
    return a - b;
  }
}


console.log(processRequest("sum", 10, 5));      // 15
console.log(processRequest("multiply", 10, 5)); // 50

Here, processRequest() controls all operations.

Advantages:

Simple to understand
Easy to manage initially
Centralized control

Disadvantages:

Can become large and complex
A problem in the central component can affect the whole system
Harder to maintain as the application grows
Decentralized System

A decentralized system distributes responsibilities among different functions, modules, or services.

Coding Example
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
console.log(subtract(10, 5));  // 5

Here, each function handles one specific responsibility.

Advantages:

Easier to maintain
Better separation of responsibilities
Easier to test individual components
Suitable for large applications

Disadvantages:

More components to manage
Can be more complex to design
Communication between components may be required
Difference
Centralized	Decentralized
One main controller	Multiple components
Logic is concentrated	Logic is distributed
Simpler initially	Better for larger systems
Can become a bottleneck	Responsibilities are separated
Example: One processRequest()	Example: Separate sum(), multiply(), subtract()
In Simple Words

Centralized: One place controls everything.
Decentralized: Different places handle different responsibilities.