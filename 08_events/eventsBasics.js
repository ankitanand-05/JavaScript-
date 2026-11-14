// 1st complete one.html

document.getElementById('abc').addEventListener('click' , () => {} , false)

// yee last parameter false kyu
/*
The false in addEventListener() is related to Event Capturing and Event Bubbling.
The third parameter of addEventListener() is called useCapture.
false = Event Bubbling (default).
true = Event Capturing.
Important: If you don't provide the third parameter, JavaScript uses false by default.


*/