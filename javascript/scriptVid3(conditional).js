console.log("Hello I am conditional statement");
console.log("Follow notes of Code with Harry")

/* Arthematic operators */
let age = 5;
let grace = 2;

console.log(age + grace);
console.log(age - grace);
console.log(age * grace);
console.log(age / grace);
console.log(age ** grace); // exponential operator age = 5 and grace = 2 means 5^2=25
console.log(age % grace); //modulus operator gives remainder

if((age + grace)>18){
    console.log("You can drive");
}

else{
    console.log("You cannot drive");
}

/* Assignment Operators:*/
 //x=y,
 //x+=y,  x=x+y
 //x-=y, x=x-y
 //x*=y, x=x*y
 //x/=y, x=x/y
 //x**=y, x=x**y
 //x%=y, x=x%y  

let a = 7;
a += 4; // a = a+4;
console.log(a);
a -= 4; // a = a-4;
console.log(a);
a /= 4; // a = a/4;
console.log(a);
a *= 4; // a = a*4;
console.log(a);


/* Comparison Operator */
let cost = 45;

/* if(cost == 45){
    console.log("You can purchase");
}
else{
    console.log("You cannot buy");
} */
if(cost != 45){
    console.log("You can purchase");
}
else{
    console.log("You cannot buy");
}


/* Ternary Operator */ 
//helps coder use if else statements in one line.
let b = 2;
let c = 7;
let d = b>c ?(b-c):(c-b); /* agr b>c then apply b-c otherwise apply c-b.    Translate to:  
if(b>c){
    let d = b - c;
}
else{
    let d = c - b;
    }
*/
 

console.log(d);
