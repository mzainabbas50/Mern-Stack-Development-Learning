console.log("Tell me a Joke");


fetch("https://official-joke-api.appspot.com/jokes/programming/ten")
    .then(response => response.json())
    .then(jokes => {
        

        let randomIndex = Math.floor(Math.random() * jokes.length);
        let randomJoke = jokes[randomIndex];

        document.getElementById("joke").innerHTML =
            `<b>${randomJoke.setup}</b><br><br>${randomJoke.punchline}`;
    })
    .catch(error => {
        document.getElementById("joke").innerHTML = "Failed to load joke";
    });
