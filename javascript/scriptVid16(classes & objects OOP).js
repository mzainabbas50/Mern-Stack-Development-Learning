console.log("This tutorial is about Object Oriented Programming");

/* --------------------------------------- */

// IMPORTANT CONCEPTS:

// jo kaam hum object oriented programming se krte hain wo hum functional programming se bhi kr sakhte hain bs difference yeh hai hum OOP ko use kr keh "Real World Objects" banatay hain using Real World Templates.

//eg: Bank main ap jatay ho form bharte ho apna account kholne ke liye. AP form main apna data entry krte ho like: address, phone number, name etc tou apka ek template bana diya jata hai jisko ek form ka name diya jata hai. Zain ne template bhari, Abbas ne template bhari tou form yeh Zain aur Abbas ka form hojata hai.

//Zain ka form , Abbas ka form yeh object hotay hain.

// Class is a blueprint like template. kis cheez ki template, objects ko bana nay ki template. Tou ap form ko class smjh sakhte ho.
// form ko class smjho aur bhara hoa form is object.

/* --------------------------------------- */

/* 
let obj = {
    a: 1,
    b: "Zain"
}

console.log(obj);

let animal = {
    eats: true
};
let rabbit = {
    jumps: true
};

rabbit._proto_ = animal; // sets rabbit.[[Prototype]] = animal
 */

/* --------------------------------------- */

class Animal{
    constructor(name){
        this.name = name
        console.log("Object is created...");
    }

    eats(){

        console.log("Khana kha raha hoon")
    }

    jumps(){
        console.log("Kood raha hoon")
    }
}

// extends Keyword is used to inherit one class properties to another class.

class Lion extends Animal{  
    constructor(name){
        super(name)
        console.log("object is created and he is a lion... ")
    }
    eats(){
        super.eats();
        console.log("Zebra kha raha hoon");
    }
}

let a = new Animal("Tiger");
console.log(a);

let l = new Lion("Sheer")
console.log(l);



