console.log("Async/Await and Fetch API");

/*            What is promise?             */

// ANSWER: Promises (solution to callback hell)
// A Promise is an object that represents:
// “A value that will be available later” 

/* 

// simulate getting data from server
function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(455)
        }, 3500);
    })
}

console.log("Loading modules");
console.log("Do something else");
console.log("Load Data");

let data = getData();

 data.then((v) => {

    console.log(data);
    console.log("process data");
    console.log("task 2");
 })
*/


/*             Async Await              */

//async/await is just a cleaner way to use promises
//To use await it must be inside async function

/* async function getData(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            resolve(455)
        }, 3500);
    })
}
async function main(){
console.log("loading modules");
console.log("Do something else");
console.log("load data");

let data = await getData();

console.log(data);
console.log("process data");
console.log("task 2");
}
main(); */


/*          Fetch API            */
//fetch() returns a Promise that resolves to a Response object
async function getData(){
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    //data is coming in chucks thats why it is parsed as json
    let data = await x.json() //.json means data will be given as javascript object
    return data 
}

async function main(){
console.log("loading modules");
console.log("Do something else");
console.log("load data");

let data = await getData();

console.log(data);
console.log("process data");
console.log("task 2");
}
main();

//NOTE: 
// Settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully