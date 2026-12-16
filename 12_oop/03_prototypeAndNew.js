/*.   PROTOTYPE

Prototype = JavaScript ka mechanism jiske through ek object doosre object ke properties aur methods ko use kar sakta hai.

basic meaning
Prototype is an object in JavaScript from which another object can get properties and methods.

In simple words:

Prototype ek aisa object hai jiske methods aur properties ko doosra object use kar sakta hai.

Example:
    const user = {
    name: "Ankit",
    age: 21
};

console.log(user.name);
console.log(user.age);

output:   Ankit
          21

let's try something interesting.
const user = {
    name: "Ankit",
    age: 21
};

console.log(user.toString());

output:  [object Object]

Question:

We never created the toString() method inside our user object. Then how can we use it?

Because JavaScript objects inherit some methods from their prototype.

Yaani toString() method humne khud nahi banaya, phir bhi hum use kar paa rahe hain because it is available through the prototype chain.

*/

/*

Where does this prototype come from?
Every normal JavaScript object has an internal link to another object called its Prototype.


const user = {
    usename: "Ankit",
    age : 21,
    email: "ankit@123"
}
console.log(user)  // not here in browser console

output: 
{user: 'ankit', age: 21}
age: 21
user: "ankit"
[[Prototype]]: Object   => yee ek prototype bhi aata hai 

Assume prototype as the parent 

means jaise haamne upper  user.toString() kiya tha ,
although we have not declared toString in our user object , but it give the output. Because js inherited it from prototype(say parent)

Simillarly, agr uss prototype(say parent) mein bhi nhi milta then wo fir se ek or prototype(say grandparent) se inheritate krta 

And so on continuously jaab taak null na mil jye.

            Prototype connection:

            user object
            name: "Ankit"
            age: 21
                |
            Prototype link

            Object.prototype
            toString()
            hasOwnProperty()
            valueOf()
              |
            null
           ( No more prototype)

           This is how JavaScript finds methods that are not directly present inside an object.

*/

/*

What is Prototype Chain?
Prototype chain means JavaScript searches for a property or method in multiple connected objects.

How does JavaScript execute this?
1. JavaScript first searches for toString() inside the user object.
2. It doesn't find it.
3. Then it searches inside user's prototype.
4. It finds toString() inside Object.prototype.
5. Finally, it executes that method.
This process is called Prototype Chain

Agar kisi object mein koi property ya method nahi milta, toh JavaScript uske prototype mein search karta hai. Agar wahan bhi nahi milta, toh next prototype mein search karta hai.

____________________________________________________

How to check the prototype?
We can use Object.getPrototypeOf().

const user = {
    name: "Ankit"
};

console.log(Object.getPrototypeOf(user));

It gives you the prototype object of user.

You can also use:
console.log(user.__proto__);

refer Object.getPrototypeOf() in modern JavaScript.

*/


/*

How to add our own method to the prototype of an object
we know function is also an object.

syntax to add own method to a constructor's prototype

ConstructorName.prototype.methodName = function() {
    // Your code
};

_________________________________________________

// createUser() -> function(constructor)

function createUser(username, score){
this.username = username
this.score = score
}

// add increment method
createUser.prototype.increment = function(){
score++
} 

// yaha kiske score ko increase krna hai nhi bata rha , so for that use this.score++

// we can add multiple methods like increment

createUser.prototype.printMe = function(){
console.log(`Price is ${this.score} `)}

createUser.prototype.increment = function(){
this.score++
}

const chai = createUser("chai", 25)
const tea = createUser("tea", 30)

Without using new:
What happens?
- createUser() is called like a normal function.
- No new object is created.)because new is not used)
- this does not refer to a newly created object.
- The function doesn't return anything, so chai becomes undefined.


Using new keyword

const chai = new createUser("chai", 25)
const tea = new createUser("tea", 30)

Now JavaScript creates a new object for us.

__________________________________________________

What exactly happens internally when we use new?
Whenever you use new, JavaScript performs four important operations.
Working of new keyword
1. Creates a new empty object
   JavaScript creates a fresh object.

2.Connects prototype
The new object's internal prototype is connected to the constructor's .prototype.
obj.__proto__ = createUser.prototype;

3.Sets this to the new object
Now, inside the constructor, this refers to that newly created object.

4.Returns the new object
The object is automatically returned (unless the constructor explicitly returns another object).



*/

function createUser(username, score){
this.username = username
this.score = score
}

// add increment method
createUser.prototype.increment = function(){
score++
}

const chai = new createUser("chai", 25)
console.log(chai)