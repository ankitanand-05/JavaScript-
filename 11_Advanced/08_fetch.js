/*
 When we should use async and await

we use async and await when we need to work with asynchronous operations and want to write the code in a clean, readable way.

1. First, understand why we need async/await
Suppose you want to fetch user information from an API.

For example:

fetch("https://api.github.com/users/ankit")
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });

  Here, we use .then() and .catch() to handle the Promise.

But if we have multiple asynchronous operations, chaining multiple .then() methods can become difficult to read.
That's where async and await help.
We can write the same logic like this: 

async function getUser() {

    try {
        const response = await fetch(
            "https://api.github.com/users/ankit"
        );

        const data = await response.json();

        console.log(data);

    } catch (error) {
        console.log(error);
    }

}

getUser();

It increases the code readibility

_____________________________________________________

2. When should we use async and await?

Situation 1: Fetching data from an API
Suppose you want to get GitHub user details.

async function getData() {

    const response = await fetch(
        "https://api.github.com/users/hiteshchoudhary"
    );

    const data = await response.json();

    console.log(data);

}

getData();

Why use await here?

Because fetching data takes time.

We want JavaScript to wait for the API response before executing the next statement inside this function.

Without await, response would contain a Promise instead of the actual response object.

-----------------------------------------------------

Situation 2: Working with multiple asynchronous operations
async function getData() {

    const user = await fetch(
        "https://api.github.com/users/hiteshchoudhary"
    );

    const posts = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    console.log(user);
    console.log(posts);

}

getData();

-----------------------------------------------
Situation 3: Handling errors
We can use try...catch with async/await.

*/


/*
            FETCH()

What is fetch()?
fetch() is a built-in JavaScript function that allows us to communicate with a server through HTTP requests.

Basic syntax of fetch()
fetch(url, options)

There are two parameters:
Parameter	        Meaning
url         	Address of the API/server.
options	        Optional configuration such as HTTP method, headers and body

Interview ques:  kyy fetch() mein sirf url hi dete hai or baaki kuch send krna ho tohh kaise krte hai
Answer: nhi , 2nd paameter options ka hota hai uske through hmm send kr skte hai. 




Note: A fetch() promise only rejects when a network error is detected (which is usually when there's a permissions issues or similar). A fetch() promise does not reject on HTTP error (404,etc..). Instead , a then() handler must check the Response.ok and/or Response.status properties.

Interview question:
If seen the errors like 404, etc are they promise get rejected.
Answer: No, reason is above , kii promise does not reject on HTTP error. 


*/



/*

// Now get my github details 
// since i will use api , which will take time therefore i will use async and await

async function getMyGithub(){
    
    try {
            const response = await fetch(' https://api.github.com/users/ankitanand-05')

    // holded the requested data in response variable

    const data = response.json() // we know ki data string mein aata hai , so convert it into object
    
    // print the data
    console.log(data)
    } catch (error) {
        console.log(error)
    }

}

getMyGithub()

// output will be : Promise { <pending> }
// why pending because data fetch krne mein time lagta uske liye tohh hmmne await laga diya 
// But response ko json mein convert hone mein bhi time lagta hai isliye pending show ho raha hai.
*/

// async function getMyGithub(){

//     try {
//         const response = await fetch('https://api.github.com/users/ankitanand-05')

//         const data = await response.json();
//         console.log(data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// getMyGithub()

// we can do same by usng .then() and .catch()

// fetch('https://api.github.com/users/ankitanand-05')
// since we know fetch also give promise so we can use .then()

fetch('https://api.github.com/users/ankitanand-05')
.then((response) => {
    return response.json()
})// using chai print it
.then((data) =>{
    console.log(data)
})
.catch((error) => console.log(error))