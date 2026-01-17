console.log("Guess the number");

let number = Math.ceil(Math.random()*100);
console.log(number);

let score = 100

for (let i = 1; i <= 100; i++){
    let a = prompt("Enter a number in between 1-100 ");

    if(a < 1 || a > 100 || isNaN(a)){
        alert("Please enter a valid number in between 1-100");
        i--;
        continue;
    }

    score--;


    if(number == a){
        alert("The Guess is correct");
        alert("The Score is: " + score);
        break;
    }
    else if (number > a){
        alert("The Guess is lesser than the original number");
    }
    else{
        alert("The Guess is bigger than the original number");
    }
}

