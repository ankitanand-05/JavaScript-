 /*
 
 Getters and Setters are special methods that allow us to get (read) and set (modify) the properties of an object.

1. First understand the problem
Suppose we have an object:
const user = {
    username: "Ankit",
    password: "12345"
}

console.log(user.username); // Ankit

user.username = "Rahul";

console.log(user.username); // Rahul


Here:
- user.username → We are accessing the property.
- user.username = "Rahul" → We are modifying the property.
But what if we want to execute some logic whenever someone accesses or modifies a property?

This is where Getter and Setter come into the picture.

Another example : If someone try to access the password then in place of giving the password, we will give some message like password can't be accessed or give encrypted password.
For this getter and setter is used. 


What is Getter?
A Getter is a special method that allows us to access a property like a normal property, but internally it executes a function.

In simple words:
- get is used to retrieve a value.
- It behaves like a property, not like a normal function call.

Syntax
const user = {
    username: "Ankit",

    get getUsername() {
        return this.username;
    }
}

console.log(user.getUsername);

Output:
Ankit

Notice something important:
user.getUsername

We didn't write:
user.getUsername()  // although it isa method

Why?

Because getter is accessed like a normal property, even though internally it executes a function.


What is Setter?
A Setter is a special method that allows us to modify a property.

In simple words:
- set is used to assign or update a value.
- It executes automatically when we assign a value to that property.

Example:  
        const user = {
    username: "Ankit",

    set setUsername(value) {
        this.username = value;
    }
}

user.setUsername = "Rahul";

console.log(user.username);

Output:
Rahul

Notice:
user.setUsername = "Rahul";


We didn't call it like a function.

We simply assigned a value, and the setter executed automatically.

*****************************************************

Real Example:


const user {
   constructor(email,password)
    this.email = email,
    this.password = password

  } 

  get getPassword(){
   return this.password.toUpperCase();
  }

   set setPassword(){
    return this.password = value
   }

   const Ankit = new user("ankit@123", "amp")
   console.log(Ankit.setPassword)

// It will give error

Because yaha pr constructor bhi password mein value assign krega and setter bhi password mein value assign krega . Which will give the error

Since we want kii hmm jo value password mein de wo toh actual mein rhe but agr koi or password maage toh usse kuch or password de for safety, For that haame password set krna hoga .... so use setter 

And we will change the variable name , hmm this.password use nhi krnge , because of above error.

Therefore we will make another variable like _password  (underscore laga diye) uss mein password ko change kr dnge like upper case kr dena , kuch or add kr dena etc....


get getPassword(){
    return this._password = `${this.password}.toUpperCase` ;
}

Therefore if someone want to get the password , he will not get the actual value 

we have to change the variable in setter 

set setPassword(value){
    this._password = value
}

Note:  we have change the  password value only in getter not in setter, hmm change kr skte hai but we want to be remain same . Because we want kii jaab koi get krna chahe then usse different password mile, so we have only changed in get not in set. 





 */

class User {
   constructor(email,password) {
    this.email = email;
    this._password = password

  } 

  get getPassword(){
   return this._password.toUpperCase();
  }

   set setPassword(value){
    return this._password = value
   }
}
   const Ankit = new User("ankit@123", "amp")
   Ankit.setPassword = "Anand"

   // we have set the password now to get the password
   console.log(Ankit.getPassword) // ANAND
