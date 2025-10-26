
let lastClickTime = 0;
let reactionTimeRecording = new Array()

let timesClicked = 0;

// Wait for the HTML file to be fully loaded before running the code
document.addEventListener("DOMContentLoaded", onFileLoaded);

function onFileLoaded()
{
    window.addEventListener("resize", onWindowResized);

    let now = new Date();
    lastClickTime = now.getTime();

    let cat = document.getElementById("cat");
    initCat(cat);

    cat.addEventListener("mouseenter", onCatHovered);
    cat.addEventListener("mouseenter", updateScore);

    cat.addEventListener("click", onCatClicked);
}


function onWindowResized()
{
    let cat = document.getElementById("cat");

    initCat(cat);
}

function initCat(cat)
{
    let catStyle = window.getComputedStyle(cat);
    let catWidth = parseFloat(catStyle.width);
    let catHeight = parseFloat(catStyle.height);

    cat.style.top = (window.innerHeight / 2 - (catHeight / 2) + 100) + "px";
    cat.style.left = (window.innerWidth / 2 - (catWidth / 2)) + "px";
}

function onCatHovered()
{
    setTimeout(moveCatRandomly, 65);
}

function moveCatRandomly()
{
    let cat = document.getElementById("cat");

    let catStyle = window.getComputedStyle(cat);
    let catWidth = parseFloat(catStyle.width);
    let catHeight = parseFloat(catStyle.height);

    let newX = Math.random() * (window.innerWidth - catWidth);
    let newY = Math.random() * (window.innerHeight - catHeight);

    cat.style.left = newX + "px";
    cat.style.top = newY + "px";
}

function onCatClicked()
{
    timesClicked++;

    let cat = document.getElementById("cat");

    let catStyle = window.getComputedStyle(cat);
    let catWidth = parseFloat(catStyle.width);
    let catHeight = parseFloat(catStyle.height);

    cat.style.width = (catWidth * 0.65) + "px";
    cat.style.height = (catHeight * 0.65) + "px";

    updateMessage();
}

function updateMessage()
{
    let message = document.getElementById("message");

    switch(timesClicked)
    {
        case 0: message.textContent = "Click it!"; message.style.color = "rgb(255, 255, 255)"; break;
        case 1: message.textContent = "Not so fast!"; setMessageColor(message, 48, 242, 48); break;
        case 2: message.textContent = "You can't catch a cat like that!"; setMessageColor(message, 242, 48, 48); break;
        case 3: message.textContent = "So fast!"; setMessageColor(message, 255, 204, 0); break;
        case 4: message.textContent = "Almost there!"; setMessageColor(message, 255, 47, 200); break;
        case 5: message.textContent = "You Got Him!"; setMessageColor(message, 255, 255, 255); victory(); break;
        default: break;
    }
}

function setMessageColor(message, r, g, b)
{
    let shadowR = r / 2;
    let shadowB = b / 2;
    let shadowG = g / 2;

    message.style.color = `rgb(${r}, ${g}, ${b})`;
    
    message.style.textShadow = `0px 2px rgba(${shadowR}, ${shadowG}, ${shadowB}, 0.5)`;
}

function updateScore()
{
    let scoreText = document.getElementById("score_text");

    let now = new Date();
    let reactionTime = now.getTime() - lastClickTime;
    lastClickTime = now.getTime();

    reactionTimeRecording.push(reactionTime);

    if (reactionTimeRecording.length > 10)
        reactionTimeRecording.shift();

    let average = 0;
    for (let i = 0; i < reactionTimeRecording.length; i++)
        average += reactionTimeRecording[i];

    average /= reactionTimeRecording.length;

    scoreText.textContent = `Average Reaction Time: ${(average / 1000).toFixed(3)}s`; 
}

function victory()
{
    let cat = document.getElementById("cat");
    initCat(cat);
    
    cat.style.width = 360 + "px";
    cat.style.height = 360 + "px";

    let victoryScreen = document.getElementById("victory_screen");
    let container = document.getElementById("movie_slot");
    
    let clone = victoryScreen.content.cloneNode(true).querySelector(".victory_div");


    container.appendChild(clone);

    // Force a small delay so browser registers the initial style
    requestAnimationFrame(() => clone.classList.add("show"));
}