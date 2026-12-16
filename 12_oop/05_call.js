/*
JavaScript mein agar function1 ke andar function2 defined hai, aur this ka use function2 ke andar kiya gaya hai, toh this kis context ko represent karega

yee depend karta hai ki function2 ko kaise call kiya gaya hai.

Let's understand with examples.
1. Normal function ke andar normal function

const user = {
    username: "Ankit",

    function1: function() {

        function function2() {
            console.log(this);
        }

        function2();
    }
};

user.function1();

Output (in strict mode):
undefined

output in browser
window{}

Why?
1. user.function1() is called using the user object.
2. So, function1 ke andar this = user.
3. But function2() is called normally, without any object.
4. Therefore, function2 ka this = undefined in strict mode.
Important: Normal nested function automatically apne parent function ka this inherit nahi karta.


2. Arrow function ke andar this

const user = {
    username: "Ankit",

    function1: function() {

        const function2 = () => {
            console.log(this);
        }

        function2();
    }
};

user.function1();

Output
{ username: "Ankit", function1: function }


Why?

Arrow function apna khud ka this nahi banata.

Instead, it takes this from its surrounding (parent lexical) scope.
- function1 ka this = user.
- function2 arrow function hai.
- Therefore, function2 ka this bhi user hoga.

Another difference b/w normal this function and arrow function

*/

//     *********************************************
/*

call() method in JavaScript
The call() method is used to call a function and explicitly set the value of this inside that function.

In simple words:
- call() allows us to call a function.
- We can decide what this should refer to.
- We can also pass arguments to the function.

Let's understand it step by step.
1. First, understand the problem
Suppose we have two objects:

const user1 = {
    username: "Ankit",
    age: 21
};

const user2 = {
    username: "Rahul",
    age: 22
};
Now, we create a function:

function printDetails() {
    console.log(this.username);
}

If we call:
printDetails();

What will happen?

The function is called normally, so in strict mode this will be undefined.

But what if we want to use printDetails() for both objects?

We can use call().

Basic syntax of call() :

functionName.call(thisValue, arg1, arg2, ...);

Here:
- functionName: The function we want to call.
- thisValue: The object that this should refer to.
- arg1, arg2: Arguments passed to the function.

 Example of call()

const user1 = {
    username: "Ankit",
    age: 21
};

const user2 = {
    username: "Rahul",
    age: 22
};

function printDetails() {
    console.log(this.username);
}

printDetails.call(user1);
printDetails.call(user2);

Output:
        Ankit
        Rahul

When we write:
printDetails.call(user1);

JavaScript internally executes printDetails() with this referring to user1.

becomes:
user1.username

*/



/*

Passing arguments using call()
Now let's understand an important use of call().

Suppose we have two objects:

const user1 = {
    username: "Ankit"
};

const user2 = {
    username: "Rahul"
};

We have a function:
function greet(city, country) {
    console.log(`Hello ${this.username}`);
    console.log(`City: ${city}`);
    console.log(`Country: ${country}`);
}

Now call it:
greet.call(user1, "Darbhanga", "India");

Output:
Hello Ankit
City: Darbhanga
Country: India


Let's understand the execution:
greet.call(user1, "Darbhanga", "India");


Part	        Meaning
greet	        Function to execute
user1	        Value of this
"Darbhanga"   	First argument
"India" 	    Second argument

Notice that the first argument of call() is always the object (or value) we want this to refer to.

The remaining arguments are passed to the actual function.
____________________________________________________

Another Most important use of call(): Function borrowing

One of the most useful applications of call() is function borrowing.

Function borrowing means using a function belonging to one object with another object.

Example:
const user1 = {
    username: "Ankit",
    age: 21,

    printDetails: function(city) {
        console.log(this.username);
        console.log(this.age);
        console.log(city);
    }
};

const user2 = {
    username: "Rahul",
    age: 22
};


Here, user2 doesn't have its own printDetails() method.

But we can borrow the method from user1.
user1.printDetails.call(user2, "Patna");


Output:
Rahul
22
Patna


How?
1. printDetails() belongs to user1.
2. We use call() to execute it.
3. We pass user2 as the first argument.
4. Therefore, inside printDetails(), this refers to user2.
Remember
We borrowed the function, not the object.


Difference between call(), apply() and bind()
These three methods are closely related.

All three can set the value of this, but their working is different.



*/