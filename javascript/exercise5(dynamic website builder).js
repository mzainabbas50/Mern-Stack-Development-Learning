console.log("Exercise 5 - Dynamic Website Builder");

function createCard(title, cName, views, yearsAgo, duration, thumbnail){

    let viewsConverter;
    if(views < 1000){
         viewsConverter = views;

    }
    else if(views > 1000000){
         viewsConverter = views/1000000 + "M";
    }
    else{
        viewsConverter = views/1000 + "K";
    }
     
    let html = `<div class="card">
            <div class="img">
                <img src= ${thumbnail}>
                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName} . ${viewsConverter} . ${yearsAgo} years ago</p>
            </div>
        </div>`
        document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html;
}

createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 1300000, 2, "4:32", "https://i.ytimg.com/vi/CIrowsD7QBk/hq720.jpg?sqp=-oaymwEnCNAFEJQDSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCaP33rOoPuD9m3CAKzzpK9GsIZ_Q");

createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 1300000, 2, "4:32", "https://i.ytimg.com/an_webp/NkQF5CLdqow/mqdefault_6s.webp?du=3000&sqp=CJzyvskG&rs=AOn4CLDu_pxyyoR_XcFPF1nr2pb6FzMtSQ");
createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 123, 2, "4:32", "https://i.ytimg.com/an_webp/NkQF5CLdqow/mqdefault_6s.webp?du=3000&sqp=CJzyvskG&rs=AOn4CLDu_pxyyoR_XcFPF1nr2pb6FzMtSQ");
createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 1300000, 1, "4:32", "https://i.ytimg.com/an_webp/NkQF5CLdqow/mqdefault_6s.webp?du=3000&sqp=CJzyvskG&rs=AOn4CLDu_pxyyoR_XcFPF1nr2pb6FzMtSQ");
createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 30000, 2, "4:32", "https://i.ytimg.com/an_webp/NkQF5CLdqow/mqdefault_6s.webp?du=3000&sqp=CJzyvskG&rs=AOn4CLDu_pxyyoR_XcFPF1nr2pb6FzMtSQ");
createCard("Video from Sam Kolder's Youtube Page | Created By Zain Abbas", "Zain Abbas", 1300000, 2, "4:32", "https://i.ytimg.com/an_webp/NkQF5CLdqow/mqdefault_6s.webp?du=3000&sqp=CJzyvskG&rs=AOn4CLDu_pxyyoR_XcFPF1nr2pb6FzMtSQ");