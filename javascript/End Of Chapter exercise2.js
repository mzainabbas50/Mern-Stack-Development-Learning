console.log("Snake Water Gun");

//Logic of the game s beats w,  w beat g and g beat s
let choose = ["s", "w", "g"];

let playagain = true;

while(playagain){
    
    let user = prompt("Enter s for snake, w for water and g for gun");

    if(user != "s" && user != "w" && user != "g"){

        alert("Invalid input! Enter again");
        continue;

    }

    let computer = choose[Math.floor(Math.random())*3];

    alert("computer choose: " + computer);

    if(user == computer){
        alert("Its a Draw");
    }
    else if((user == "s" && computer == "w") || (user == "w" && computer == "g") || (user == "g" && computer == "s")){
        alert("You Win!");
    }
    else{
        alert("You lost!");

    }

    playagain = confirm("Do you want to play again");


}
