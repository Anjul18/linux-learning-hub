/* =====================================================
   TuxTrail MCQ Quiz Application
   File: mcqs/js/app.js
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const app = document.getElementById("quiz-app");

    if (!app) {
        console.error("Quiz app container not found. Add <div id='quiz-app'></div> to index.html.");
        return;
    }

    if (typeof QuizEngine === "undefined") {
        app.innerHTML = "<p>Quiz engine not loaded. Check your script paths.</p>";
        return;
    }

    if (typeof questions === "undefined" || !Array.isArray(questions)) {
        app.innerHTML = "<p>Questions not loaded. Check questions.js.</p>";
        return;
    }

    let currentQuestion = null;
    let selectedAnswer = null;
    let answerSubmitted = false;

    QuizEngine.init(questions, 20);

    function renderQuiz() {
        currentQuestion = QuizEngine.getCurrentQuestion();

        if (!currentQuestion) {
            showResults();
            return;
        }

        selectedAnswer = null;
        answerSubmitted = false;

        const progress = QuizEngine.getProgress();

        app.innerHTML = `
            <div class="quiz-header">
                <h2>TuxTrail Linux Quiz</h2>
                <p>Question ${progress.current} of ${progress.total}</p>

                <div class="progress-bar">
                    <div class="progress-fill"
                         style="width: ${progress.percentage}%">
                    </div>
                </div>
            </div>

            <div class="question-card">

                <div class="question-info">
                    <span>${escapeHTML(currentQuestion.topic || "Linux")}</span>
                    <span>${escapeHTML(currentQuestion.difficulty || "Beginner")}</span>
                </div>

                <h3>${escapeHTML(currentQuestion.question)}</h3>

                <div class="options">
                    ${currentQuestion.options.map((option, index) => `
                        <button
                            class="option-btn"
                            data-option="${index}"
                            type="button">
                            ${String.fromCharCode(65 + index)}.
                            ${escapeHTML(option)}
                        </button>
                    `).join("")}
                </div>

                <div id="answer-feedback"></div>

                <div class="quiz-controls">
                    <button id="submit-answer" type="button" disabled>
                        Submit Answer
                    </button>

                    <button id="next-question" type="button" hidden>
                        ${progress.current === progress.total
                            ? "Finish Quiz"
                            : "Next Question"}
                    </button>
                </div>

            </div>
        `;

        attachQuestionEvents();
    }

    function attachQuestionEvents() {

        const optionButtons = app.querySelectorAll(".option-btn");
        const submitButton = document.getElementById("submit-answer");
        const nextButton = document.getElementById("next-question");

        optionButtons.forEach(button => {

            button.addEventListener("click", function () {

                if (answerSubmitted) return;

                optionButtons.forEach(btn => {
                    btn.classList.remove("selected");
                });

                this.classList.add("selected");

                selectedAnswer = currentQuestion.options[
                    Number(this.dataset.option)
                ];

                submitButton.disabled = false;
            });

        });

        submitButton.addEventListener("click", function () {

            if (selectedAnswer === null || answerSubmitted) return;

            const result = QuizEngine.submitAnswer(selectedAnswer);

            answerSubmitted = true;

            optionButtons.forEach(button => {

                button.disabled = true;

                const option = currentQuestion.options[
                    Number(button.dataset.option)
                ];

                if (option === currentQuestion.answer) {
                    button.classList.add("correct");
                }

                if (
                    option === selectedAnswer &&
                    !result.isCorrect
                ) {
                    button.classList.add("wrong");
                }

            });

            const feedback = document.getElementById("answer-feedback");

            feedback.innerHTML = `
                <div class="feedback ${result.isCorrect ? "correct" : "wrong"}">
                    <h4>
                        ${result.isCorrect
                            ? "Correct Answer!"
                            : "Incorrect Answer!"}
                    </h4>

                    <p>
                        <strong>Correct answer:</strong>
                        ${escapeHTML(currentQuestion.answer)}
                    </p>

                    <p>
                        <strong>Explanation:</strong>
                        ${escapeHTML(currentQuestion.explanation || "No explanation available.")}
                    </p>
                </div>
            `;

            submitButton.hidden = true;
            nextButton.hidden = false;

        });

        nextButton.addEventListener("click", function () {

            const progress = QuizEngine.getProgress();

            if (progress.current === progress.total) {
                QuizEngine.finishQuiz();
                showResults();
            } else {
                QuizEngine.nextQuestion();
                renderQuiz();
            }

        });
    }

    function showResults() {

        const results = QuizEngine.getResults();

        const percentage = results.total > 0
            ? Math.round((results.correct / results.total) * 100)
            : 0;

        app.innerHTML = `
            <div class="results-card">

                <h2>Quiz Completed!</h2>

                <div class="score-circle">
                    <span>${percentage}%</span>
                </div>

                <h3>Your Performance</h3>

                <div class="result-stats">
                    <div class="stat-box">
                        <h4>${results.total}</h4>
                        <p>Total Questions</p>
                    </div>

                    <div class="stat-box">
                        <h4>${results.correct}</h4>
                        <p>Correct Answers</p>
                    </div>

                    <div class="stat-box">
                        <h4>${results.wrong}</h4>
                        <p>Wrong Answers</p>
                    </div>

                    <div class="stat-box">
                        <h4>${results.score}</h4>
                        <p>Total Marks</p>
                    </div>
                </div>

                <h3>${getPerformanceMessage(percentage)}</h3>

                <button id="restart-quiz" type="button">
                    Try Again
                </button>

            </div>
        `;

        document.getElementById("restart-quiz")
            .addEventListener("click", function () {
                QuizEngine.restart();
                renderQuiz();
            });
    }

    function getPerformanceMessage(percentage) {

        if (percentage >= 90) return "Excellent Performance!";
        if (percentage >= 75) return "Great Work!";
        if (percentage >= 60) return "Good Job!";
        if (percentage >= 40) return "Keep Practicing!";
        return "More Practice Needed!";
    }

    function escapeHTML(value) {

        return String(value).replace(/[&<>"']/g, function (char) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];
        });
    }

    renderQuiz();

});
