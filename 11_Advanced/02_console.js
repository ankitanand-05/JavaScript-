/*
  Is console a part of JavaScript?
No. console is not a core part of the JavaScript language.
It is a Web API provided by the browser.

- console is an object.
- log() is a method of the console object.
- "Hello World" is the argument passed to the method.

The browser provides the console object so developers can print messages, errors, warnings, etc.


What is V8 Engine in JavaScript?
V8 is an open-source JavaScript engine developed by Google that executes JavaScript code.

In simple words, whenever you write JavaScript code, the V8 engine is responsible for understanding and executing that code.

Is console present inside the V8 engine?
Not exactly.

Let's understand what V8 does.

V8 is a JavaScript engine developed by Google. It is responsible for executing JavaScript code.

v8 is written in c++ and is used in Google Chrome and Node.js. It compiles JavaScript code into machine code, which allows it to run quickly and efficiently.

Its main responsibilities include:
- Parsing JavaScript code.
- Compiling JavaScript code.
- Executing JavaScript code.
- Managing memory (heap and garbage collection).
V8 itself does not provide the browser's console API.

Then how does console.log() work?

The browser provides the console object to the JavaScript environment.

The JavaScript engine can then access and execute the available method.


What about Node.js?
This is where things become interesting.

You can also write:
console.log("Hello World");

inside Node.js, even though Node.js is not a browser.
Why?

Because Node.js provides its own runtime environment and console API.

Node.js uses the V8 engine to execute JavaScript.

Node.js is an open-source, cross-platform JavaScript runtime environment that allows you to run JavaScript code outside of a web browser, directly on your computer or server.
*/