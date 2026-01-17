console.log("I am tutorial about Try Catch And Error Handling");

/* NOTE:
 1) In some scenarios user will give some string to our a and b but they are integers so javascript will not show any error because javascript has forgiving nature. It will display: NaN; thats why we have to use error handling 
 
 2) There are 2 types of errors:
 * The errors we throw.(custom error that we creates and throw them for betterment).
 * The errors we handle. (glti se apki application main essa hogaya which we want to handle. eg:unexpected data or something)
 
 
 */ 

/*           Error Handling            */
let a = prompt("Enter first number: "); // Prompt gives us string.

let b = prompt("Enter second number: ");

/*
let sum = a + b; // since a and b are strings it will concatenate a and b.
*/  

let sum = parseInt(a) + parseInt(b); // parseInt is a Javascript function which will parse 'a' and 'b' as integers

if(isNaN(a) || isNaN(b)){
    throw new Error("Sorry this is not allowed"); // we throw this error to tell the user this is wrong
}
 
// try catch is a synchronous function. if there is a asynchronous function in it like setTimeout then catch will not work because try will be executed later.


try {
    console.log("The sum is: ", sum * x); // we are trying something that is throwing error. Thats why we are catching it so that the code executes.  

} catch (error) {
    //alert(error.name);
    //alert(error.message);
    //alert(error.stack);
    console.log("Error agaya bhai");
    
} // for error handling we use try and catch 



/* --------------------------------------- */

// finally is used because whenever we are inside function and we return value of "try{} or catch{}" then also "finally{}" will work and if we don't write finally then other lines of code inside the function will not work.

function main() {
    let x = 1;
    try {
        console.log("The sum is: ", sum * x);
        return true;

    } catch (error) {
        console.log("Error agaya bhai");
        return false
    }
    
    /* console.log("Files are being closed and db connection is being closed."); */

    finally{
    console.log("Files are being closed and db connection is being closed.");
    }
}
main();