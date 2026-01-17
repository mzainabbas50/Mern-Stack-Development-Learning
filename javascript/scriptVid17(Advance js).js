console.log("This Tutorial is Related to Advance Javascript");


/*IIFE - Immediately invoke function expression*/
/* 
async function sleep() {
    return new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

(async function main() {
    let a = await sleep();
    console.log(a);
    let b = await sleep();    
    console.log(b);
})()
 */


/*              Destructuring              */
/* 
async function sleep() {
    return new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}
(async function main() {
    // let [x, y, ...rest] = [1, 5, 7, 8, 9, 10, 11];
    //console.log(x, y, rest); 
    let obj = {
        a:1,
        b:2,
        c:3
    }

    let {a, b} = obj;
    console.log(a, b);
    
})()
 */


/*              Spread Function            */
/* 
async function sleep() {
    return new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

function sum(a, b, c){
    return a+b+c;
}

(async function main() {
     
    let arr = [1, 4, 6]
    //console.log(arr[0]+ arr[1]+ arr[2]);
    console.log(sum(arr[0], arr[1], arr[2]));
    console.log(sum(...arr));
    
})()
 */


/*                  Hoisting               */
// let and const main hoisting nae hoti h
async function sleep() {
    return new Promise((resolve, reject)=> {
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}

function sum(a, b, c){
    return a+b+c;
}

(async function main() {

    console.log(a); 
    let arr = [1, 4, 6]
    //console.log(arr[0]+ arr[1]+ arr[2]);
    console.log(sum(arr[0], arr[1], arr[2]));
    console.log(sum(...arr));
    
    var a = 6;
})()




