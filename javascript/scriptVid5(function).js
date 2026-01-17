console.log("I am a Tutorial on Functions")

/* Jb code repetitive hota hai tou hum usse ek function main dal kr use krte hain  */
/* function can be useful when you need things to get done so you just pass an argument to get it done. */

/* function is a block of code that runs on the certain parameters. */


console.log("Hey Zain you are a traveler");
console.log("Hey Zain you are a great travel Filmmaker");
console.log("Hey Zain you are a great human being");
console.log("Hey Zain you are a awesome photographer");


/*  Function 1  */
function you(name) {
    console.log("Hey " + name + " you are a traveler");
    console.log("Hey " + name + " you are a great travel Filmmaker");
    console.log("Hey " + name + " you are a great human being");
    console.log("Hey " + name + " you are a awesome photographer");
}

you("Abbas");
you("Zain");


/*  Function 2  */
function sum(a, b) {
    console.log(a + b); // only prints on the screen.
    return a + b; // it returns the value to the function.
}

sum(3, 6);
sum(18, 99);

let result1 = sum(3, 7);
let result2 = sum(23, 7);
let result3 = sum(32, 37);
console.log("The sum of these numbers is: ", result1);
console.log("The sum of these numbers is: ", result2);
console.log("The sum of these numbers is: ", result3);


/*   Function 3  */
function add(a, b, c = 3) {
    return a + b + c;
}

let res1 = add(3, 7);
let res2 = add(23, 7);
let res3 = add(32, 37, 10);
console.log("The sum of these numbers is: ", res1);
console.log("The sum of these numbers is: ", res2);
console.log("The sum of these numbers is: ", res3);


/*  Arrow Function */
// ap variable ke andr daal sakhte ho function ko using a "arrow function".

const func1 = (x)=>{ // func1 is variable which is also a function.
    console.log("I  am an arrow function", x);
}

func1(34);
func1(88);
func1(22);