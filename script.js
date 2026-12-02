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