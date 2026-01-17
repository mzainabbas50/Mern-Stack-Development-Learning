console.log("I am a tutorial on loops");

let a = 1;
console.log(a);
console.log(a+1);
console.log(a+2);


/*  For Loop  */
console.log("     For Loop"  );
for (let i = 0; i < 100; i++) {
    
    console.log(a+i);

}

/*  For In Loop  */
console.log("     For In Loop   ");

let obj = {
    //Key: element;
    name: "Muhammad Zain Abbas",
    role: "Filmmaker",
    Company: "Zain Abbas"
}
// forin loop is used to print objects keys and elements:
for (const key in obj) {
    const element = obj[key];

        console.log(key, element);
    
}
// To print only elements in forin loop we can do:

for (const key in obj) {
    const element = obj[key];

        console.log(element);
    
}

// To print only keys in forin loop we can do:
for (const key in obj) {
    
        console.log(key);   
    
}


/*  For Of Loop  */
//Iterate data structure like Arrays, string etc.
console.log("    For Of Loop   ");
for (const c of "zain") {
    console.log(c);
}

/* While Loop */
console.log("   While Loop ");
let i = 5;
while (i<=6) {
    console.log(i);
    i++;
}


/*  Do While Loop */
// If you want to run it atleast once then use do while loop:
console.log("   DO While Loop  ");
do {
    console.log(i);
    i++
} while (i<5);