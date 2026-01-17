console.log("I am a tutorial about Arrays");

/* ------------------------------------ */
// In javascript array is a collection of multiple datatypes. it can be numbers, string, objects etc. 
// One array can consist of variables of different datatypes.
// array can hold more than one value.
// arrays are mutable.
// arrays are objects in javascript
/* ------------------------------------ */

let arr = [1, 2, 4, 5, 7];
  //index  0, 1, 2, 3, 4
console.log(arr);

/*  Print the length of an Array  */
console.log(arr.length);

/*  Print the value of array at the given index */
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);


/*  Arrays are mutable  */
arr[0] = 201;
console.log(arr);

/*  Arrays are objects in javascript */
console.log(typeof arr);

/*  converting an array into string  */
console.log(arr.toString());

/*  Joins() all the array elements using a separator */
// this replace ',' by and.
console.log(arr.join(" and "));
// this replace ',' by '-'.
console.log(arr.join(" - "));


/*  Pop():  Removes last element from the array    */
// Updates the original array and returns the pop value.
console.log(arr.pop());
console.log(arr);


/*  Push(): Adds the new element at the end of an array  */
console.log(arr.push(22)); //displays the new length of an array
console.log(arr);
arr.push("Zain");
console.log(arr);


/* shift(): removes first element of an array and returns it. */
console.log(arr.shift());
console.log(arr);


/* unshift(): add the new element in the beginning and returns new array length */
console.log(arr.unshift("Abbas"));
console.log(arr);


/*   Array elements can be deleted using the delete operator  */
let arr1 = [2, 3, 5, 6, 8];
console.log(arr1);
delete arr1[2];
delete arr1[4];
console.log(arr1);
//memory is allocated for the array but the value is deleted.
console.log(arr1.length);
console.log(arr1[4]);


/* concat(): joining more than one array together using concat() and the return the value that comes after concat()   */ 
let a1 = [1, 2, 3];
let a2 = [4, 5, 6];
let a3 = [7, 8, 9];

console.log(a1.concat(a2));
console.log(a1.concat(a3));
console.log(a1.concat(a2, a3));

// doesn't change the existing arrays
console.log(a1);
console.log(a2);
console.log(a3);


/*  sort() method is used to sort an array alphabetically  */
let b = ['a', 'b', 'd', 'f', 'c', 'e', 'h', 'g'];
let c = [1, 2, 4, 6, 3, 7, 5];
console.log(b.sort());
console.log(c.sort());

const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.sort()); // Output: ["Apple", "Banana", "Mango", "Orange"]


/*  ascending Numeric Sorting   */
const numbers = [40, 100, 1, 5, 25, 10];
console.log(numbers.sort((a, b) => a - b)); // Output: [1, 5, 10, 25, 40, 100]

/*  Descending Numeric Sorting  */
const num = [40, 100, 1, 5, 25, 10];
console.log(num.sort((a, b)=> b - a)); // Output:[100, 40, 25, 10, 5, 1]

/*  Sorting an Array of Objects by a Property */
const car = [
    {type: 'Volvo', year: 2016},
    {type: 'BMW', year: 2020},
    {type: 'Audi', year: 2006},
]

console.log(car.sort((a, b) => b.year - a.year)); /*  Output:[
  { type: 'BMW', year: 2020 },
  { type: 'Volvo', year: 2016 },
  { type: 'Audi', year: 2006 }
] */



/*   splice(): method in JavaScript is an Array instance method used to change the contents of an array by removing or replacing existing elements and/or adding new elements in place. Unlike slice(), splice() modifies the original array.  */

let number = [1, 2, 3, 4, 5, 5];
console.log(number.splice(2,3)); // display the elements removed or returns the removed element in the form of array
console.log(number); // display the modified array 

let nums = [1, 3, 5, 7, 9, 11];
nums.splice(2, 0, 12, 22);// SYNTAX: arr.splice(index no, no of elements to remove, elements to be added, elements to be added)
console.log(nums);

console.log(nums.splice(5));//removing all elements from index 5 to end.
console.log(nums);  




/*  Slice(): Slice out a piece from an array */
// It creates a new array

const city = ["Dublin", "Cairo", "New York", "Wellington", "Skardu", "London", "Edinburgh"];
console.log(city.slice(2));// slice every element after index[2].
console.log(city.slice(1,4));// slice element from index 1 till 3 but will not include element of index[4].
console.log(city);// does not modify original array only creates new array from it.



/*   reverse(): reverse the elements in the array */
let footballers = ['Ronaldo', 'Messi', 'Bale', 'Benzema'];
console.log(footballers.reverse());

