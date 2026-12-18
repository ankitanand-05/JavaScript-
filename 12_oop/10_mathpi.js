// Interview question : Can we change the value of PI . If yes then how & if no then why not

console.log(Math.PI) // 3.141592653589793
Math.PI = 5; // value changed 
console.log(Math.PI) // expected output :  5
// But 3.141592653589793, value does't changed


/*
Object.getOwnPropertyDescriptor() is used to get the detailed information (properties) about a particular property of an object.

syntax:
Object.getOwnPropertyDescriptor(object, propertyName)

It takes two arguments:
1. object – The object whose property you want to inspect.
2. propertyName – The name of the property you want to inspect.

Basic example
const user = {
    username: "Ankit",
    age: 21
}

console.log(Object.getOwnPropertyDescriptor(user, "username"))

Output:
{
    value: "Ankit",
    writable: true,
    enumerable: true,
    configurable: true
}

Now, let's understand each property.

1. value

Actual value stored in the property.
value: "Ankit"

2. writable

Determines whether the property's value can be changed.
writable: true

It is true it means , we can change the value of username

If writable: false, you cannot change its value through normal assignment. => In case of PI yee false hota hai therefore uska value change nhi hota hai

3. enumerable

Determines whether the property appears during enumeration, such as in a for...in loop or Object.keys().
enumerable: true

means: ya property ko loops aur Object.keys() se access/list kar sakte hain?
true means yes kr skte hai 

4. configurable

Determines whether the property's descriptor attributes can be changed and whether the property can be deleted.
configurable: true


If configurable: false, you cannot delete the property or change its configurable/enumerable attributes.





*/

const descripter = Object.getOwnPropertyDescriptor(Math , "PI")
// Math is object , And we want to the property of PI

console.log(descripter)
/* output:
        {
        value: 3.141592653589793,
        writable: false,
        enumerable: false,
        configurable: false
        }


*/
// now to change the properties we have to destructure it. 

