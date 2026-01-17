console.log("Exercise 2 - Business Name Generator");


let first, second, third;

for (let index = 0; index < 50; index++) {
        
//Generate First Word
let Random = Math.random();
if(Random<0.33){
    first = 'Crazy';
}
else if(Random<0.66 && Random>=0.33){
    first = 'Amazing';
}
else
    first = 'Fire';

//Generate Second Word
Random = Math.random();
if(Random<0.33){
    second = 'Engine';
}
else if(Random<0.66 && Random>=0.33){
    second = 'Foods';
}
else
    second = 'Garments';

//Generate third Word
Random = Math.random();
if(Random<0.33){
    third = 'Bros';
}
else if(Random<0.66 && Random>=0.33){
    third = 'Limited';
}
else
    third = 'Hub';

console.log("The Business name at index " + index + " is: " + first + ' '+ second + ' ' + third ); 
}