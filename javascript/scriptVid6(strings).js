console.log("I am tutorial about strings");
/* NOTE: Strings are "immutable" means you can make changes in string using different properties but initial string you assign to the stack will not be changed in the end.*/




let a = "Zain";
console.log(a);

console.log(a[0]); // prints character of string "Zain" at index[0]
console.log(a[1]); // prints character of string "Zain" at index[1]
console.log(a[2]); // prints character of string "Zain" at index[2]
console.log(a[3]); // prints character of string "Zain" at index[2]

console.log(a.length); // prints the length of the array.


/* Template Literals */

// using backtick you can insert single and double quote inside the string.
// you can insert variable inside the string which is called string interpolation ${}.
let real_name = "Zain";
let friend = "Abbas";

console.log("His name is " + real_name + " and his friend name is " + friend); // It is hectic to write and remember this that's why hectic literals are introduced in javascript.  

console.log(`His name is ${real_name} and his friend name is ${friend}`); // here you have make use of template literal to make it easy.


/* Escape Sequence Character */

//very little use in Real World Projects 
// '\' is Escape sequence character.
// '\n' NewLine
// "\t" tab
// '\r' carriage return
let x = 'zain D\' Abbas';
let y = "zain D\" Abbas";
console.log(x);
console.log(y);
console.log("My name is: \n Zain Abbas");
console.log("My name is: \t Zain Abbas");



/*     Properties     */
let b = "Muhammad";
let c = "Abbas";
let d = "MuhammadMuh";

//to convert variable into uppercase.
console.log(b.toUpperCase()); //func()

//to convert variable into lowercase
console.log(c.toLowerCase());//func()



/*    Slicing a string    */
console.log(b.slice(1, 4)); // letter at index[4] will not be included. so letter at index[1],[2],[3] will be displayed.
console.log(c.slice(2,4));
console.log(b.slice(2)); // will display all the characters from 2 till end of string.


/*   replacing a string   */
console.log(b.replace("Muh", "32"));
console.log(d.replace("Muh", "32"));//only first occurrence will be replaced.
console.log(d.replace(/Muh/g, "32"));


/*  Concatenation of the string */
console.log(b.concat(a, "NewZealand", "Norway", "Ireland", "Finland", "Indonesia"));


/*   Removing WhiteSPaces   */
let e = "          I want to Travel all 195 Countries";
console.log(e);
console.log(e.trim()); // removed all the whitespaces.


