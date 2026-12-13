/*
    Synchronous and Asynchronous are two important concepts in JavaScript. They explain how JavaScript executes code and handles tasks that take time.

    Synchronous JavaScript (Sync)
Definition: Synchronous JavaScript executes code line by line. Each statement must finish executing before the next statement starts.
Ex: 
   console.log("Task 1");
console.log("Task 2");
console.log("Task 3");

 How can you make sync blocking:
    By using loop 
    console.log("Start");

let sum = 0;
for (let i = 0; i < 1000000000; i++) {
    sum += i;
}
console.log("Calculation completed");
console.log("End");

The loop takes time to complete.
JavaScript cannot move to the next statement until the loop finishes.
Important
 This is called blocking behavior because the execution of the following code has to wait.

     
        Asynchronous JavaScript (Async)
Definition: Asynchronous JavaScript allows time-consuming operations to be handled without blocking the execution of other JavaScript code.

In simple words: Start a task, let it complete in the background, and continue executing other code.

For example:
- Fetching data from an API.
- Reading files.
- Setting timers.
- Making network requests.
- Database operations.

Example:  
        console.log("Start");

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("End");

#output: Start
         End
         Hello after 2 seconds  

    Fetch API is a built-in JavaScript feature used to make HTTP requests and communicate with servers.


*/