// HTML PRACTICE QUIZ

const correctAnswers = {
    1: "a",
    2: "b",
    3: "a",
    4: "a",
    5: "a",
    6: "b",
    7: "a",
    8: "b",
    9: "a",
    10: "a"
};

const explanations = {
    1: "HTML stands for HyperText Markup Language. It is used to structure web pages.",
    2: "The <p> tag is used to create paragraphs in HTML.",
    3: "The <img> tag is used to display images on a web page.",
    4: "The <a> tag creates hyperlinks to other web pages.",
    5: "CSS is used to style web pages and control their appearance.",
    6: "The <tr> tag defines a row in an HTML table.",
    7: "JavaScript adds interactivity and dynamic behaviour to web pages.",
    8: "The href attribute specifies the destination of a hyperlink.",
    9: "Adobe Dreamweaver is software used to create and manage websites.",
    10: "The <h1> tag represents the highest-level heading in HTML."
};

let score = 0;
let answeredQuestions = [];

function checkAnswer(question, answer) {

    if (answeredQuestions.includes(question)) {
        return;
    }

    answeredQuestions.push(question);

    // DISPLAY EXPLANATION

    document.getElementById("explanation" + question).textContent =
        explanations[question];

    // UPDATE PROGRESS

    const progress = (answeredQuestions.length / 10) * 100;

    document.getElementById("quizProgressBar").style.width =
        progress + "%";

    document.getElementById("quizProgressText").textContent =
        "Progress: " + answeredQuestions.length + " / 10 questions answered";

    const result = document.getElementById("result" + question);

    if (answer === correctAnswers[question]) {

        score++;

        result.textContent = "Correct! Well done!";

    } else {

        result.textContent = "Incorrect! Please try again next time.";

    }

    // DISABLE ANSWER BUTTONS

    const questionCard = result.closest(".lesson-card");
    const buttons = questionCard.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    // UPDATE SCORE

    const percentage = (score / 10) * 100;

    document.getElementById("quizScore").textContent =
        "Your Score: " + score + " / 10 (" + percentage + "%)";

    // COMPLETE QUIZ

    if (answeredQuestions.length === 10) {

        document.getElementById("quizScore").textContent =
            "Quiz Completed! Your Final Score: " +
            score + " / 10 (" + percentage + "%)";

        showCertificateIfQualified(percentage);
    }
}


// CERTIFICATE FUNCTION

function showCertificateIfQualified(percentage) {

    const studentNameInput = document.getElementById("studentName");
    const studentName = studentNameInput.value.trim();

    const certificateArea = document.getElementById("certificateArea");

    if (!studentName) {

        certificateArea.style.display = "none";

        alert("Please enter your full name to receive your certificate.");

        studentNameInput.focus();

        return;
    }

    if (percentage >= 70) {

        document.getElementById("certificateName").textContent =
            studentName;

        document.getElementById("certificateScore").textContent =
            "Final Score: " + score + " / 10 (" + percentage + "%)";

        document.getElementById("certificateDate").textContent =
            "Date of Completion: " + new Date().toLocaleDateString();

        certificateArea.style.display = "block";

    } else {

        certificateArea.style.display = "none";

        alert(
            "You scored below 70%. Keep practising and try again to earn your certificate!"
        );
    }
}


// INITIAL SCORE AND PROGRESS

document.getElementById("quizScore").textContent =
    "Your Score: 0 / 10 (0%)";

document.getElementById("quizProgressBar").style.width = "0%";

document.getElementById("quizProgressText").textContent =
    "Progress: 0 / 10 questions answered";


// RESTART QUIZ

function restartQuiz() {

    score = 0;
    answeredQuestions = [];

    for (let i = 1; i <= 10; i++) {

        const result = document.getElementById("result" + i);

        result.textContent = "";

        const explanation = document.getElementById("explanation" + i);

        if (explanation) {
            explanation.textContent = "";
        }

        const questionCard = result.closest(".lesson-card");

        const buttons = questionCard.querySelectorAll("button");

        buttons.forEach(function(button) {
            button.disabled = false;
        });
    }

    document.getElementById("quizScore").textContent =
        "Your Score: 0 / 10 (0%)";

    document.getElementById("quizProgressBar").style.width = "0%";

    document.getElementById("quizProgressText").textContent =
        "Progress: 0 / 10 questions answered";

    // HIDE OLD CERTIFICATE

    document.getElementById("certificateArea").style.display = "none";
}


// AUTOMATICALLY ISSUE CERTIFICATE IF NAME IS ENTERED LATER

document.getElementById("studentName").addEventListener("change", function() {

    if (answeredQuestions.length === 10) {

        const percentage = (score / 10) * 100;

        showCertificateIfQualified(percentage);
    }
});
