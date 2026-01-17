console.log("I am a tutorial about loops in Array")

let a = [1, 93, 5, 6, 88];

/*               For Loop                  */
console.log("  For Loop  ");
for (let i = 0; i < a.length; i++) {
    
    const element = a[i];
    console.log(element);
    
}


/*              For Each loop             */

// built-in array method used to iterate over the elements of an array and execute a provided function once for each element. It offers a concise and readable way to perform operations on every item in an array.


console.log("  For Each Loop  ");
/*  for each loop with traditional function  */
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(function(number){
    console.log(number * 2);
});

/* for each loop with an arrow function */
//eg1:
console.log('  example 1 ');
let b = [1, 93, 5, 6, 88];

        //(mandatory, opt, opt)
b.forEach((value, index, arr) => {
    console.log(value, index, arr);
});

//eg2:
console.log('  example 2 ');
const fruits = ['apple', 'banana', 'cherry'];

fruits.forEach((fruit, index)=>{
    console.log(`Fruit at index ${index}: ${fruit}`);
});



/*               ForIn loop                  */
console.log("  ForIn Loops  ");
let obj = {
    a : 1,
    b : 0,
    c : 5,
    d : 4
}
for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    
    const element = obj[key];
    console.log(`${key} : ${element}`);
    
    
}



/*              ForOf loop                 */
console.log("  ForOf Loop  ");
for (const c of a) {
    console.log(c);
    
}



/*                 Map()                */
//Creates a new array by performing some operation on each array element.

console.log('   Map()  ')

let arr = [1, 13, 5, 7, 11];
/* let newArr = [];
for (let i = 0; i < arr.length; i++) {
    
    const element = arr[i];
    newArr.push(element**2);
}
console.log(newArr);
 */
let newArr = arr.map((element, index, array)=>{
    return element**2;
})
console.log("The sqaure of each element of arr is:", newArr);



/*             Filter()                   */
// filter() method is a powerful array method used to create a new array containing only the elements that pass a specific test implemented by a provided callback function. It does not modify the original array.

console.log('  Filter()  ');

/* console.log(arr.filter((e)=>{
    if(e>7){
        return true;
    }
    return false;
})); */
let greaterthanseven = (element) =>{
    if(element>7){
        return true;
    }
    return false;
}
console.log(arr.filter(greaterthanseven));



/*               Reduce()                    */

// reduce an array to a single value

console.log("    Reduce()    ");
const n = [21, 8, 20, 11];

function Reduce(a, b){
    return a*b;
} 
console.log(n.reduce(Reduce));

const num = [1, 2, 3, 4, 5, 6];
const redu = (a, b) =>{
    return a+b
}
console.log(num.reduce(redu));



/*               Array.from                */

// It is used to create an array from any other object

console.log(Array.from("Zain")); //Output: ['Z', 'a', 'i', 'n']
