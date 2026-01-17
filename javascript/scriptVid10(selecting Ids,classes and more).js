console.log("Selecting by Ids, classes and more");


/* selecting html elements using class name  */
let boxes = document.getElementsByClassName("box");
console.log(boxes);
boxes[2].style.backgroundColor = 'green';

/* ----------------------------------- */

/* selecting Html element using Id */
document.getElementById("green").style.backgroundColor = "green";

/* ----------------------------------- */

/* selecting html element by queryselector */
  
  // it will select first element of the class .box since it returns first element match by class .box
document.querySelector(".box").style.backgroundColor = "red";

  //it will select all the elements of the class .box since it returns a node list of all elements with class .box
console.log(document.querySelectorAll(".box")); //returns node list
document.querySelectorAll(".box").forEach(e => {
    e.style.backgroundColor = 'grey';
}) // since selecting all the elements of class .box we have to use "for loop" so that style is applied to all the elements

/* ----------------------------------- */

/*    selecting html elements by tag name    */
console.log(document.getElementsByTagName("div")); //returns Html colection

//eg1:
for ( let i = 0; i < document.getElementsByTagName("div").length; i++) {
    
    document.getElementsByTagName("div")[i].style.backgroundColor = 'magenta';
}
//eg2:
Array.from(document.getElementsByTagName("div")).forEach(e => {
    e.style.backgroundColor = "yellow";
})

/* ----------------------------------- */

/*    selecting html elements by name    */
console.log(document.getElementsByName("username"));
document.getElementsByName("username")[0].style.backgroundColor = "aqua";


/* ----------------------------------- */

/*Matches(),closest() and Contains() methods */

//element.matches(css): checks if element matches the given css selector
console.log(document.getElementsByTagName("div"));
console.log(document.getElementsByTagName("div")[2].matches("#green")); //Output: true
console.log(document.getElementsByTagName("div")[2].matches("#purple")); //Output:false


//element.closest(css): looks for the nearest ancestor that matches the given css selector. The element itself is also checked
console.log(document.getElementsByTagName("div")[3].closest("#green"));//Output: Null because na yeh khud match krta hai aur na iska parent match krta hai
console.log(document.getElementsByTagName("div")[3].closest(".box"));
console.log(document.getElementsByTagName("div")[3].closest(".container"));
console.log(document.getElementsByTagName("div")[3].closest("html"));

//elementA.contains(elementB): return true if element B is inside element A (a descendent of element A) or when element A == element B
console.log(document.querySelector(".container").contains(document.getElementsByTagName("div")[1])); //Output: true

console.log(document.querySelector(".container").contains(document.getElementsByTagName("form")[3])); //Output: false

console.log(document.querySelector(".container").contains(document.querySelector("body"))); //Output: false
console.log(document.querySelector("body").contains(document.querySelector(".container"))); //Output: true
