/*
     Note: About finally() method in promise.

     .finally() is a built-in method of the Promise object. It is called a default method because JavaScript already provides it through Promise.prototype.

Ex:  
    const promise = new Promise((resolve, reject) => {
        resolve("Data received");
    });

    promise
        .then((data) => {
            console.log(data);
        })
        .catch((error) => {
            console.log(error);
        })
        .finally(() => {
            console.log("Promise execution completed");
        });

==>  Aab chahe promise fulfilled ho ya rejected, finally() method hamesha execute hoga. 
Arr nhi bhi lagaoge finally() method, toh bhi promise ka execution complete hoga. But agar finally() method lagaya hai, toh finally() method ke andar likha hua code execute hoga.

NOTE:  .finally() execute in both success and failure

*/

// **************************************************

/*
           async & await

 Async and await are modern JavaScript features that make working with asynchronous operations easier and cleaner.

The most important thing to understand is:
Async and await are built on top of Promises. They do not replace Promises. They provide another way to handle Promises.

Q). First, why do we need async and await?
Suppose you want to fetch data from an API.

            const promise = fetch("https://api.github.com/users/hiteshchoudhary");

            promise.then((response) => {
                return response.json();
            })
            .then((data) => {
                console.log(data);
            })
            .catch((error) => {
                console.log(error);
            });

            Here, we are using Promise chaining.

Imagine you have many asynchronous operations. You may end up writing multiple .then() methods, making the code harder to read.

Async and await make this code look more like normal, step-by-step JavaScript.

What is async?
async is a keyword used before a function to make that function return a Promise.

Syntax:
        async function functionName() {
            // code
        }

  Abhi sirf async fun bana , call krne ke liye same as function =>  functionName()


 async  and await is a keyword 

Example:  
            async function hello() {
    return "Hello World";
}

console.log(hello());  // function is called in console

output :   Promise { 'Hello World' }

Note:  aynsc returned a promise 

Why does it return a Promise instead of a normal string?

Because whenever you use async before a function, JavaScript automatically wraps its returned value inside a fulfilled Promise.

one:  
        async function hello() {
            return "Hello";
        }

two:  
        function hello() {
            return Promise.resolve("Hello");
        }

these two above are conceptually equivalent:

Important: Even if you return a number, string, object, or nothing from an async function, the function always returns a Promise.

----------------------------------------------------

How to consume async function

const promiseOne = new Promise(function(reolve,reject){
})
promiseOne.then() ==> yaha pr normal promise ko consume krne ke liye .then() or .catch() or .finally(). use krte hai 
But for function ko consume krne ke liye => promiseOne().then()  --> parenthesis bhi aayega

Example:  
    async function add() {
        return 10 + 20;
    }

    add().then((result) => { // not add.then(), parenthesis bhi lagaya gya hai
        console.log(result);
    });

    output:  30
Notice that we used .then() because add() returns a Promise.

****************************************************

What is await?
await is a keyword that tells JavaScript to wait for a Promise to settle before continuing the execution of that async function.

syntax:  const result = await promise;

Example:  
       const promiseOne = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise resolved");
        console.log("Ankit");
    }, 2000);

    console.log("Hello-1");
});

async function consumePromise() {
    console.log("Anand");

    const response = await promiseOne;

    console.log(1);
    console.log(response);
    console.log(2);
}
console.log("Hello-2")
consumePromise();
console.log("Hello-3")


Output:  
        Hello-1
        Hello-2
        Anand
        Hello-3
        Ankit
        1
        response resolved
        2




How does this code work?

Step 1: Promise creation
The Promise constructor executes its executor function immediately.
Remember: The Promise executor is synchronous.

Step 2: setTimeout is registered
       - Timer is registered.
        - Its callback will execute after approximately 2 seconds.
        - JavaScript does not wait here.
        - It moves to the next statement.

Step 3: Hello-1 is printed
        This statement is inside the Promise executor but outside the setTimeout callback.
        Therefore, it executes immediately. 

 At this point, Promise is still pending.

Step 4: Hello-2 is printed
JavaScript exits the Promise executor and continues executing the global code.

Step 5: consumePromise() is called
        Now JavaScript enters the async function.
        First statement:
        console.log("Anand");

 output:Hello-1
        Hello-2
        Anand

Step 6: Execution reaches await
       The Promise is still pending. (abhi 2sec hua nhi hai)
        Therefore:
        - consumePromise() gets suspended at await.
        - The remaining statements inside this function do not execute yet.
        - JavaScript returns to the global execution context.

Step 7: Hello-2 is printed
        Because await does not block the entire JavaScript program. It only suspends the current async function.
        Therefore, JavaScript continues executing the remaining global code.

Step 8: After approximately 2 seconds
        The timer callback executes:
        resolve("Promise resolved");
        The Promise becomes fulfilled.
        Its resolved value is "Promise resolved".
       The async function's continuation is scheduled as a microtask.

Step 9: Async function resumes
        Now the microtask queue executes the continuation of your async function.

The resolved value is assigned to response.
Then:
console.log(1);
console.log(response);
console.log(2);
---------------------------------------------------

Very important: await does not block the entire JavaScript program.
 It pauses only the execution of the surrounding async function. Other JavaScript work can continue.

************************************************

What happens when a Promise is rejected?
So far, we have seen await with successful Promises.

But what happens when the Promise is rejected?
Example:
        const promiseOne = new Promise((resolve, reject) => {
            setTimeout(() => {
                reject("Something went wrong");
            }, 2000);
        });

        async function consumePromise() {
            const response = await promiseOne;
            console.log(response);
        }

        consumePromise();

Here, the Promise gets rejected.
The important thing is:
When a Promise is rejected, await throws the rejection reason as an error inside the async function.
Therefore, console.log(response) will not execute.

If you don't handle this error, the async function's returned Promise will also be rejected.

************************************************

How to handle errors using try...catch with async and await?
We use try...catch to handle errors without stopping the entire execution of our program.









































   const promiseFive = new Promise(function(resolve,reject){
        setTimeout(() => {
          let error = true;
          if(!error){
          resolve({username:"JavaScript", password:"1234"})
          }
          else{
           reject("Error: JS went wrong")
          }
        }, 1000);
     })
*/

/*

*/