
let lastClickTime = 0;
let reactionTimeRecording = new Array()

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
    let cat = document.getElementById("cat");

    let catStyle = window.getComputedStyle(cat);
    let catWidth = parseFloat(catStyle.width);
    let catHeight = parseFloat(catStyle.height);

    cat.style.width = (catWidth * 0.75) + "px";
    cat.style.height = (catHeight * 0.75) + "px";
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