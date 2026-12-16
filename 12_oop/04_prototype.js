/*

As we know that kii Array and Function are the object 
Means prototype of array and function is object

Therefore, when we create a new method to the  prototype of an object, array and function can inheritate it.
// parents se child can access

But if we create own method in prototype of array , then na tohh object usse access kr payega or na hi function

let myHeros = ["thor", "spiderman"]  => array


let heroPower = {   -> object
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
}

// create an method in the prototype of object
Object.prototype.hitesh = function(){
    console.log(`hitesh is present in all objects`);
}

// hitesh name ka method object ke prototype mein. bana h, isliye esko array and function dono access kr skta hai

 heroPower.hitesh()
 myHeros.hitesh()       --> both allowed 

 // create an method in the prototype of array
Array.prototype.heyHitesh = function(){
    console.log(`Hitesh says hello`);
}

myHeros.heyHitesh()
 heroPower.heyHitesh()          -> not allowed because it is array method can't be accessed by function or object. 

*/

/*
            INHERITANCE 
            
            IN OBJECT NOT IN CLASS

   // inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport   // old style of inheritance
}

Teacher.__proto__ = User  // Teacher inherite User

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

*/


/*

let myName = "hitesh     "
 let mychannel = "chai     "
let anotherUsername = "ChaiAurCode     "

// we want length of the string 
method-1 (very simple and bina dmgh wala)
step-1: use trim()
step-2: then .length()

But main issue is that kii agr haame bahoot saare string mein ye krna hoga taab hi hmm yahi krnge kya . Answer is no , we will use method-2

method-2
We will create a method to the string prototype and use it

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()         


*/