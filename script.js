// ======================================================
// UNIT V - DYNAMIC WEB DESIGNING
// ENHANCED WEBSITE JAVASCRIPT
// ======================================================

"use strict";

// ======================================================
// 1. QUIZ CONFIGURATION
// ======================================================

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
    3: "The <img> element inserts images into web pages.",
    4: "The <a> element creates hyperlinks.",
    5: "CSS controls the appearance and presentation of web pages.",
    6: "The <tr> element defines a row in an HTML table.",
    7: "JavaScript adds behaviour and interactivity to web pages.",
    8: "The href attribute specifies the destination of a hyperlink.",
    9: "Adobe Dreamweaver supports website design and site management.",
    10: "The <h1> element represents the highest-level heading."
};

const TOTAL_QUESTIONS = 10;
const PASS_MARK = 70;
const TOTAL_LESSONS = 25;

const STORAGE = {
    name: "unitV_student_name",
    completed: "unitV_completed_lessons",
    theme: "unitV_theme",
    bestScore: "unitV_best_score",
    attempts: "unitV_quiz_attempts",
    lastScore: "unitV_last_score"
};

let score = 0;
let answeredQuestions = [];
let quizFinished = false;


// ======================================================
// 2. GENERAL HELPER FUNCTIONS
// ======================================================

function getElement(id) {
    return document.getElementById(id);
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        console.warn("Unable to save browser progress.", error);
    }
}

function getCompletedLessons() {
    try {
        const saved = JSON.parse(
            readStorage(STORAGE.completed, "[]")
        );

        return Array.isArray(saved) ? saved : [];

    } catch (error) {
        return [];
    }
}


// ======================================================
// 3. STUDENT DASHBOARD
// ======================================================

function createDashboard() {

    if (getElement("studentDashboard")) return;

    const dashboard = document.createElement("section");

    dashboard.id = "studentDashboard";
    dashboard.className = "section student-dashboard-section";

    dashboard.innerHTML = `

        <div class="dashboard-heading">

            <div>
                <p class="eyebrow">YOUR LEARNING SPACE</p>

                <h2>Student Learning Dashboard</h2>

                <p class="muted">
                    Track your lessons, achievements and quiz performance.
                </p>
            </div>

            <span class="dashboard-badge">
                ✦ UNIT V
            </span>

        </div>


        <div class="dashboard-welcome">

            <div>

                <span class="dashboard-kicker">
                    WELCOME BACK
                </span>

                <h3 id="dashboardGreeting">
                    Welcome, learner!
                </h3>

                <p>
                    Your learning progress is saved on this device.
                </p>

            </div>

            <a class="btn primary" href="#html">
                Continue Learning →
            </a>

        </div>


        <div class="dashboard-stats">

            <article class="dashboard-stat">

                <span class="dashboard-stat-icon">📚</span>

                <strong id="lessonsCompleted">0 / 25</strong>

                <span>Lessons completed</span>

            </article>


            <article class="dashboard-stat">

                <span class="dashboard-stat-icon">📈</span>

                <strong id="learningPercentage">0%</strong>

                <span>Learning progress</span>

            </article>


            <article class="dashboard-stat">

                <span class="dashboard-stat-icon">🏆</span>

                <strong id="achievementCount">0</strong>

                <span>Achievements earned</span>

            </article>


            <article class="dashboard-stat">

                <span class="dashboard-stat-icon">✍️</span>

                <strong id="bestQuizScore">—</strong>

                <span>Best quiz result</span>

            </article>

        </div>


        <div class="dashboard-progress-card">

            <div class="dashboard-progress-label">

                <strong>Course Completion</strong>

                <span id="dashboardProgressLabel">
                    0 of 25 topics completed
                </span>

            </div>

            <div
                class="dashboard-progress-track"
                id="dashboardProgress"
                role="progressbar"
                aria-valuemin="0"
                aria-valuemax="25"
                aria-valuenow="0"
            >

                <span id="dashboardProgressBar"></span>

            </div>

            <p class="muted">
                Mark lessons as completed after studying them.
            </p>

        </div>


        <div class="achievement-area">

            <h3>Your Achievements</h3>

            <div
                class="achievement-list"
                id="achievementList"
            ></div>

        </div>

    `;

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.insertAdjacentElement("afterend", dashboard);

    } else {

        document.querySelector("main")?.prepend(dashboard);

    }

}


// ======================================================
// 4. LESSON PROGRESS TRACKING
// ======================================================

function getLessonUnits() {

    const units = [];

    // HTML lessons 1–5

    document.querySelectorAll("#html .lesson")
        .forEach((node, index) => {

            units.push({
                id: `html-${index + 1}`,
                node: node
            });

        });


    // HTML elements 6–15

    document.querySelectorAll("#elements .card")
        .forEach((node, index) => {

            units.push({
                id: `element-${index + 6}`,
                node: node
            });

        });


    // Dreamweaver topics 16–23

    document.querySelectorAll("#dreamweaver .grid .card")
        .forEach((node, index) => {

            units.push({
                id: `dreamweaver-${index + 16}`,
                node: node
            });

        });


    // Final combined topics 24–25

    const finalPanel = document.querySelector(
        "#dreamweaver > .panel:last-child"
    );

    if (finalPanel) {

        units.push({
            id: "dreamweaver-24",
            node: finalPanel
        });

        units.push({
            id: "dreamweaver-25",
            node: finalPanel
        });

    }

    return units.slice(0, TOTAL_LESSONS);

}


function addLessonCompletionControls() {

    const lessons = getLessonUnits();

    lessons.forEach(unit => {

        if (
            unit.node.querySelector(
                `[data-completion-id="${unit.id}"]`
            )
        ) {
            return;
        }

        const button = document.createElement("button");

        button.type = "button";

        button.className = "lesson-complete-btn";

        button.dataset.completionId = unit.id;

        button.textContent = "Mark as completed ✓";

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", function () {

            toggleLesson(unit.id);

        });

        unit.node.appendChild(button);

    });

    refreshLessonButtons();

}


function toggleLesson(id) {

    const completed = getCompletedLessons();

    const index = completed.indexOf(id);

    if (index >= 0) {

        completed.splice(index, 1);

    } else {

        completed.push(id);

    }

    writeStorage(
        STORAGE.completed,
        JSON.stringify(completed)
    );

    refreshLessonButtons();

    updateDashboard();

}


function refreshLessonButtons() {

    const completed = getCompletedLessons();

    document.querySelectorAll("[data-completion-id]")
        .forEach(button => {

            const isDone = completed.includes(
                button.dataset.completionId
            );

            button.classList.toggle(
                "is-complete",
                isDone
            );

            button.textContent = isDone
                ? "Completed ✓ (undo)"
                : "Mark as completed ✓";

            button.setAttribute(
                "aria-pressed",
                String(isDone)
            );

        });

}


// ======================================================
// 5. ACHIEVEMENTS
// ======================================================

function getAchievements(completedCount, bestScore) {

    return [

        {
            title: "First Steps",
            detail: "Complete your first topic.",
            earned: completedCount >= 1,
            icon: "🌱"
        },

        {
            title: "Getting Started",
            detail: "Complete five topics.",
            earned: completedCount >= 5,
            icon: "📘"
        },

        {
            title: "Halfway There",
            detail: "Complete 13 topics.",
            earned: completedCount >= 13,
            icon: "⭐"
        },

        {
            title: "Course Explorer",
            detail: "Complete all 25 topics.",
            earned: completedCount >= 25,
            icon: "🎓"
        },

        {
            title: "Quiz Achiever",
            detail: "Score at least 70%.",
            earned: bestScore >= PASS_MARK,
            icon: "🏆"
        },

        {
            title: "Perfect Score",
            detail: "Earn 100% in the quiz.",
            earned: bestScore === 100,
            icon: "💎"
        }

    ];

}


// ======================================================
// 6. UPDATE DASHBOARD
// ======================================================

function updateDashboard() {

    const completedCount = Math.min(
        getCompletedLessons().length,
        TOTAL_LESSONS
    );

    const percentage = Math.round(
        (completedCount / TOTAL_LESSONS) * 100
    );

    const bestScore = Number(
        readStorage(STORAGE.bestScore, "0")
    );

    const name = readStorage(
        STORAGE.name,
        ""
    ).trim();


    if (getElement("dashboardGreeting")) {

        getElement("dashboardGreeting").textContent =
            name ? `Welcome, ${name}!` : "Welcome, learner!";

    }


    if (getElement("lessonsCompleted")) {

        getElement("lessonsCompleted").textContent =
            `${completedCount} / ${TOTAL_LESSONS}`;

    }


    if (getElement("learningPercentage")) {

        getElement("learningPercentage").textContent =
            `${percentage}%`;

    }


    if (getElement("bestQuizScore")) {

        getElement("bestQuizScore").textContent =
            bestScore ? `${bestScore}%` : "—";

    }


    if (getElement("dashboardProgressLabel")) {

        getElement("dashboardProgressLabel").textContent =
            `${completedCount} of ${TOTAL_LESSONS} topics completed`;

    }


    if (getElement("dashboardProgressBar")) {

        getElement("dashboardProgressBar").style.width =
            `${percentage}%`;

    }


    if (getElement("dashboardProgress")) {

        getElement("dashboardProgress").setAttribute(
            "aria-valuenow",
            String(completedCount)
        );

    }


    const achievements = getAchievements(
        completedCount,
        bestScore
    );

    const earnedCount = achievements.filter(
        item => item.earned
    ).length;


    if (getElement("achievementCount")) {

        getElement("achievementCount").textContent =
            String(earnedCount);

    }


    const list = getElement("achievementList");

    if (list) {

        list.innerHTML = achievements.map(item => `

            <article class="achievement ${item.earned ? "earned" : "locked"}">

                <span class="achievement-icon">
                    ${item.earned ? item.icon : "🔒"}
                </span>

                <span>

                    <strong>${item.title}</strong>

                    <small>${item.detail}</small>

                </span>

                <b>
                    ${item.earned ? "EARNED" : "LOCKED"}
                </b>

            </article>

        `).join("");

    }

}


// ======================================================
// 7. DARK AND LIGHT MODE
// ======================================================

function initialiseTheme() {

    const header = document.querySelector(".header");

    if (!header || getElement("themeToggle")) return;

    const button = document.createElement("button");

    button.id = "themeToggle";

    button.type = "button";

    button.className = "theme-toggle";

    button.setAttribute(
        "aria-label",
        "Switch colour theme"
    );

    button.addEventListener("click", toggleTheme);

    header.appendChild(button);

    const savedTheme = readStorage(
        STORAGE.theme,
        "light"
    );

    applyTheme(savedTheme);

}


function applyTheme(theme) {

    document.documentElement.dataset.theme =
        theme === "dark" ? "dark" : "light";

    const button = getElement("themeToggle");

    if (button) {

        button.textContent =
            theme === "dark"
                ? "☀ Light mode"
                : "☾ Dark mode";

        button.setAttribute(
            "aria-pressed",
            String(theme === "dark")
        );

    }

}


function toggleTheme() {

    const current =
        document.documentElement.dataset.theme || "light";

    const next =
        current === "dark" ? "light" : "dark";

    applyTheme(next);

    writeStorage(STORAGE.theme, next);

}


// ======================================================
// 8. QUIZ PROGRESS
// ======================================================

function updateQuizProgress() {

    const progress =
        (answeredQuestions.length / TOTAL_QUESTIONS) * 100;

    const percentage =
        Math.round((score / TOTAL_QUESTIONS) * 100);

    const bar = getElement("quizProgressBar");

    const text = getElement("quizProgressText");

    const container = getElement("quizProgress");

    const scoreDisplay = getElement("quizScore");


    if (bar) {

        bar.style.width = `${progress}%`;

    }


    if (text) {

        text.textContent =
            `${answeredQuestions.length} / ${TOTAL_QUESTIONS} questions answered`;

    }


    if (container) {

        container.setAttribute(
            "aria-valuenow",
            String(answeredQuestions.length)
        );

    }


    if (scoreDisplay) {

        scoreDisplay.textContent =
            `Your Score: ${score} / ${TOTAL_QUESTIONS} (${percentage}%)`;

    }

}


// ======================================================
// 9. CHECK QUIZ ANSWERS
// ======================================================

function checkAnswer(question, answer, selectedButton) {

    const nameInput = getElement("studentName");


    if (!nameInput || !nameInput.value.trim()) {

        alert(
            "Please enter your full name above the questions before starting the quiz."
        );

        nameInput?.focus();

        return;

    }


    if (
        quizFinished ||
        answeredQuestions.includes(question)
    ) {
        return;
    }


    const questionCard = document.querySelector(
        `.question[data-question="${question}"]`
    );

    if (!questionCard) return;


    answeredQuestions.push(question);

    const isCorrect =
        answer === correctAnswers[question];

    if (isCorrect) {

        score++;

    }


    const result = getElement(`result${question}`);

    if (result) {

        result.replaceChildren();

        const status = document.createElement("strong");

        status.textContent = isCorrect
            ? "Correct! Well done. "
            : `Incorrect. The correct answer is ${correctAnswers[question].toUpperCase()}. `;

        const explanation = document.createElement("span");

        explanation.className = "answer-explanation";

        explanation.textContent = explanations[question];

        result.append(status, explanation);

        result.classList.toggle("good", isCorrect);

        result.classList.toggle("bad", !isCorrect);

    }


    questionCard.querySelectorAll(".answers button")
        .forEach(button => {

            button.disabled = true;

            if (button === selectedButton) {

                button.classList.add("selected-answer");

            }

            const onclickText =
                button.getAttribute("onclick") || "";

            if (
                onclickText.includes(
                    `'${correctAnswers[question]}'`
                )
            ) {

                button.classList.add("correct-answer");

            }

        });


    updateQuizProgress();


    if (answeredQuestions.length === TOTAL_QUESTIONS) {

        completeQuiz();

    }

}


// ======================================================
// 10. COMPLETE QUIZ
// ======================================================

function completeQuiz() {

    quizFinished = true;

    const percentage = Math.round(
        (score / TOTAL_QUESTIONS) * 100
    );

    const name =
        getElement("studentName")?.value.trim() || "";


    const previousBest = Number(
        readStorage(STORAGE.bestScore, "0")
    );


    writeStorage(
        STORAGE.lastScore,
        String(percentage)
    );


    writeStorage(
        STORAGE.bestScore,
        String(Math.max(previousBest, percentage))
    );


    writeStorage(
        STORAGE.attempts,
        String(
            Number(readStorage(STORAGE.attempts, "0")) + 1
        )
    );


    const scoreDisplay = getElement("quizScore");

    const message = getElement("quizMessage");


    if (scoreDisplay) {

        scoreDisplay.textContent =
            `QUIZ COMPLETED! FINAL SCORE: ${score} / ${TOTAL_QUESTIONS} (${percentage}%)`;

    }


    if (message) {

        message.textContent =
            percentage >= PASS_MARK
                ? `Congratulations, ${name}! You passed. Your certificate is ready below.`
                : "Keep practising! You need at least 70% to qualify for your certificate. Restart the quiz and try again.";

    }


    showCertificateIfQualified();

    updateDashboard();

}


// ======================================================
// 11. CERTIFICATE
// ======================================================

function showCertificateIfQualified() {

    const certificate = getElement("certificate");

    const nameInput = getElement("studentName");


    if (!certificate || !nameInput) return;


    const percentage = Math.round(
        (score / TOTAL_QUESTIONS) * 100
    );

    const name = nameInput.value.trim();


    if (
        !quizFinished ||
        percentage < PASS_MARK ||
        !name
    ) {

        certificate.hidden = true;

        return;

    }


    if (getElement("certificateName")) {

        getElement("certificateName").textContent = name;

    }


    if (getElement("certificateScore")) {

        getElement("certificateScore").textContent =
            `${score} / ${TOTAL_QUESTIONS} (${percentage}%)`;

    }


    if (getElement("certificateDate")) {

        getElement("certificateDate").textContent =
            new Date().toLocaleDateString();

    }


    certificate.hidden = false;

    certificate.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// ======================================================
// 12. RESTART QUIZ
// ======================================================

function restartQuiz() {

    score = 0;

    answeredQuestions = [];

    quizFinished = false;


    document.querySelectorAll(".question")
        .forEach(questionCard => {

            const number = questionCard.dataset.question;

            const result = getElement(`result${number}`);


            if (result) {

                result.textContent = "";

                result.classList.remove("good", "bad");

            }


            questionCard.querySelectorAll(".answers button")
                .forEach(button => {

                    button.disabled = false;

                    button.classList.remove(
                        "selected-answer",
                        "correct-answer"
                    );

                });

        });


    const certificate = getElement("certificate");

    if (certificate) {

        certificate.hidden = true;

    }


    const message = getElement("quizMessage");

    if (message) {

        message.textContent =
            "Your quiz has been restarted. Your name is saved. Answer all ten questions to see your new result.";

    }


    updateQuizProgress();


    getElement("practice")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ======================================================
// 13. STUDENT NAME
// ======================================================

function initialiseStudentName() {

    const input = getElement("studentName");

    if (!input) return;


    input.value = readStorage(
        STORAGE.name,
        ""
    );


    input.addEventListener("input", () => {

        writeStorage(
            STORAGE.name,
            input.value.trim()
        );

        updateDashboard();

        if (quizFinished) {

            showCertificateIfQualified();

        }

    });


    input.addEventListener("blur", () => {

        input.value = input.value.trim();

        writeStorage(
            STORAGE.name,
            input.value
        );

    });

}


// ======================================================
// 14. PRINT CERTIFICATE
// ======================================================

function printCertificate() {

    const certificate = getElement("certificate");

    if (!certificate || certificate.hidden) {

        alert(
            "Complete the quiz and score at least 70% to print your certificate."
        );

        return;

    }

    window.print();

}


// ======================================================
// 15. HTML PLAYGROUND
// ======================================================

const DEFAULT_HTML_EXAMPLE = `<h1>Hello, web designer!</h1>

<p>I am learning HTML in Unit V.</p>

<ul>
    <li>Structure</li>
    <li>Content</li>
    <li>Links</li>
</ul>`;


function runPreview() {

    const editor = getElement("htmlEditor");

    const preview = getElement("htmlPreview");

    if (!editor || !preview) return;

    preview.srcdoc = editor.value;

}


function resetExample() {

    const editor = getElement("htmlEditor");

    if (!editor) return;

    editor.value = DEFAULT_HTML_EXAMPLE;

    runPreview();

}


// ======================================================
// 16. MOBILE NAVIGATION
// ======================================================

function initialiseNavigation() {

    const toggle = getElement("menuToggle");

    const nav = getElement("mainNav");


    if (!toggle || !nav) return;


    toggle.addEventListener("click", () => {

        const expanded =
            toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute(
            "aria-expanded",
            String(!expanded)
        );

        nav.classList.toggle("open", !expanded);

    });


    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

            toggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// ======================================================
// 17. BACK TO TOP
// ======================================================

function initialiseBackToTop() {

    const button = getElement("backToTop");

    if (!button) return;


    const updateVisibility = () => {

        button.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    };


    window.addEventListener(
        "scroll",
        updateVisibility,
        { passive: true }
    );


    updateVisibility();


    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ======================================================
// 18. WEBSITE INITIALISATION
// ======================================================

function initialiseWebsite() {

    createDashboard();

    initialiseTheme();

    initialiseStudentName();

    addLessonCompletionControls();

    updateDashboard();


    updateQuizProgress();


    getElement("restartQuiz")
        ?.addEventListener("click", restartQuiz);


    getElement("printCertificate")
        ?.addEventListener("click", printCertificate);


    getElement("runPreview")
        ?.addEventListener("click", runPreview);


    getElement("resetEditor")
        ?.addEventListener("click", resetExample);


    runPreview();

    initialiseNavigation();

    initialiseBackToTop();


    const year = getElement("currentYear");

    if (year) {

        year.textContent = String(
            new Date().getFullYear()
        );

    }


    const certificate = getElement("certificate");

    if (certificate) {

        certificate.hidden = true;

    }


    console.log(
        "Unit V Dynamic Web Designing website loaded successfully."
    );

}


// ======================================================
// 19. GLOBAL FUNCTIONS
// ======================================================

window.checkAnswer = checkAnswer;

window.restartQuiz = restartQuiz;

window.runPreview = runPreview;

window.resetExample = resetExample;

window.printCertificate = printCertificate;


// ======================================================
// 20. START WEBSITE
// ======================================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiseWebsite
    );

} else {

    initialiseWebsite();

}
// ======================================================
// 21. ADDITIONAL PRACTICE CENTRE
// ======================================================

const additionalQuestionBank = [

    // ==================================================
    // HTML - 10 QUESTIONS
    // ==================================================

    {
        topic: "HTML",
        level: "Easy",
        question: "What is the main purpose of HTML?",
        options: ["To structure web pages", "To edit images", "To manage databases", "To create operating systems"],
        answer: 0,
        explanation: "HTML provides the structure and content of web pages."
    },
    {
        topic: "HTML",
        level: "Easy",
        question: "Which declaration identifies an HTML5 document?",
        options: ["<html5>", "<!DOCTYPE html>", "<doctype>", "<document>"],
        answer: 1,
        explanation: "<!DOCTYPE html> tells the browser that the document uses HTML5."
    },
    {
        topic: "HTML",
        level: "Easy",
        question: "Which element contains the visible page content?",
        options: ["<head>", "<title>", "<body>", "<meta>"],
        answer: 2,
        explanation: "The body element contains the content displayed on the web page."
    },
    {
        topic: "HTML",
        level: "Easy",
        question: "Which element creates a line break?",
        options: ["<br>", "<p>", "<hr>", "<line>"],
        answer: 0,
        explanation: "The <br> element inserts a line break."
    },
    {
        topic: "HTML",
        level: "Intermediate",
        question: "Which attribute provides alternative text for an image?",
        options: ["src", "alt", "href", "title"],
        answer: 1,
        explanation: "The alt attribute describes an image for accessibility and when the image cannot load."
    },
    {
        topic: "HTML",
        level: "Intermediate",
        question: "Which element creates an ordered list?",
        options: ["<ul>", "<li>", "<ol>", "<list>"],
        answer: 2,
        explanation: "The <ol> element creates a numbered or ordered list."
    },
    {
        topic: "HTML",
        level: "Intermediate",
        question: "Where is the page title normally defined?",
        options: ["Inside <body>", "Inside <head>", "Inside <footer>", "Inside <main>"],
        answer: 1,
        explanation: "The <title> element is placed inside the document's <head>."
    },
    {
        topic: "HTML",
        level: "Advanced",
        question: "Which element represents the main content of a document?",
        options: ["<main>", "<aside>", "<small>", "<label>"],
        answer: 0,
        explanation: "The semantic <main> element identifies the dominant content of a page."
    },
    {
        topic: "HTML",
        level: "Advanced",
        question: "Which attribute makes a form field mandatory?",
        options: ["checked", "selected", "required", "disabled"],
        answer: 2,
        explanation: "The required attribute prevents form submission until the field is completed."
    },
    {
        topic: "HTML",
        level: "Advanced",
        question: "Which element is used to group related form controls?",
        options: ["<fieldset>", "<section>", "<article>", "<summary>"],
        answer: 0,
        explanation: "The <fieldset> element groups related form controls, usually with a <legend>."
    },


    // ==================================================
    // HTML ELEMENTS - 10 QUESTIONS
    // ==================================================

    {
        topic: "HTML Elements",
        level: "Easy",
        question: "Which element creates the largest standard heading?",
        options: ["<h6>", "<h1>", "<heading>", "<head>"],
        answer: 1,
        explanation: "<h1> represents the highest-level heading."
    },
    {
        topic: "HTML Elements",
        level: "Easy",
        question: "Which element creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explanation: "The anchor element <a> creates hyperlinks."
    },
    {
        topic: "HTML Elements",
        level: "Easy",
        question: "Which element is used to display an image?",
        options: ["<picturefile>", "<image>", "<img>", "<src>"],
        answer: 2,
        explanation: "The <img> element embeds an image in a web page."
    },
    {
        topic: "HTML Elements",
        level: "Easy",
        question: "Which element defines a table row?",
        options: ["<td>", "<th>", "<tr>", "<table-row>"],
        answer: 2,
        explanation: "The <tr> element defines a row in an HTML table."
    },
    {
        topic: "HTML Elements",
        level: "Intermediate",
        question: "Which element defines a table header cell?",
        options: ["<td>", "<th>", "<tr>", "<theadcell>"],
        answer: 1,
        explanation: "The <th> element defines a header cell in a table."
    },
    {
        topic: "HTML Elements",
        level: "Intermediate",
        question: "Which attribute specifies a hyperlink destination?",
        options: ["src", "alt", "href", "target"],
        answer: 2,
        explanation: "The href attribute specifies the URL or destination of a hyperlink."
    },
    {
        topic: "HTML Elements",
        level: "Intermediate",
        question: "Which element creates a drop-down list?",
        options: ["<input>", "<select>", "<textarea>", "<optionlist>"],
        answer: 1,
        explanation: "The <select> element creates a drop-down selection control."
    },
    {
        topic: "HTML Elements",
        level: "Advanced",
        question: "Which attribute connects a label to a form input?",
        options: ["name", "for", "class", "value"],
        answer: 1,
        explanation: "The label's for attribute should match the input's id."
    },
    {
        topic: "HTML Elements",
        level: "Advanced",
        question: "Which element provides a caption for a figure?",
        options: ["<caption>", "<figcaption>", "<legend>", "<description>"],
        answer: 1,
        explanation: "The <figcaption> element provides a caption for a <figure>."
    },
    {
        topic: "HTML Elements",
        level: "Advanced",
        question: "Which attribute opens a link in a new browsing tab?",
        options: ["target='_blank'", "new='tab'", "open='new'", "tab='true'"],
        answer: 0,
        explanation: "target='_blank' requests that the link open in a new browsing context."
    },


    // ==================================================
    // CSS - 10 QUESTIONS
    // ==================================================

    {
        topic: "CSS",
        level: "Easy",
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colourful Style Sheets"],
        answer: 1,
        explanation: "CSS stands for Cascading Style Sheets."
    },
    {
        topic: "CSS",
        level: "Easy",
        question: "Which HTML element can contain internal CSS?",
        options: ["<css>", "<script>", "<style>", "<design>"],
        answer: 2,
        explanation: "The <style> element contains internal CSS rules."
    },
    {
        topic: "CSS",
        level: "Easy",
        question: "Which CSS property changes text colour?",
        options: ["font-style", "background", "color", "text-size"],
        answer: 2,
        explanation: "The color property controls the foreground colour of text."
    },
    {
        topic: "CSS",
        level: "Easy",
        question: "Which symbol identifies a CSS class selector?",
        options: ["#", ".", "*", "&"],
        answer: 1,
        explanation: "A period (.) identifies a class selector."
    },
    {
        topic: "CSS",
        level: "Intermediate",
        question: "Which CSS property controls the space inside an element's border?",
        options: ["margin", "padding", "outline", "spacing"],
        answer: 1,
        explanation: "Padding is the space between the content and its border."
    },
    {
        topic: "CSS",
        level: "Intermediate",
        question: "Which property controls the space outside an element's border?",
        options: ["padding", "margin", "border", "width"],
        answer: 1,
        explanation: "Margin creates space outside an element's border."
    },
    {
        topic: "CSS",
        level: "Intermediate",
        question: "Which selector targets an element with id='header'?",
        options: [".header", "#header", "header*", "@header"],
        answer: 1,
        explanation: "The # symbol is used to select an element by its ID."
    },
    {
        topic: "CSS",
        level: "Advanced",
        question: "What is the main purpose of a media query?",
        options: ["To connect a database", "To create images", "To apply styles based on device or viewport conditions", "To execute JavaScript"],
        answer: 2,
        explanation: "Media queries help create responsive designs for different screen sizes and conditions."
    },
    {
        topic: "CSS",
        level: "Advanced",
        question: "Which CSS layout system is designed for arranging items in rows or columns?",
        options: ["Flexbox", "HTML Tables only", "Image Maps", "Frames"],
        answer: 0,
        explanation: "Flexbox is a CSS layout system for arranging items along a row or column."
    },
    {
        topic: "CSS",
        level: "Advanced",
        question: "Which property controls the stacking order of positioned elements?",
        options: ["display", "position", "z-index", "overflow"],
        answer: 2,
        explanation: "The z-index property controls the stacking order of positioned elements."
    },


    // ==================================================
    // JAVASCRIPT - 10 QUESTIONS
    // ==================================================

    {
        topic: "JavaScript",
        level: "Easy",
        question: "What is JavaScript mainly used for in web development?",
        options: ["Adding interactivity", "Creating physical hardware", "Replacing HTML completely", "Managing computer memory"],
        answer: 0,
        explanation: "JavaScript adds behaviour and interactivity to web pages."
    },
    {
        topic: "JavaScript",
        level: "Easy",
        question: "Which keyword declares a variable that can be reassigned?",
        options: ["const", "let", "fixed", "static"],
        answer: 1,
        explanation: "The let keyword declares a block-scoped variable that can be reassigned."
    },
    {
        topic: "JavaScript",
        level: "Easy",
        question: "Which function displays a message in a browser alert box?",
        options: ["print()", "message()", "alert()", "display()"],
        answer: 2,
        explanation: "alert() displays a browser alert dialog."
    },
    {
        topic: "JavaScript",
        level: "Easy",
        question: "Which symbol is commonly used for a single-line comment?",
        options: ["//", "<!--", "**", "##"],
        answer: 0,
        explanation: "JavaScript uses // for single-line comments."
    },
    {
        topic: "JavaScript",
        level: "Intermediate",
        question: "Which method selects an HTML element by its ID?",
        options: ["getElementById()", "getElementsByClass()", "selectByName()", "findElement()"],
        answer: 0,
        explanation: "document.getElementById() selects an element using its ID."
    },
    {
        topic: "JavaScript",
        level: "Intermediate",
        question: "Which event occurs when a user clicks an element?",
        options: ["onload", "onchange", "onclick", "onhover"],
        answer: 2,
        explanation: "The click event occurs when the user activates an element by clicking it."
    },
    {
        topic: "JavaScript",
        level: "Intermediate",
        question: "Which method converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: 1,
        explanation: "JSON.parse() converts a valid JSON string into a JavaScript value."
    },
    {
        topic: "JavaScript",
        level: "Advanced",
        question: "What does addEventListener() do?",
        options: ["Adds a CSS file", "Registers an event handler", "Creates an HTML document", "Deletes an element"],
        answer: 1,
        explanation: "addEventListener() registers a function to respond to an event."
    },
    {
        topic: "JavaScript",
        level: "Advanced",
        question: "What does localStorage allow a website to do?",
        options: ["Store data in the browser", "Host a website online", "Create a database server", "Change the computer operating system"],
        answer: 0,
        explanation: "localStorage stores data in the browser that normally remains available between sessions."
    },
    {
        topic: "JavaScript",
        level: "Advanced",
        question: "What does the DOM represent?",
        options: ["A database management tool", "A programming language", "The document structure represented as objects", "A CSS framework"],
        answer: 2,
        explanation: "The Document Object Model represents a web document as a tree of objects."
    },


    // ==================================================
    // DREAMWEAVER - 10 QUESTIONS
    // ==================================================

    {
        topic: "Dreamweaver",
        level: "Easy",
        question: "What is Adobe Dreamweaver?",
        options: ["A web design and development application", "An operating system", "An antivirus program", "A spreadsheet application"],
        answer: 0,
        explanation: "Adobe Dreamweaver is an application used for website design and development."
    },
    {
        topic: "Dreamweaver",
        level: "Easy",
        question: "Which view allows a developer to work directly with HTML code?",
        options: ["Design view", "Code view", "Preview image", "Print view"],
        answer: 1,
        explanation: "Code view allows developers to edit the website's source code."
    },
    {
        topic: "Dreamweaver",
        level: "Easy",
        question: "What is the purpose of a website homepage?",
        options: ["To store passwords", "To serve as the main entry page", "To replace all images", "To display source code only"],
        answer: 1,
        explanation: "The homepage is generally the main entry point of a website."
    },
    {
        topic: "Dreamweaver",
        level: "Easy",
        question: "Which file extension is commonly used for HTML pages?",
        options: [".jpg", ".mp3", ".html", ".exe"],
        answer: 2,
        explanation: ".html is the standard file extension for HTML documents."
    },
    {
        topic: "Dreamweaver",
        level: "Intermediate",
        question: "Why should website files be organised into folders?",
        options: ["To make files easier to manage", "To prevent HTML from working", "To remove images", "To make the browser slower"],
        answer: 0,
        explanation: "Organised folders make website projects easier to maintain and manage."
    },
    {
        topic: "Dreamweaver",
        level: "Intermediate",
        question: "What is a local site in Dreamweaver?",
        options: ["A website stored only on a mobile phone", "The project files stored on the developer's computer", "A website search engine", "A public email account"],
        answer: 1,
        explanation: "A local site refers to the website project files stored on the local computer."
    },
    {
        topic: "Dreamweaver",
        level: "Intermediate",
        question: "Why is a meaningful page title important?",
        options: ["It identifies the page in browser tabs and supports usability", "It changes the computer password", "It replaces the body element", "It automatically creates images"],
        answer: 0,
        explanation: "A meaningful title helps identify a page in browser tabs and supports accessibility and search."
    },
    {
        topic: "Dreamweaver",
        level: "Advanced",
        question: "What is the purpose of defining a website in Dreamweaver?",
        options: ["To organise the site's local and remote settings", "To install an operating system", "To create a computer network automatically", "To remove all project files"],
        answer: 0,
        explanation: "Site definition establishes the project structure and relevant local or remote settings."
    },
    {
        topic: "Dreamweaver",
        level: "Advanced",
        question: "Why should relative paths be used for many website resources?",
        options: ["They can help a project work when moved as a folder", "They always require an internet connection", "They delete the original files", "They prevent images from loading"],
        answer: 0,
        explanation: "Relative paths refer to resources based on the current document or project structure."
    },
    {
        topic: "Dreamweaver",
        level: "Advanced",
        question: "What should a developer do before publishing a website?",
        options: ["Delete the homepage", "Test links, layout and website functionality", "Remove all CSS", "Rename every image randomly"],
        answer: 1,
        explanation: "Testing helps identify broken links, layout problems and other errors before publication."
    }

];


// ======================================================
// 22. CREATE ADDITIONAL PRACTICE INTERFACE
// ======================================================

function createAdditionalPractice() {

    if (document.getElementById("additionalPractice")) return;

    const section = document.createElement("section");

    section.id = "additionalPractice";
    section.className = "section additional-practice-section";

    section.innerHTML = `

        <div class="section-heading">

            <p class="eyebrow">TEST YOUR KNOWLEDGE</p>

            <h2>Additional Practice Centre</h2>

            <p>
                Explore more questions, improve your understanding
                and challenge yourself with different difficulty levels.
            </p>

        </div>

        <div class="practice-settings">

            <div class="practice-setting">

                <label for="practiceTopic">Choose a topic</label>

                <select id="practiceTopic">
                    <option value="All">All Topics</option>
                    <option value="HTML">HTML</option>
                    <option value="HTML Elements">HTML Elements</option>
                    <option value="CSS">CSS</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Dreamweaver">Dreamweaver</option>
                </select>

            </div>

            <div class="practice-setting">

                <label for="practiceDifficulty">Difficulty</label>

                <select id="practiceDifficulty">
                    <option value="All">All Levels</option>
                    <option value="Easy">Easy</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>

            </div>

            <div class="practice-setting">

                <label for="practiceCount">Number of questions</label>

                <select id="practiceCount">
                    <option value="10">10 Questions</option>
                    <option value="15">15 Questions</option>
                    <option value="20">20 Questions</option>
                </select>

            </div>

            <button id="startAdditionalQuiz" class="btn primary">
                Start Practice →
            </button>

        </div>

        <div id="additionalQuizArea" hidden>

            <div class="additional-quiz-heading">

                <div>
                    <h3>Practice Questions</h3>
                    <p id="additionalQuizProgress">
                        Get ready to test your knowledge.
                    </p>
                </div>

                <strong id="additionalQuizScore">
                    Score: 0
                </strong>

            </div>

            <div id="additionalQuestions"></div>

            <div id="additionalQuizResult" class="additional-result" hidden></div>

            <button id="restartAdditionalQuiz" class="btn secondary" hidden>
                Try Another Practice →
            </button>

        </div>

    `;


    const existingQuiz = document.getElementById("practice");

    const aboutSection = document.getElementById("about");

    if (existingQuiz) {

        existingQuiz.insertAdjacentElement("afterend", section);

    } else if (aboutSection) {

        aboutSection.insertAdjacentElement("beforebegin", section);

    } else {

        document.querySelector("main")?.appendChild(section);

    }


    // Add a navigation link.

    const navigation = document.getElementById("mainNav");

    if (
        navigation &&
        !navigation.querySelector('a[href="#additionalPractice"]')
    ) {

        const link = document.createElement("a");

        link.href = "#additionalPractice";

        link.textContent = "Extra Practice";

        navigation.appendChild(link);

    }


    document.getElementById("startAdditionalQuiz")
        .addEventListener("click", startAdditionalQuiz);


    document.getElementById("restartAdditionalQuiz")
        .addEventListener("click", startAdditionalQuiz);

}


// ======================================================
// 23. ADDITIONAL QUIZ VARIABLES
// ======================================================

let additionalQuestions = [];

let additionalAnswers = {};

let additionalScore = 0;

let additionalQuizFinished = false;


// ======================================================
// 24. RANDOM QUESTION SELECTION
// ======================================================

function shuffleQuestions(questions) {

    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// ======================================================
// 25. START ADDITIONAL QUIZ
// ======================================================

function startAdditionalQuiz() {

    const topic =
        document.getElementById("practiceTopic").value;

    const difficulty =
        document.getElementById("practiceDifficulty").value;

    const count =
        Number(document.getElementById("practiceCount").value);


    let availableQuestions = additionalQuestionBank.filter(question => {

        const topicMatches =
            topic === "All" || question.topic === topic;

        const difficultyMatches =
            difficulty === "All" || question.level === difficulty;

        return topicMatches && difficultyMatches;

    });


    if (availableQuestions.length === 0) {

        alert("No questions are available for this selection.");

        return;

    }


    additionalQuestions = shuffleQuestions(
        availableQuestions
    ).slice(0, count);


    additionalAnswers = {};

    additionalScore = 0;

    additionalQuizFinished = false;


    document.getElementById("additionalQuizArea").hidden = false;

    document.getElementById("additionalQuizResult").hidden = true;

    document.getElementById("restartAdditionalQuiz").hidden = true;


    document.getElementById("additionalQuizScore").textContent =
        "Score: 0";


    document.getElementById("additionalQuizProgress").textContent =
        `${additionalQuestions.length} questions selected. Answer each question.`;


    renderAdditionalQuestions();


    document.getElementById("additionalQuizArea")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


// ======================================================
// 26. DISPLAY ADDITIONAL QUESTIONS
// ======================================================

function renderAdditionalQuestions() {

    const container =
        document.getElementById("additionalQuestions");

    container.replaceChildren();


    additionalQuestions.forEach((question, index) => {

        const card = document.createElement("article");

        card.className = "additional-question-card";

        card.dataset.index = index;


        const heading = document.createElement("div");

        heading.className = "additional-question-meta";

        heading.innerHTML = `
            <span>QUESTION ${index + 1}</span>
            <span>${question.topic}</span>
            <span>${question.level}</span>
        `;


        const title = document.createElement("h4");

        title.textContent = question.question;


        const optionsContainer = document.createElement("div");

        optionsContainer.className = "additional-options";


        question.options.forEach((option, optionIndex) => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "additional-option";

            button.textContent =
                `${String.fromCharCode(65 + optionIndex)}. ${option}`;


            button.addEventListener("click", () => {

                answerAdditionalQuestion(
                    index,
                    optionIndex,
                    card
                );

            });


            optionsContainer.appendChild(button);

        });


        const feedback = document.createElement("div");

        feedback.className = "additional-feedback";


        card.append(
            heading,
            title,
            optionsContainer,
            feedback
        );


        container.appendChild(card);

    });

}


// ======================================================
// 27. CHECK ADDITIONAL QUESTION ANSWER
// ======================================================

function answerAdditionalQuestion(index, selectedAnswer, card) {

    if (
        additionalQuizFinished ||
        additionalAnswers[index] !== undefined
    ) {
        return;
    }


    const question = additionalQuestions[index];

    const isCorrect =
        selectedAnswer === question.answer;


    additionalAnswers[index] = selectedAnswer;


    if (isCorrect) {

        additionalScore++;

    }


    const buttons = card.querySelectorAll(".additional-option");


    buttons.forEach((button, buttonIndex) => {

        button.disabled = true;


        if (buttonIndex === question.answer) {

            button.classList.add("correct-answer");

        }


        if (
            buttonIndex === selectedAnswer &&
            !isCorrect
        ) {

            button.classList.add("selected-answer");

        }

    });


    const feedback =
        card.querySelector(".additional-feedback");


    feedback.textContent =
        (isCorrect ? "Correct! " : "Not quite. ") +
        question.explanation;


    feedback.classList.toggle("good", isCorrect);

    feedback.classList.toggle("bad", !isCorrect);


    document.getElementById("additionalQuizScore").textContent =
        `Score: ${additionalScore} / ${additionalQuestions.length}`;


    const answeredCount =
        Object.keys(additionalAnswers).length;


    document.getElementById("additionalQuizProgress").textContent =
        `${answeredCount} of ${additionalQuestions.length} questions answered.`;


    if (answeredCount === additionalQuestions.length) {

        finishAdditionalQuiz();

    }

}


// ======================================================
// 28. FINISH ADDITIONAL QUIZ
// ======================================================

function finishAdditionalQuiz() {

    additionalQuizFinished = true;


    const total = additionalQuestions.length;

    const percentage = Math.round(
        (additionalScore / total) * 100
    );


    const result =
        document.getElementById("additionalQuizResult");


    result.hidden = false;


    result.innerHTML = `

        <h3>Practice Completed! 🎉</h3>

        <div class="additional-final-score">
            ${additionalScore} / ${total}
        </div>

        <h4>${percentage}%</h4>

        <p>
            ${
                percentage >= 70
                    ? "Excellent work! You have demonstrated a good understanding of the selected topics."
                    : "Good effort! Review the explanations and try another practice session."
            }
        </p>

    `;


    document.getElementById("additionalQuizProgress").textContent =
        "You have answered all the questions.";


    document.getElementById("restartAdditionalQuiz").hidden = false;

}


// ======================================================
// 29. INITIALISE ADDITIONAL PRACTICE
// ======================================================

function initialiseAdditionalPractice() {

    createAdditionalPractice();

}


// ======================================================
// 30. START ADDITIONAL PRACTICE SYSTEM
// ======================================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initialiseAdditionalPractice
    );

} else {

    initialiseAdditionalPractice();

}