/*
const promise = new Promise((resolve, reject) => { } --> 1st method to make a promise and store in a variable

method-2   Directly create a promise without storing in a variable

new Promise((resolve, reject) => { }   => arrow function is used 

new Promise(function(resolve, reject) { }  => normal function is used, we can use either of the two methods or function to create a promise.


new promise (function(resolve,reject){
setTimeout(() => {
console.log("Async task 2 is completed")
resolve()
}, 1000)
}).then (() => {
    console.log("Promise 2 is consumed")
})

*/

/*

const promiseTwo = new promise(() => {
    setTimeout(() => {
        console.log("Greeting")
        resolve("Hello Ankit")
        },1000)
})

promiseTwo.then((message) => {  // message is the argument passed to the .then() method, which is the value passed to the resolve() function inside the promise.
    console.log("Message is: " + message)
})
    #output:  
        Greeting
        Message is: Hello Ankit

resolve() is called with a message "Hello Ankit" and this message is passed to the .then() method as an argument.
But how did "Hello Ankit" reach the .then() callback?

 Understand the flow:
Step 1: Promise is created
Step 2: resolve() is called  -> Promise becomes fulfilled
Step 3: Promise stores the value
Step 4: .then() receives the value

if resolve(100) is called

Here is what happens:
1. resolve(100) fulfills the Promise with the value 100.
2. The Promise internally remembers that value.
3. .then() registers a callback function.
4. When the Promise is fulfilled, JavaScript schedules that callback.
5. JavaScript automatically passes the fulfilled value as the first argument to the callback.

*/

//**************************************************

/*
  NOTE:  Max time object is passed in the resolve()

  const promiseThree = new promise(() => {
    setTimeout(() => {
        resolve({username: "Ankit", age: 25,email:"ankit@example.com"})
        },1000)
})

promiseThree.then((user) => {
    console.log(user)
    })

    output:  {username: "Ankit", age: 25,email:"ankit@example.com"}

    it means hmm jo bhi parameters hum resolve() ke andar pass karenge, wo hi .then() ke andar argument ke roop me pass hoga.
*/

/*
        1. .then() method
The .then() method is used to handle a successfully resolved Promise.

Whenever a Promise is fulfilled (when resolve() is called), the callback inside .then() executes.


2. .catch() method
The .catch() method is used to handle a rejected Promise.

Whenever reject() is called, the callback inside .catch() executes.

Syntax:
        promise.catch(function(error) {
            // Handle error
        });

   note: jaise promise.then() method ka use resolve() ke liye hota hai, waise hi promise.catch() method ka use reject() ke liye hota hai.

   Example:  
        const promiseOne = new Promise((resolve, reject) => {
            let success = true;
            if (success) {
                resolve("Data received successfully");
            } else {
                reject("Something went wrong");
            }
        });

        promiseOne
            .then((message) => {
                console.log("THEN:", message);
            })
            .catch((error) => {
                console.log("CATCH:", error);
            })
            
****************************************************

Check if we return from the .then() method


 const promiseFour = new Promise((resolve, reject) => {
    settimeout(() => {
       let error = false;
       if(!error){
       resolve({username:"Ankit", password:"1234"})
       }
       else{
        reject("Error: Something went wrong")
       }
    },2000)
  })

 const username = promiseFour.then((user) =>{ we know user represents the object passed in the resolve() method
    console.log(user)  --> 1st console
    // to get the username
     return user.username 
    })

  console.log(username)  ->2nd console --> kyy yee username ko access kr paayega 

# output: 
{username:"Ankit", password:"1234"}  --> 1st console output
Error:Something went wrong  --> 2nd console output

Expected output was Ankit. It means that we can not directly access the properties of the object passed in the resolve() method.

##.  To access the properties of the object passed in the resolve() method, we need to use another .then() method.  ==>chaining .then()

       What is Promise chaining?
Promise chaining means connecting multiple .then() methods one after another.

We use it when we want to perform multiple asynchronous operations in a particular sequence.

Example: 
    const promiseOne = new Promise(function(resolve, reject) {
        resolve(10);
    });

    promiseOne
    .then(function(result) {
        console.log(result);
        return result + 10;
    })
    .then(function(result) {
        console.log(result);
        return result + 10;
    })
    .then(function(result) {
        console.log(result);
    });

output: 10
        20
        30

   How does chaining work internally?

Step-by-step execution:

Promise
resolve(10)
Promise fulfilled with value 10
    |
First .then()
Receives 10
return result + 10
20
       |
Second .then()
Receives 20
return result + 10
30
       |
Third .then()
Receives 30
console.log(result)

VVI NOTE:
The most important concept is:
Whatever you return from one .then() becomes the resolved value received by the next .then(). ==> very imp baat while connecting the data base yee saab kaam aayega.....


Why do we need to use return?
Because when you don't explicitly return anything from a callback, JavaScript automatically returns undefined.

Therefore:
- With return: next .then() receives 10.
- Without return: next .then() receives undefined.

*/

// ************************************************

/*
     Callback Hell
Callback hell is a situation where we have multiple nested callbacks, making the code difficult to read and maintain.

Example of callback hell:

promiseOne(function(result) {
    promiseTwo(function(result) {
        promiseThree(function(result) {
            promiseFour(function(result) {
                // and so on...
            });
        });
    });
});

To avoid callback hell, we can use Promise chaining. 

*/

 