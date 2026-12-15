/*  code execution

console.log("Start");

setTimeout(() => {
    console.log("Inside setTimeout");
}, 0);

fetch("https://jsonplaceholder.typicode.com/users")
.then(() => {
    console.log("Inside fetch");
});

console.log("End");

You might expect this output:
                        Start
                        Inside setTimeout
                        End
                        Inside fetch

But the actual output will generally be:

Start
End
Inside fetch
Inside setTimeout

Here, we assume the fetch request completes before the timer callback becomes eligible to run.

Why does this happen? 
Because fetch() and setTimeout() callbacks follow different queues.

***************************************************

There are five important components:
Component	                Work
Call Stack	            Executes synchronous JavaScript
Web APIs        	    Handles browser-provided asynchronous operations
Microtask Queue        	Stores Promise callbacks (.then, .catch, etc.)
Task Queue	        Stores callbacks like setTimeout()
Event Loop	            Coordinates moving callbacks into the Call Stack

One important thing: fetch() itself does not directly go into the Microtask Queue.
 Its network request is handled asynchronously, and its Promise reactions (like .then()) go into the Microtask Queue when they become ready.

*****************************************************

 Let's execute our code step by step

Step 1: First console.log()

- console.log() enters the Call Stack.
- Executes immediately.
- Prints Start.
- Gets removed from the Call Stack.

Step 2: setTimeout() executes

What happens?
1. setTimeout() is encountered.
2. Browser timer API handles the timer.
3. JavaScript does not wait for the timer.
4. The remaining synchronous code continues.

After the timer expires, its callback becomes eligible for the Task Queue.

Step 3: fetch() executes

This is where things get interesting.
1. fetch() starts a network request.
2. Browser handles the network operation.
3. JavaScript doesn't wait for the response.
4. The synchronous code continues.
5. When the network request succeeds, the fetch Promise gets fulfilled.
6. Its .then() callback is scheduled in the Microtask Queue.Abhi schedule hua hai execute nhi

Note:  fetch() ka alag queue bana which is called Microtask queue , which is of higher priority.

Step 4: Last console.log()
This is synchronous code, so it executes immediately.

Output so far:
Start
End

Step 5: Event Loop checks the queues

Now the Event Loop follows this rule:
1. Check whether the Call Stack is empty.
2. Execute all available Microtasks.
3. Once Microtasks are empty, take the next Task Queue callback.
4. Execute it.

--> because sara kuch execute ho gya hai => dono console executed as per the code , so call stack isempty

--> Abb Microtask queue mein jitna bhi task sara execute hoga  (abhi tohh ek hi hai , 1 fetch())

--> Once Microtasks are empty, take the next Task Queue callback(setTimeout wala).

***************************************************

NOTE:  Aisa jaruri nhi hai kii fetch hamesha phle hi execute hoga, if incase fetch ka resopnse time lega or usse phle agr setTimeout ka time katham ho jayega then wo bhi execute ho jyega


This is the important correction: Fetch does not always execute before setTimeout. Microtasks have priority over tasks, but fetch's network completion time is unpredictable.

Example: 

console.log("1. Start");

setTimeout(() => {
    console.log("2. setTimeout");
}, 0);

fetch("https://jsonplaceholder.typicode.com/users")
.then(() => {
    console.log("3. Fetch");
});

Promise.resolve().then(() => {
    console.log("4. Promise");
});

console.log("5. End");

Expected order, assuming the fetch response takes longer than the synchronous code:

1. Start
5. End
4. Promise
2. setTimeout
3. Fetch

Why?
- Start and End are synchronous.
- Promise.resolve().then() creates an immediately fulfilled Promise, so its callback enters the Microtask Queue.
- The timer callback enters the Task Queue after its timer expires.
- The fetch callback enters the Microtask Queue only after the response arrives.
Here, fetch may come after setTimeout because the network request takes longer!


After this watch chai aur code lecture no. 41
last 10 min approx how fetch works internally.

*/