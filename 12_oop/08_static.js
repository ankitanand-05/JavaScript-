/*

static is a keyword used inside a class to create properties and methods that belong to the class itself, NOT to its objects (instances).

Without static keyword
First, consider this example:

class User {
    constructor(username) {
        this.username = username;
    }

    greet() {
        return `Hello ${this.username}`;
    }
}

const user1 = new User("Ankit");
const user2 = new User("Rahul");

console.log(user1.greet()); // Hello Ankit
console.log(user2.greet()); // Hello Rahul

Here:
- greet() is a normal method.
- It belongs to the prototype of the class.
- Objects created from the class can access it.

___________________________________________________

With static keyword

class User {
    constructor(username) {
        this.username = username;
    }

    static greet() {
        return "Hello everyone";
    }
}

const user1 = new User("Ankit");
const user2 = new User("Rahul");

console.log(User.greet());  // Hello everyone

console.log(user1.greet()); // ERROR

Why?
Because greet() is a static method.
Static method belongs to the class, not to the objects created from that class.



*/