// ============================================
// UNIT V - DYNAMIC WEB DESIGNING
// COMPLETE INTERACTIVE JAVASCRIPT
// ============================================


// ============================================
// 1. QUIZ ANSWERS
// ============================================

const correctAnswers = {
    1: "a",
    2: "b",
    3: "c",
    4: "a",
    5: "b",
    6: "b",
    7: "a",
    8: "b",
    9: "a",
    10: "a"
};


const explanations = {
    1: "HTML stands for HyperText Markup Language. It structures web pages.",

    2: "The <p> element is used to create paragraphs.",

    3: "The <img> element is used to insert images into web pages.",

    4: "The <a> element creates hyperlinks.",

    5: "CSS controls the appearance and presentation of web pages.",

    6: "The <tr> element defines a row in an HTML table.",

    7: "JavaScript adds behaviour and interactivity to web pages.",

    8: "The href attribute specifies the destination of a hyperlink.",

    9: "Adobe Dreamweaver supports website design and site management.",

    10: "The <h1> element represents the highest-level heading."
};


// ============================================
// 2. QUIZ VARIABLES
// ============================================

let score = 0;

let answeredQuestions = [];

const totalQuestions = 10;

const PASS_MARK = 70;


// ============================================
// 3. GET HTML ELEMENTS
// ============================================

function getElement(id) {
    return document.getElementById(id);
}


// ============================================
// 4. UPDATE SCORE AND PROGRESS
// ============================================

function updateQuizProgress() {

    const progress =
        (answeredQuestions.length / totalQuestions) * 100;

    const percentage =
        Math.round((score / totalQuestions) * 100);

    const progressBar = getElement("quizProgressBar");

    const progressText = getElement("quizProgressText");

    const progressContainer = getElement("quizProgress");

    const quizScore = getElement("quizScore");

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    if (progressText) {
        progressText.textContent =
            answeredQuestions.length +
            " / " +
            totalQuestions +
            " questions answered";
    }

    if (progressContainer) {
        progressContainer.setAttribute(
            "aria-valuenow",
            answeredQuestions.length
        );
    }

    if (quizScore) {
        quizScore.textContent =
            "Your Score: " +
            score +
            " / " +
            totalQuestions +
            " (" +
            percentage +
            "%)";
    }
}


// ============================================
// 5. CHECK ANSWERS
// ============================================

function checkAnswer(question, answer, selectedButton) {

    // Require the student's full name before starting the quiz.
    const studentNameInput = getElement("studentName");

    if (!studentNameInput || !studentNameInput.value.trim()) {
        alert("Please enter your full name above the questions before starting the quiz.");
        if (studentNameInput) {
            studentNameInput.focus();
            studentNameInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
        return;
    }

    // Prevent answering twice.

    if (answeredQuestions.includes(question)) {
        return;
    }

    if (!Object.prototype.hasOwnProperty.call(
        correctAnswers,
        question
    )) {
        return;
    }

    const questionCard = document.querySelector(
        '.question[data-question="' + question + '"]'
    );

    // Do not record an answer unless its question exists on the page.
    if (!questionCard) {
        return;
    }

    answeredQuestions.push(question);

    const result = getElement("result" + question);

    // Display explanation

    if (result) {

        let explanation = document.createElement("span");

        explanation.className = "answer-explanation";

        explanation.textContent = explanations[question];

        result.textContent =
            answer === correctAnswers[question]
                ? "Correct! Well done! "
                : "Incorrect! The correct answer is " +
                  correctAnswers[question].toUpperCase() +
                  ". ";

        result.appendChild(explanation);

        result.style.color =
            answer === correctAnswers[question]
                ? "green"
                : "red";
    }

    // Update score

    if (answer === correctAnswers[question]) {
        score++;
    }

    // Disable ONLY buttons belonging to this question

    const buttons = questionCard.querySelectorAll(
        ".answers button"
    );

    buttons.forEach(function(button) {

        button.disabled = true;

        if (button === selectedButton) {
            button.classList.add("selected-answer");
        }

        const buttonAnswer = button.getAttribute("onclick");

        if (
            buttonAnswer &&
            buttonAnswer.includes(
                "'" + correctAnswers[question] + "'"
            )
        ) {
            button.classList.add("correct-answer");
        }
    });

    // Update progress

    updateQuizProgress();

    // Check completion

    if (answeredQuestions.length === totalQuestions) {

        completeQuiz();
    }
}


// ============================================
// 6. COMPLETE QUIZ
// ============================================

function completeQuiz() {

    const percentage =
        Math.round((score / totalQuestions) * 100);

    const quizScore = getElement("quizScore");

    const quizMessage = getElement("quizMessage");

    if (quizScore) {

        quizScore.textContent =
            "QUIZ COMPLETED! FINAL SCORE: " +
            score +
            " / " +
            totalQuestions +
            " (" +
            percentage +
            "%)";
    }

    if (quizMessage) {

        quizMessage.textContent =
            percentage >= PASS_MARK
                ? "Congratulations! You have passed the quiz. Your certificate is ready when you enter your name."
                : "Keep practising! You need at least 70% to qualify for your certificate.";
    }

    showCertificateIfQualified();
}


// ============================================
// 7. GENERATE CERTIFICATE
// ============================================

function showCertificateIfQualified() {

    const certificate = getElement("certificate");

    const studentNameInput = getElement("studentName");

    if (!certificate || !studentNameInput) {
        return;
    }

    const percentage =
        Math.round((score / totalQuestions) * 100);

    const studentName =
        studentNameInput.value.trim();

    // Hide certificate until quiz is completed

    if (answeredQuestions.length !== totalQuestions) {

        certificate.hidden = true;

        return;
    }

    // Check pass mark

    if (percentage < PASS_MARK) {

        certificate.hidden = true;

        return;
    }

    // Require student name

    if (!studentName) {

        certificate.hidden = true;

        const quizMessage = getElement("quizMessage");

        if (quizMessage) {
            quizMessage.textContent =
                "You passed! Please enter your full name to generate your certificate.";
        }

        return;
    }

    // Fill certificate information

    const certificateName = getElement("certificateName");

    const certificateScore = getElement("certificateScore");

    const certificateDate = getElement("certificateDate");

    if (certificateName) {
        certificateName.textContent = studentName;
    }

    if (certificateScore) {

        certificateScore.textContent =
            score +
            " / " +
            totalQuestions +
            " (" +
            percentage +
            "%)";
    }

    if (certificateDate) {

        certificateDate.textContent =
            new Date().toLocaleDateString();
    }

    // SHOW CERTIFICATE

    certificate.hidden = false;

    certificate.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ============================================
// 8. RESTART QUIZ
// ============================================

function restartQuiz() {

    // Reset variables

    score = 0;

    answeredQuestions = [];

    // Reset all question feedback and buttons

    document.querySelectorAll(".question").forEach(
        function(questionCard) {

            const questionNumber =
                questionCard.dataset.question;

            const result =
                getElement("result" + questionNumber);

            if (result) {
                result.textContent = "";
            }

            const buttons =
                questionCard.querySelectorAll(
                    ".answers button"
                );

            buttons.forEach(function(button) {

                button.disabled = false;

                button.classList.remove(
                    "selected-answer",
                    "correct-answer"
                );
            });
        }
    );

    // Hide certificate

    const certificate = getElement("certificate");

    if (certificate) {
        certificate.hidden = true;
    }

    // Reset message and make the quiz ready for another attempt.
    const quizMessage = getElement("quizMessage");

    if (quizMessage) {
        quizMessage.textContent =
            "Your quiz has been restarted. Your name is saved; answer all ten questions to see your result.";
    }

    // Reset score and progress

    updateQuizProgress();

    // Return to top of quiz

    const quiz = getElement("practice");

    if (quiz) {

        quiz.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// ============================================
// 9. STUDENT NAME INPUT
// ============================================

function initialiseStudentName() {

    const studentNameInput = getElement("studentName");

    if (!studentNameInput) {
        console.warn("The studentName input was not found. Add it above the quiz questions.");
        return;
    }

    studentNameInput.addEventListener("input", function () {
        studentNameInput.setCustomValidity(
            studentNameInput.value.trim()
                ? ""
                : "Please enter your full name."
        );

        if (answeredQuestions.length === totalQuestions) {
            showCertificateIfQualified();
        }
    });

    studentNameInput.addEventListener("blur", function () {
        studentNameInput.value = studentNameInput.value.trim();
    });
}


// ============================================
// 10. PRINT CERTIFICATE
// ============================================

function printCertificate() {

    const certificate = getElement("certificate");

    if (!certificate || certificate.hidden) {
        alert("Complete the quiz and qualify for your certificate first.");
        return;
    }

    window.print();
}


// ============================================
// 11. HTML EDITOR
// ============================================

function runPreview() {

    const editor = getElement("htmlEditor");

    const preview = getElement("htmlPreview");

    if (!editor || !preview) {
        return;
    }

    preview.srcdoc = editor.value;
}


function resetExample() {

    const editor = getElement("htmlEditor");

    const preview = getElement("htmlPreview");

    if (!editor || !preview) {
        return;
    }

    editor.value = `<h1>Hello, web designer!</h1>

<p>I am learning HTML in Unit V.</p>

<ul>
    <li>Structure</li>
    <li>Content</li>
    <li>Links</li>
</ul>`;

    runPreview();
}


// ============================================
// 12. MOBILE NAVIGATION
// ============================================

function initialiseNavigation() {

    const menuToggle = getElement("menuToggle");

    const mainNav = getElement("mainNav");

    if (!menuToggle || !mainNav) {
        return;
    }

    menuToggle.addEventListener("click", function() {

        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        mainNav.classList.toggle("open");
    });

    mainNav.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mainNav.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );
        });
    });
}


// ============================================
// 13. BACK TO TOP
// ============================================

function initialiseBackToTop() {

    const button = getElement("backToTop");

    if (!button) {
        return;
    }

    button.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// ============================================
// 14. INITIALISE WEBSITE
// ============================================

function initialiseWebsite() {

    // Initialise quiz

    updateQuizProgress();

    // Restart button

    const restartButton = getElement("restartQuiz");

    if (restartButton) {

        restartButton.addEventListener(
            "click",
            restartQuiz
        );
    }

    // Student name

    initialiseStudentName();

    // Certificate printing

    const printButton = getElement("printCertificate");

    if (printButton) {

        printButton.addEventListener(
            "click",
            printCertificate
        );
    }

    // HTML editor

    const runButton = getElement("runPreview");

    if (runButton) {

        runButton.addEventListener(
            "click",
            runPreview
        );
    }

    const resetButton = getElement("resetEditor");

    if (resetButton) {

        resetButton.addEventListener(
            "click",
            resetExample
        );
    }

    // Initial editor preview

    runPreview();

    // Navigation

    initialiseNavigation();

    // Back to top

    initialiseBackToTop();

    // Current year

    const year = getElement("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Initial certificate state

    const certificate = getElement("certificate");

    if (certificate) {
        certificate.hidden = true;
    }

    console.log(
        "Unit V Dynamic Web Designing website loaded successfully!"
    );
}


// ============================================
// 15. START JAVASCRIPT
// ============================================

window.checkAnswer = checkAnswer;

window.restartQuiz = restartQuiz;

window.runPreview = runPreview;

window.resetExample = resetExample;

window.printCertificate = printCertificate;


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiseWebsite
    );

} else {

    initialiseWebsite();
}