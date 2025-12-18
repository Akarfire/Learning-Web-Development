// Wait for the HTML file to be fully loaded before running the code
document.addEventListener("DOMContentLoaded", onFileLoaded);

function onFileLoaded()
{
    let fetchPromize = fetch("/questions");
    fetchPromize.then(function (res) 
        {
            let jsonPromize = res.json();
            jsonPromize.then( function (data)
            {
                console.log(data);
                fillQuestions(data);
            });
        });

    const resultsTableButton = document.getElementById("results-button");
    resultsTableButton.addEventListener("click", 
        function () 
        {
            window.location.href = "./ResultsRequestClient.html";
        }
    );
}

function fillQuestions(questions)
{
    let newHTML = "";

    for (let key in questions)
    {
        const question = questions[key];
        const questionName = question.name;

        let answersHTML = "";
        for (let key in question.answers)
        {
            const answer = question.answers[key];
            answersHTML += `
                <div class="answer-div">
                    <input class="answer-check" type="checkbox" name="${questionName}[]" value="${answer}">
                    <p class="anwser-text">${answer}</p>
                </div>`;
        }

        let questionHTML = `
                <div class="question-div">
                    <p class="question-text">${questionName}</p>
                    <div class="answer-container">
                        
                        ${answersHTML}

                    </div>
                </div>`;

        newHTML += questionHTML;
    }

    const questionContainer = document.getElementById("question-container");
    questionContainer.innerHTML = newHTML;
}