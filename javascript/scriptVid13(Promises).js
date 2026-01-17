console.log("This tutorial is about Promises");

/*                 Promises                  */

//The Solution to "Callback hell" is "Promises"
let prom1 = new Promise((resolve, reject) => {
    let a = Math.random();
    if(a < 0.5){
        reject("No random number was not supporting you");
    }
    else{
    setTimeout(() => {
        console.log("Yes I am done")
        resolve("Zain")
    }, 3000);
    }
})

//this code prints what to do when there is no error by applying ".then"
// this code prints what to do when there is error by applying ".catch"
prom1.then((a)=>{ 
    console.log(a);
}).catch((err) => {
    console.log(err);
})

/* ----------------------------------------- */


/*                 Promise API              */

//There are 6 static methods of Promise class

/*               1) Promise.all             */

//saray promises ke resolve honay ka wait karay gha and return karay gha array unke results ke sath

console.log("       Promis.all API         ");
let prom2 = new Promise((resolve, reject) => {
    let a = Math.random();
    if(a < 0.5){
        reject("No random number was not supporting you 2");
    }
    else{
    setTimeout(() => {
        console.log("Yes I am done 2")
        resolve("Zain 2")
    }, 1000);
    }
})

let prom3 = new Promise((resolve, reject) => {
    let a = Math.random();
    if(a < 0.5){
        reject("No random number was not supporting you 3");
    }
    else{
    setTimeout(() => {
        console.log("Yes I am done 3")
        resolve("Zain 3")
    }, 1000);
    }
})

let p4 = Promise.all([prom2, prom3]);
p4.then((a) =>{
    console.log(a);
}).catch((err)=>{
    console.log(err);
})


/*             promise.allsettled            */

//saray promises ke settle honay ka wait krta hai aur return krta hai array with status and value 

console.log("      promise.allsettled API     ");

let prom5 = new Promise((resolve, reject) => {
    let a = Math.random();
    if(a < 0.5){
        reject("No random number was not supporting you 5");
    }
    else{
    setTimeout(() => {
        console.log("Yes I am done 5")
        resolve("Zain 5")
    }, 1000);
    }
})

let prom6 = new Promise((resolve, reject) => {
    let a = Math.random();
    if(a < 0.5){
        reject("No random number was not supporting you 6");
    }
    else{
    setTimeout(() => {
        console.log("Yes I am done 6")
        resolve("Zain 6")
    }, 1000);
    }
})

let p7 = Promise.allSettled([prom5, prom6]);
p7.then((a) =>{
    console.log(a);
}).catch((err)=>{
    console.log(err);
});


// try all promises API that are given in the notes.