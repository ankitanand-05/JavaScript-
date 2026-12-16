// ES6

// code 1
function User(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password
}

User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
User.prototype.changeUsername = function(){
    return `${this.username.toUpperCase()}`
}


const tea = new User("tea", "tea@gmail.com", "123")

console.log(tea.encryptPassword());
console.log(tea.changeUsername());

 /*. In code 1

Code 1: Constructor function + Prototype.

Here, User is a normal JavaScript function, but we intend to use it as a constructor.

It accepts three parameters:

When we call this function using the new keyword, this refers to the newly created object.

What is User.prototype?

Every normal JavaScript function has a prototype property (when used as a constructor).

We can add our own methods to it.

Means we are adding a method named encryptPassword & changeUsername to the prototype of User.

What does new do?

When you use new, 
 Creates a new empty object.

 */




// code 2

class User {
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password
    }

    encryptPassword(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }

}

const chai = new User("chai", "chai@gmail.com", "123")

console.log(chai.encryptPassword());
console.log(chai.changeUsername());

/*
This is a modern and cleaner way of writing constructor functions and prototype methods.

We are creating a class named User.

Think of a class as a blueprint.

It describes what properties and methods objects created from it will have.

The constructor() method runs automatically whenever we create an object using new.

const chai = new User("chai", "chai@gmail.com", "123");

This automatically calls:
constructor("chai", "chai@gmail.com", "123")

And creates an object:
chai = {
    username: "chai",
    email: "chai@gmail.com",
    password: "123"
}

Notice something!

We didn't write:
User.prototype.encryptPassword = function(){}

Instead, we directly wrote the methods inside the class.

But internally, these methods are placed on:
User.prototype

That means they are shared through the prototype chain, just like Code 1.

const chai = new User("chai", "chai@gmail.com", "123");


Here, JavaScript:
 Creates a new object.









*/