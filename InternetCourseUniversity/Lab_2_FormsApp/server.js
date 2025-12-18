const express = require('express');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3');

const app = express();
const database = new sqlite3.Database('./database.db');

initDatabase();

app.use(express.static(path.join(__dirname, 'Client')));
app.use(express.urlencoded({ extended: true }));

app.get("/", 
    function(req, res) 
    {
        res.sendFile(path.join(__dirname, "Client", "FormsClient.html"));
    }
);

app.get("/questions",
    function(req, res)
    {
        console.log("Requested questions!");
        const preparedQuestion = prepareQuestionForSending();
        res.send(preparedQuestion);
    }
);

app.get("/results", 
    function (req, res)
    {
        console.log("Requested results!");
        console.log(req.query);
        if ("username" in req.query)
        {
            function send(results)
            {
                if (results !== null)
                {
                    let sendData = JSON.stringify({"correctness" : results});
                    console.log("Sending: " + results);
                    res.send(sendData);
                }
                else
                {
                    res.send(JSON.stringify({"Error" : "Invalid Username!"}));
                }
            }

            accessResultsDatabase(req.query.username, send);
            
        }

        else res.send(JSON.stringify({"Error" : "No username present!"}));
    }
);


app.post("/submit",
    function(req, res)
    {
        const correctness = checkAnswers(req.body);
        console.log(correctness);

        // Adding values to the datatable
        addDatabaseRecord(req.body.username, JSON.stringify(correctness));

        res.sendFile(path.join(__dirname, "Client", "ResultsRequestClient.html"));
    }
);


app.listen(3000);


// FUNCTIONS

function initDatabase()
{
    database.exec(`
        CREATE TABLE IF NOT EXISTS results (
            username TEXT PRIMARY KEY,
            correctness TEXT
        );
    `);
}

function addDatabaseRecord(username, correctness)
{
    const prep = database.prepare(`
            INSERT OR REPLACE INTO results (username, correctness)
            VALUES (?, ?)
        `);
    
    prep.run(username, correctness);

    console.log("Added new data base record: " + username + " " + correctness);
}

function accessResultsDatabase(username, callback)
{
    const prep = database.prepare(`
        SELECT correctness FROM results WHERE username = ?
    `);
    prep.all(username,
        function (err, rows)
        {
            if (err)
            {
                console.error(err);
                return;
            }

            if (rows.length > 0)
            {
                console.log("Found data: " + rows[0].correctness);
                callback(rows[0].correctness);
            }
            else
                callback(null);        
        }
    );

    prep.finalize();
}

function prepareQuestionForSending()
{
    const questions = JSON.parse(fs.readFileSync(path.join(__dirname, "Questions", "questions.json"), "utf8"));
    let trimmedQuestions = [];

    for (let i in questions)
    {
        const question = questions[i];
        let trimmed = {};
        trimmed.name = question.name;
        trimmed.answers = [];

        for (let j in question.answers)
        {
            trimmed.answers.push(question.answers[j].answer);
        }

        trimmedQuestions.push(trimmed);
    }

    return JSON.stringify(trimmedQuestions);
}


function checkAnswers(data)
{
    const questions = JSON.parse(fs.readFileSync(path.join(__dirname, "Questions", "questions.json"), "utf8"));

    let correctnessMatrix = [];

    for (let i in questions)
    {
        let correctFlag = true;
        const question = questions[i];

        if (!(question.name in data)) correctFlag = false;

        if (correctFlag)
        {
            for (let j in question.answers)
            {
                const answerEntry = question.answers[j];

                if (! answerEntry.correct &&  (data[question.name].includes(answerEntry.answer))) correctFlag = false;
                if (  answerEntry.correct && !(data[question.name].includes(answerEntry.answer))) correctFlag = false;
            }
        }

        correctnessMatrix.push(correctFlag);
    }

    return correctnessMatrix;
}