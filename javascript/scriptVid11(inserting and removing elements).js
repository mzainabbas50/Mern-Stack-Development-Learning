console.log("Hey i am a tutorial about inserting and removing elements using javascript");

/*              InnerHTML                */
console.log("        InnerHTML       ");

console.log(document.querySelector(".box"));
console.log(document.querySelector(".box").innerHTML); //display html inside .box class
console.log(document.querySelector(".container").innerHTML); //display html inside container class

console.log(document.querySelector(".box").innerHTML = "Zain Abbas"); // changes the inner html of .box class


/*               InnerText               */
console.log("        InnerText       ");

console.log(document.querySelector('.box').innerText); //Display only text inside the .box class
console.log(document.querySelector('.container').innerText); //Display only text inside the .container class


/*            OuterHTML               */
console.log("        OuterHTML       ");


console.log(document.querySelector(".container").outerHTML);// Displays html inside the .container class and the container itself.
console.log(document.querySelector(".box").outerHTML);// Displays html inside the .box class and the box itself.


/*              TagName/NodeName            */
//TagName is only applicable on elements.
//NodeName is applicable on comments, text(empty) etc

console.log("    TagName/NodeName   ");

console.log(document.querySelector(".container").tagName); //Output: Div because .container is a div tag
console.log(document.querySelector(".box").tagName); //Output: Div because .box is a div tag
console.log(document.querySelector(".box3").tagName); //Output: P because .box is a p tag


/*              TextContent              */
console.log("        TextContent        ");


console.log(document.querySelector('.box').textContent); // displays text content inside .box class
console.log(document.querySelector('.container').textContent); // displays text content inside .container class


/*              Hidden Property              */
console.log("      Hidden Property     ")

console.log(document.querySelector('.box3').hidden); //Output false since .box3 is not hidden
console.log(document.querySelector('.box3').hidden = true); //changes .box3 attribute to hidden


/*            Has Attribute()             */
console.log("      hasAttribute()       ");

console.log(document.querySelector('.box3').hasAttribute("style"));  //Output: False
console.log(document.querySelector('.box3').hasAttribute("hidden"));  //Output: true
console.log(document.querySelector('.box').hasAttribute("style")); //Output: True

/*           Get Attribute()              */
console.log("        getAttribute()        ");

console.log(document.querySelector('.box3').getAttribute("style"));  //Output: Null since style attribute is not there 
console.log(document.querySelector('.box3').getAttribute("hidden"));  //Output: (blank) since it is hidden
console.log(document.querySelector('.box').getAttribute("style")); //Output: display: flex; since it tells us which style attribute is applied there


/*              Set Attribute()             */
console.log("        setAttribute()       ");

console.log(document.querySelector(".box").setAttribute("style", "display: inline")); //check your html through inspect and see .box now has a attribute "display: Inline;" rather than "display: flex;"


/*              Attributes              */
console.log("          Attributes         ");

console.log(document.querySelector(".box").attributes); // gets all the attributes of .box
console.log(document.querySelector(".container").attributes); // gets all the attributes of .container


/*             Remove Attribute()           */
console.log("       removeAttribute()     ");

console.log(document.querySelector('.box3').removeAttribute("hidden")); // now see we have removed the hidden attribute from .box3 class


/*             Data attribute             */
console.log("      Data Attribute    ");

console.log(document.querySelector(".box").dataset); // teaches how to select data attribute given in .html file through JS


/* ----------------------------------------- */
/* ----------------------------------------- */


/*            Insertion Methods            */

// Insertion method: method to insert elements inside your html.

/* creates new element using tag div */
let div = document.createElement("div");
/* add text inside div */
div.innerHTML = "I am append";
/* set attribute of the div */
div.setAttribute("class", "created");

 
/*          Node.Append(element)           */
// .append(): inserts the element inside the .container class at the last 
document.querySelector(".container").append(div);


/*          Node.prepend(element)            */
// .prepend(): inserts the element inside the .container class but at first
let h4 = document.createElement("h4");
h4.innerHTML = "I am prepend";
h4.setAttribute("class", "heading"); 
document.querySelector(".container").prepend(h4);


/*            Node.before(element)          */
// .before(): inserts the element before the .container class
let h2 = document.createElement("h2");
h2.innerHTML = "We all have been inserted by Zain Abbas </br> <sup>I am before and I am outside of .container class<sup/>"; 
document.querySelector(".container").before(h2);


/*          Node.after(element)            */
// .after(): inserts the element after the container class
let p = document.createElement("p");
p.innerHTML = " I am after and I am outside of .container class ";
p.getAttribute("data-createdby", "Zain" );
document.querySelector(".container").after(p);
 


/*           replacewith(element)            */
// replaces the old node with the new node

let oldP = document.querySelector('p');
let newP = document.querySelector('p');
newP.innerHTML = "I replaced old p with new p inside .container class";
oldP.replaceWith(newP);



/* --------------------------------------- */  
/* --------------------------------------- */  


/* Inserting Adjacent HTML/Text/Element */

//method to insert html,text or element without nodes
//Syntax: insertAdjacentHtml,insertAdjacentText, insertAdjacentElement


/*            beforebegin              */
let cont = document.querySelector(".container2");
cont.insertAdjacentHTML("beforebegin", "<b>I am before begin</b>");


/*            afterbegin              */
let cont1 = document.querySelector(".container2");
cont1.insertAdjacentHTML("afterbegin", "<b>I am after begin</b>");

/*            beforeEnd              */
let cont2 = document.querySelector(".container2");
cont2.insertAdjacentHTML("beforeend", "<b>I am before end</b>");

/*            afterEnd              */
let cont3 = document.querySelector(".container2");
cont3.insertAdjacentHTML("afterend", "<b>I am after end</b>");


/* -------------------------------------- */
/* -------------------------------------- */


/*             Node Removal              */
console.log(document.querySelectorAll(".container div")[3].remove());


/*               class list                  */
console.log(document.getElementsByClassName("container")[0].classList); //gives the list of the class
console.log(document.getElementsByClassName("container")[0].classList.add("Zain")); //add the class Zain inside list of the class
console.log(document.getElementsByClassName("container")[0].classList.remove("Zain")); //removes the class Zain inside list of the class
console.log(document.getElementsByClassName("container")[0].classList.toggle("red")); //Output: false  means toggles the class red if on then off and if off then on. 
console.log(document.getElementsByClassName("container")[0].classList.contains("bg-green")); //Output: true  means yes it has class bg-green otherwise false


/*               Class Name                */
console.log(document.getElementsByClassName("container")[0].className); //gives the name/value of the class
