/* Create a faulty calculator using javascript

This faulty calculator does the following:
1. It takes two numbers as input from the user
2.It performs wrong operations as follows:

+ -----> -
* ------> +
- ------> /
/ ------> **

It performs wrong operation 10% of the times
*/


/*   My Logic    */
console.log("I am first exercise of Javascript");

/* let a = prompt("enter first number");
console.log("The number you want to store is:", a);


let b = prompt("enter second number");
console.log("The number you want to store is:", b);


let c = prompt("Enter the operation you want to perform");
console.log("The Operation you want to perform is:", c);

let random = Math.random();
console.log("Random number:", random);

// correct functions
 function add(a,b) {

    return a+b;   
}
 function sub(a,b) {

    return a-b;   
}
 function mul(a,b) {

    return a*b;   
}
 function Div(a,b) {

    return a/b;   
}
 function exponential(a,b) {

    return a**b;   
}

// faulty functions

function faultadd(a,b) {

    return a-b;   
}
 function faultsub(a,b) {

    return a/b;   
}
 function faultmul(a,b) {

    return a+b;   
}
 function faultDiv(a,b) {

    return a**b;   
}



if(random>0.1){

    // perform correct operation


    if(c == '-'){
        console.log("The result is:", sub(a,b));
    }
    else if(c == '+')
        console.log("The result is:", add(a,b));
    else if(c == '*')
        console.log("The result is:", mul(a,b));
    else if(c == '/')
        console.log("The result is:", Div(a,b));
    else
        console.log("The result is:", exponential(a,b));
}
else
    
    // perform faulty operations


    if(c == '-'){
        console.log("The result is:", faultsub(a,b));
    }
    else if(c == '+'){
        console.log("The result is:", faultadd(a,b));
    }
    else if(c == '*'){
        console.log("The result is:", faultmul(a,b));
    }
    else if(c == '/') {
        console.log("The result is:", faultDiv(a,b));
    }
 */


/* LOGIC applied by CodeWithHarry */

let random = Math.random();
let a = prompt("Enter First Number");
let c = prompt("Enter operation");
let b = prompt("Enter second Number");


let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}

console.log(random);
if (random > 0.1) {
    //perform correct calculations
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
    // eval function coverts string into number.
    // using eval() is not safe in production websites.
}

else{
    //perform wrong calculations
    c = obj[c];
    alert(`The result is ${eval(`${a} ${c} ${b}`)}`);
}
