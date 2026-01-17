console.log("Exercise4 - Color the Boxes");


//Method #1:

/* let Randomcolor = Math.random();

if(Randomcolor <0.33){
        
            document.getElementsByClassName("box")[0].style.backgroundColor = "blue";
            document.getElementsByClassName("box")[1].style.backgroundColor = "yellow";
            document.getElementsByClassName("box")[2].style.backgroundColor = "green";
            document.getElementsByClassName("box")[3].style.backgroundColor = "pink";
            document.getElementsByClassName("box")[4].style.backgroundColor = "red";
            }
        

else if(Randomcolor >= 0.33 && Randomcolor < 0.66){
        
            document.getElementsByClassName("box")[0].style.backgroundColor = "aqua";
            document.getElementsByClassName("box")[1].style.backgroundColor = "magenta";
            document.getElementsByClassName("box")[2].style.backgroundColor = "white";
            document.getElementsByClassName("box")[3].style.backgroundColor = "black";
            document.getElementsByClassName("box")[4].style.backgroundColor = "purple";
            }
    
           

        
else{
    document.getElementsByClassName("box")[0].style.backgroundColor = "grey";
    document.getElementsByClassName("box")[1].style.backgroundColor = "silver";
    document.getElementsByClassName("box")[2].style.backgroundColor = "brown";
    document.getElementsByClassName("box")[3].style.backgroundColor = "sandybrown";
    document.getElementsByClassName("box")[4].style.backgroundColor = "darkolivegreen";
     } */       



//Method #2

/* let boxes = document.getElementsByClassName("box");

function allColors(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return `rgb(${r} ${g} ${b})`;
}

for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = allColors();
    
} */


//Method #3
console.log(document.body.childNodes[1].children);
let boxes = document.body.childNodes[1].children;

function RandomColors(){
    let hexdigits = "0123456789ABCDEF";
    let color = "#";
    for (let index = 0; index < 6; index++) {
        
        //hexdigits[] is a string to get the index
        color = color + hexdigits[Math.ceil(Math.random()*15)];
    
    }
    return color;
}

for (let index = 0; index < boxes.length; index++) {
    
    boxes[index].style.backgroundColor = RandomColors();
    boxes[index].style.color = RandomColors();
    
}

