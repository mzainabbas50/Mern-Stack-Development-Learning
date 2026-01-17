console.log("Hey this is tutorial 2 of javascript");

/* VARIABLES */
console.log("    VARIABLES    ");
var a = 5; /* javascript automatically identifies the datatype of 'a' is number */
var b = 6;
b = b + 2;

var c = "Harry"; /* javascript automatically identifies the datatype of 'c' is string. (string is a collection of characters) */

var _a = "Zain";
//var 55a = 33;   // not allowed it doesn't follow the rules of naming the variable in js

console.log(a + b - 3);
console.log(typeof a, typeof b, typeof c); /* can check the datatype of variable using 'typeof' keyword */

const a1 = 6; // const value cannot be changed if you try to change the error will occur. 
//a1 = a1 + 1; // not allowed since const value can't change.

/* ----------------------------------- */
/* "let" is blocked scoped and "var" is globally scopes. "to understand this check the example below":*/

/* var d = 7;
var e = 33;

{
    var d = 12;
    console.log(d);
}
console.log(d);
 */
let d = 7;
let e = 33;

{
    let d = 12;
    console.log(d);
}
console.log(d);
/* -------------------------------------- */

/* Primitive DATATYPES */

console.log("    PRIMITIVE DATATYPES    ");
let x = "Zain is going to be a traveler and travel filmmaker";
let y = 2;
let z = 12.1;
const p = true;
let q = undefined;
let r = null;

console.log( x, y, z, p, q, r);
console.log(typeof x,typeof y,typeof z,typeof p,typeof q,typeof r);



/* OBJECTS */

console.log("     OBJECTS   ");
let o = {
    "name": "Zain Abbas",//can also be written as:- name: "Zain Abbas"
    "job code": 5028,
    "job role": "Travel filmmaker",
    "is_handsome": true 
}

console.log(o);
o.salary = "100crore";
console.log(o);
o.salary ="500crore";
console.log(o);


// QUIZ
console.log("    QUICK QUIZ  ")
let student = {
    name: "Zain Abbas",
    "phone number": "03102851081",
     marks: 99
}
console.log(student);


//practice set
console.log("    PRACTICE SET  ")
//1 
var num = "enter a number";
console.log(num + 4); 