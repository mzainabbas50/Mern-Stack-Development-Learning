console.log(" Calculate the Factorial ");



/*  Solution using Reduce */
let num = prompt("Enter the number: ");
num = Number(num);

function factorial(num){
    let calculate = [];
    for (let i = 1; i <= num; i++) {
        
        console.log(calculate.push(i));
        
    }
    
    let result = calculate.reduce(function(a, b){
        return a * b;
    });

    return result;
}
alert("Factorial is: " + factorial(num));



/*  Solution using for loop only */
/* let n = prompt("Enter the number: ");
n = Number(n);
let factorial = 1;

for (let i = 1; i <= n; i++) {

    factorial = factorial*i;

}
alert(`The Factorial of ${n} is: ${factorial} `);
 */