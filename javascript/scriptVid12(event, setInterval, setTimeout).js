console.log("Events, Event Bubbling, setInterval & setTimeout");

/* 
 > NOTE:: ALL the Browser event can be found on MDN. just search browser event mdn.
 Few of them are based on:
 1)mouse
 2)keyboard
 3)form
 4)Document etc
*/

/*            Add Event Listner              */
//we add this event to the button now whenever we are going to click on the button it will change the text and alert will be showed.
let button = document.getElementById("btn");

// when click the background color will change
button.addEventListener("click", ()=>{
    document.getElementsByClassName("container")[0].style.backgroundColor = "grey";
});
//when double click text of the box will change
button.addEventListener("dblclick", () =>{
    document.getElementsByClassName("box")[0].innerHTML = "<b>Hey Zain I know you are a traveler</b>";
} );

//when right click alert will show
const handle = () => {
    document.body.style.backgroundColor = " rgba(132, 209, 132, 1)";
}
button.addEventListener("contextmenu", handle);

// when button is clicked you press any key of the keyboard and event start working
button.addEventListener("keydown", (e) => {
    console.log(e,e.key);
});


/*            Remove Event Listner          */

button.removeEventListener("contextmenu", handle);



/*               Set TimeOut()               */
//time in milliseconds
// run once after timeout you mentioned.
let b = setTimeout(() => {
    document.getElementById("btn").style.backgroundColor = RandomColor();
    
}, 1000);

clearTimeout(b);// it will clear the settimeout function




/*              Set Interval()              */
// time in milliseconds
// runs after very 3000 seconds in this case otherwise after interval time.
function RandomColor(){
    let R = Math.ceil(Math.random()*255);
    let G = Math.ceil(Math.random()*255);
    let B = Math.ceil(Math.random()*255);

    return `rgb(${R}, ${G}, ${B})`;
}
let a = setInterval(() => {
    document.getElementById("btn").style.backgroundColor = RandomColor();

}, 3000);



clearInterval(a); // set interval will stop running