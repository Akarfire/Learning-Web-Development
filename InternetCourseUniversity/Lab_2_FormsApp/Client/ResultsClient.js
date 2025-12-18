let username = "";

document.addEventListener("DOMContentLoaded", onFileLoaded);

function onFileLoaded()
{
    const usernameInput = document.getElementById("username");
    usernameInput.addEventListener("change",
        function (event)
        {
            username = usernameInput.value;
        }
    );

    const viewButton = document.getElementById("view-button");
    viewButton.addEventListener("click",
        function ()
        {
            if (username !== "") fetchResults();
        }
    );
}


function fillTable(correctness)
{
    const table = document.getElementById("table");

    let html = "";
    html += '<tr><th>Question</th><th>Correct?</th></tr>';
    
    let array = JSON.parse(correctness);

    let sum = 0;
    array.forEach((item, index) =>
    {
        sum += item ? 1 : 0;
        html += `<tr><td>${index + 1}</td><td>${item ? "Yes" : "No"}</td></tr>`;
    });

    table.innerHTML = html;

    const markText = document.getElementById("mark");
    markText.textContent = "Your mark: " + (sum / array.length) * 5;
}


function fetchResults()
{
    let fetchPromize = fetch(`/results?username=${encodeURIComponent(username)}`);
    fetchPromize.then(
        function (res) 
        {
            let jsonPromize = res.json();
            jsonPromize.then( 
                function (data)
                {
                    console.log(data);

                    if ("Error" in data) alert(data.Error);
                    else fillTable(data.correctness);
                }
            );
        }
    );
}