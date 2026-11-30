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

let score = 0;
let answeredQuestions = [];

function checkAnswer(question, answer) {

    // Prevent answering the same question more than once
    if (answeredQuestions.includes(question)) {
        return;
    }

    answeredQuestions.push(question);

    const result = document.getElementById("result" + question);

    if (answer === correctAnswers[question]) {

        score++;

        result.textContent = "Correct! Well done!";

    } else {

        result.textContent = "Incorrect! Please try again next time.";

    }

    // Disable buttons for the answered question
    const questionCard = result.closest(".lesson-card");
    const buttons = questionCard.querySelectorAll("button");

    buttons.forEach(function(button) {
        button.disabled = true;
    });

    // Update the score
    document.getElementById("quizScore").textContent =
        "Your Score: " + score + " / 10";

    // Display a completion message
    if (answeredQuestions.length === 10) {

        document.getElementById("quizScore").textContent =
            "Quiz Completed! Your Final Score: " + score + " / 10";

    }

}

// Display the initial score
document.getElementById("quizScore").textContent = "Your Score: 0 / 10";
