console.log("This Tutorial is about Callback");


/* Javascript is synchronous and Asynchronous in nature */
console.log("Zain is learning Web Dev to complete first step towards achieving his dream");
console.log("Zain's dream is to become a travel content creator");

setTimeout(() => {
    console.log("Zain will go to europe to get his strong european passport");
}, 2000); //this will print after 2seconds (I am async)


console.log("Zain will achieve his dream at any cost"); //this will print before settimeout


/* ----------------------------------------- */

/*         Callback Function          */

//A callback is a function you pass to another function, so it can be executed later when something happens (like loading).

/* Because loading a script is asynchronous — it takes time.

The browser doesn’t know when the script will finish loading.

So instead of waiting, we say:

📌 “When it finishes, run THIS function.”

That function is called the callback. */

const fn = () => {
  console.log("Nothing");
}


const callback = (arg, fn) => {
  console.log(arg);
  fn();
}

const loadscript = (src, callback) => {
  let sc = document.createElement("script");
  sc.src = src;
  sc.onload = callback("Zain", fn);
  document.head.append(sc);
}

loadscript('https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js', callback);

/* Callback Hell:
When callbacks are inside callbacks and your code becomes nested, messy, and difficult to read.
task1(() => {
    task2(() => {
        task3(() => {
            task4(() => {
                console.log("Done");
            });
        });
    });
});
It is also called Pyramid of Doom.

Promises:
Make async code organized and readable by removing deep callback nesting.
task1()
  .then(task2)
  .then(task3)
  .then(task4)
  .then(() => console.log("Done"));


Async/Await:
Makes async code look like simple step-by-step code. 
async function start() {
    await task1();
    await task2();
    await task3();
    await task4();
    console.log("Done");
}
*/





