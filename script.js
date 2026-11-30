alert("Welcome to my first website!");

function greetVisitor() {
    alert("Thank you for visiting my website!");
}
// PRACTICE QUIZ

function checkAnswer(question, answer) {

    if (question === 1) {

        if (answer === "a") {
            document.getElementById("result1").innerHTML =
                "Correct! HTML means HyperText Markup Language.";
        } else {
            document.getElementById("result1").innerHTML =
                "Incorrect! Try again.";
        }

    }

    if (question === 2) {

        if (answer === "b") {
            document.getElementById("result2").innerHTML =
                "Correct! The <p> tag creates a paragraph.";
        } else {
            document.getElementById("result2").innerHTML =
                "Incorrect! Try again.";
        }

    }

}