/* 
IIFE(IMMEDIATELY INVOKED FUNCTION EXPRESSION):

IT IS A JAVASCRIPT FUNCTION THAT RUN AS SOON AS IT IS DEFINED




NORMAL FUNCTION VS IIFE

// NORMAL FUNCTION:

function greet(){
console.log("hello Rahul")
}

greet().               // HERE WE FIRST DEFINE THE FUNCTION AND THEN CALL IT SEPERATELY




 

// IIFE


(function greet(){
console.log("hello Rahul")
})()


// NOW IT WILL CALLED AUTOMATICALLY WITHOUT A SEPERATE CALL

There are two important parts:
- (function() {...}) → Converts the function declaration into a function expression.
- () → Immediately invokes (calls) that function.









Different ways to write IIFE


A. Using a named function

(function greet() {
    console.log("Hello");
})();




B. Using an anonymous function

(function() {
    console.log("Hello");
})();





C. Using an arrow function

(() => {
    console.log("Hello");
})();





4. IIFE with parameters
You can also pass arguments to an IIFE.

(function(name) {
    console.log("Hello " + name);
})("Rahul");











5. Why do we use IIFE?
One important reason is to avoid polluting the global scope.

Consider:
(function() {
    let password = "abc123";
    console.log("Inside IIFE");
})();

console.log(password); // ReferenceError

The variable password is not accessible outside the IIFE because it is locally scoped.

This helps keep variables private and prevents accidental naming conflicts.

*/