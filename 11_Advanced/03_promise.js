
/*  PROMISE

A Promise in JavaScript is an object that represents the eventual completion or failure of an asynchronous operation.

In simple words:
A Promise is used to handle an operation that will give us a result in the future, either successfully or with an error.

when JavaScript requests data from an API, the response doesn't arrive immediately. A Promise represents the result that we will receive later.

Three states of a Promise
        State.       	Meaning
    1. Pending     	Waiting for result
    2.Fulfilled   	Operation successful
    3.Rejected    	Operation failed

 Important: Once a Promise becomes fulfilled or rejected, its state cannot change again. We call it a settled Promise.

*****************************************************

How to create a Promise?
JavaScript provides a Promise constructor.

Syntax:
        const promise_name = new Promise(function(resolve, reject) {
        // asynchronous operation like fetching data from an API, Database call, etc.
         });
Example: 
 const promiseOne = new Promise(function(resolve, reject) {
    setTimeout(() => {
        console.log("Async task is completed");
        
    }, 2000);

-----------------------------------------------------

Consume the promise => use the promise that is created.

what is this resolve and reject?
- resolve is a function that is called when the asynchronous operation is successful. It indicates that the Promise has been fulfilled.
- reject is a function that is called when the asynchronous operation fails. It indicates that the Promise has been rejected.

promiseOne.then(function() {
console.log("Promise is consumed");
}
 
what is .then()?
- .then() is a method that is used to handle the result of a fulfilled Promise.
- It takes a callback function as an argument, which will be executed when the Promise is fulfilled.

---------------------------------------------------

const promiseOne = new Promise(function(resolve, reject) {
    setTimeout(() => {
        console.log("Async task is completed");
        
    }, 2000);

promiseOne.then(function() {
console.log("Promise is consumed");
}
 
#output: 
Async task is completed
Promise is consumed --> yee nhi aayega , reason is below

resolve() or reject() inside a Promise, the Promise will remain in the Pending state forever, even if the asynchronous task is completed.
Let's understand why.
What will happen when this code executes?
1. Promise is created
   Initially, its state is Pending.
2. setTimeout starts
   JavaScript schedules the callback to execute after 2 seconds.
3. After 2 seconds
   The message gets printed:

   What about .then()?
 The .then() callback does not execute because the Promise was never resolved.

Why doesn't .then() execute?
Remember these three Promise states:

State	          Meaning
Pending	        Waiting for a result
Fulfilled	    Promise successfully completed
Rejected	    Promise failed

The important thing to understand is:
- resolve() changes the Promise from Pending to Fulfilled.
- reject() changes the Promise from Pending to Rejected.
- .then() executes when the Promise is Fulfilled.

Therefore to consume the Promise, we need to call resolve() inside the Promise constructor after the asynchronous task is completed.

const promiseOne = new Promise(function(resolve, reject) {
    setTimeout(() => {
        console.log("Async task is completed");
        resolve(); // Resolve the Promise after the asynchronous task is completed
    }, 2000);

    promiseOne.then(function() {
console.log("Promise is consumed");
}
 
#output:
        Async task is completed
        Promise is consumed   --> both will be printed now because we have called resolve() after the asynchronous task is completed.


    Detailed Explanation of the Code:

                Promise created
                Pending
                    |
                After 2 seconds
                    |
                resolve() called
                Fulfilled
                    |
                .then() executes
                    |    
                Promise is consumed

One important point to remember
resolve() is not responsible for completing your asynchronous operation.

Your setTimeout() completes after 2 seconds independently.

resolve() simply informs the Promise that the operation has succeeded.


*/

/*.    History of Promises in JavaScript

Before Promises, JavaScript developers used callbacks to handle asynchronous operations.

A callback is a function that is passed as an argument to another function and is executed after the completion of that function.

For example, suppose you want to:
1. Download data from a server.
2. Process that data.
3. Display the result.

ex: 
    function getData(callback) {
        setTimeout(() => {
            console.log("Data received");
            callback();
        }, 2000);
    }

    getData(function() {
        console.log("Process data");
    });

    Here, callback is a function passed as an argument to another function.

Problems with callbacks:
- Callback nesting could become very deep.
- Code became difficult to read.
- Error handling became complicated.
- Managing multiple asynchronous operations was difficult.
This problem was commonly called Callback Hell.

when one callback is inside another callback.

It make code difficult to maintain.

What happened next?

Developers wanted a better way to manage asynchronous operations.

Before JavaScript introduced native Promises, developers created external libraries to solve this problem.

Two important libraries were:
1.Q Library

An early JavaScript Promise library that helped developers manage asynchronous operations using Promise-based code.

2. Bluebird Library
A popular JavaScript Promise library that provided additional features and performance optimizations for working with Promises.

These libraries helped developers write cleaner and more manageable code for handling asynchronous operations.

Eventually, JavaScript introduced native Promises in ES6 (ECMAScript 2015), which became a standard feature of the language.
*/