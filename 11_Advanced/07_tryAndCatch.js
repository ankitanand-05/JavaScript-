/*
 What is try...catch?
Suppose you are writing a JavaScript program, and suddenly an error occurs.

Normally, when an error occurs, JavaScript stops executing the remaining code in that execution path.

But sometimes we don't want our program to stop unexpectedly.

We want to:
- Detect the error.
- Handle the error.
- Display a meaningful message.
- Continue executing the remaining code where possible.
This is where try...catch comes in.

try...catch is a JavaScript error-handling mechanism that allows us to detect and handle runtime errors.

Syntax of try...catch :

            try {
                // Code that might produce an error
            }
            catch (error) {
                // Code to handle the error
            }

There are two main blocks:

1. try block
- Contains the code that might generate an error.
- JavaScript executes the code inside this block.
- If no error occurs, the catch block is skipped.

2. catch block
- Executes only when an error is thrown inside the try block.
- Receives the error object as an argument.
- We can use that error object to understand what went wrong.

Example: 
   try {
    console.log("Hello");
    console.log(a);
    console.log("Ankit");
}
catch (error) {
    console.log("Something went wrong");
}

console.log("Program completed");

output:  Hello
        Something went wrong  
        Program completed

 1. try block starts
console.log("Hello") executes.
2. Error occurs
   console.log(a) tries to access an undeclared variable.
   ReferenceError
3. Remaining try code is skipped
   console.log("Ankit") does not execute.
4. catch block executes 
   Prints Something went wrong.
5. Execution continues 
   Prints Program completed.

Important: When an error occurs inside the try block, JavaScript immediately transfers control to the catch block. The remaining statements inside try are skipped.

************************************************

NOTE:  use of try...catch

Whenever haame lagta hai kii koi  block of code aage jaa kr error generate kr skta haii , then we write it in try block 

for ex:  num1/num2

if by change user ne num2 = 0 , use kiya then number/0 undefined. So incase to generate error and aage ka code execute na ho, we will handle this error usng try...catch
























*/