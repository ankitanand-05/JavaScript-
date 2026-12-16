   /*
   n JavaScript, extends and super are used in Inheritance.
- extends → Allows one class to inherit properties and methods from another class.
- super → Allows a child class to access the parent class's constructor and methods.
   
   */
   
// Suppose we have a parent class called User.
   class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}
// Now suppose we want to create another class called Teacher.

// A teacher is also a user. So instead of writing the same properties and methods again, we can inherit them.

class Teacher extends User{
    constructor(username, email, password){
        super(username)  // 
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.addCourse() 

// output: A new course was added by chai

console.log(chai instanceof Teacher); // true
console.log(chai instanceof User); // true
// because inherited hai 