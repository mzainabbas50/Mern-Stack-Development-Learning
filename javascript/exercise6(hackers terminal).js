/*
// DONE BY ME WITH LITTLE BIT HELP OF CHATGPT

console.log("Exercise6 - Hackers Terminal");

async function wait(){
    let timeout = 1000 + Math.floor(Math.random() * 7000);
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            resolve();
        }, timeout);
    })
} 

async function main(){
    let messages = document.querySelectorAll(".msg");
    for(let msg of messages) {
        await wait();
        msg.style.display = "block";
    }
    blinkDots();
}

function blinkDots() {
    let dots = document.querySelectorAll(".dots");
    let index = 0;

    setInterval(() => {
        
        dots.forEach(dot => dot.classList.remove("blink"));

        
        dots[index].classList.add("blink");

        
        index = (index + 1) % dots.length;
    }, 1000);
}

main(); 
*/


const addItem = async (item) => {
    await randomDelay();
    let div = document.createElement("div");
    div.innerHTML = item;
    document.body.append(div)
}

const randomDelay = () => {
    return new Promise((resolve, reject) => {
        timeout = 1000 + Math.floor(7000 * Math.random());
        setTimeout(() => {
            resolve()
        }, timeout);
    })
}

async function main() {

    let t = setInterval(() => {
        let last = document.body.getElementsByTagName("div");
        last = last[last.length-1];
        if(last.innerHTML.endsWith("...")){
            last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length-3);
        }
        else{
        last.innerHTML = last.innerHTML + ".";
        }

    }, 300);

    let text = ["Initialized Hacking now reading your data",
        "Reading your Files",
        "Password files Detected",
        "Sending all passwords and personal files to server",
        "Cleaning up"]

    for (const item of text) {
        await addItem(item)
    }

    await randomDelay()
    clearInterval(t);

}
main();
