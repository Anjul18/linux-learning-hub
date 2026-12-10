/* =====================================================
   TuxTrail - MCQ Results Manager
   File: mcqs/js/results.js
   ===================================================== */

const Results = (() => {

    "use strict";

    let currentReviewData = [];
    let currentFilter = "all";

    /* -------------------------------------------------
       HELPER FUNCTIONS
    ------------------------------------------------- */

    function getElement(id) {
        return document.getElementById(id);
    }

    function setText(id, value) {
        const element = getElement(id);

        if (element) {
            element.textContent = value;
        }
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    function percentage(value, total) {
        if (!total) return 0;

        return Math.round((value / total) * 100);
    }

    function formatTime(seconds) {
        seconds = Math.max(0, Number(seconds) || 0);

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0")
        );
    }

    function normalizeAnswer(answer) {
        if (Array.isArray(answer)) {
            return answer.map(String).sort().join("|");
        }

        return String(answer ?? "").trim();
    }

    /* -------------------------------------------------
       NORMALIZE REVIEW DATA
    ------------------------------------------------- */

    function normalizeReviewItem(item, index) {

        const question = item.questionData || item.question || {};

        const questionText =
            typeof question === "string"
                ? question
                : question.question || item.questionText || "Question unavailable";

        const correctAnswer =
            item.correctAnswer ??
            item.answer ??
            question.answer ??
            "";

        const userAnswer =
            item.userAnswer ??
            item.selectedAnswer ??
            item.userResponse ??
            "";

        let status = item.status;

        if (!status) {
            if (
                userAnswer === "" ||
                userAnswer === null ||
                (Array.isArray(userAnswer) && userAnswer.length === 0)
            ) {
                status = "unattempted";
            } else {
                status =
                    normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer)
                        ? "correct"
                        : "wrong";
            }
        }

        return {
            id: item.id ?? index + 1,
            question: questionText,
            options: item.options || question.options || [],
            userAnswer,
            correctAnswer,
            explanation:
                item.explanation ||
                question.explanation ||
                "No explanation available.",
            topic:
                item.topic ||
                question.topic ||
                "General",
            difficulty:
                item.difficulty ||
                question.difficulty ||
                "Beginner",
            status
        };
    }

    /* -------------------------------------------------
       MAIN RESULTS RENDERER
    ------------------------------------------------- */

    function render(data = {}) {

        const reviewSource =
            data.review ||
            data.answers ||
            data.questionResults ||
            [];

        currentReviewData = reviewSource.map(normalizeReviewItem);

        const total =
            Number(data.totalQuestions ?? data.total ?? currentReviewData.length) || 0;

        const attempted =
            Number(
                data.attempted ??
                data.attemptedQuestions ??
                currentReviewData.filter(item => item.status !== "unattempted").length
            ) || 0;

        const correct =
            Number(
                data.correct ??
                data.correctAnswers ??
                data.score ??
                currentReviewData.filter(item => item.status === "correct").length
            ) || 0;

        const wrong =
            Number(
                data.wrong ??
                data.wrongAnswers ??
                Math.max(0, attempted - correct)
            ) || 0;

        const unattempted =
            Number(
                data.unattempted ??
                Math.max(0, total - attempted)
            ) || 0;

        const marks = Number(data.marks ?? data.finalMarks ?? correct) || 0;

        const maximumMarks =
            Number(data.maximumMarks ?? data.totalMarks ?? total) || 0;

        const accuracy = percentage(correct, total);

        /* SCORE */

        setText("percentageScore", accuracy + "%");
        setText("finalMarks", marks + " / " + maximumMarks);
        setText("resultMessage", getResultMessage(accuracy));

        setText(
            "timeTaken",
            formatTime(data.timeTaken ?? data.timeSpent ?? 0)
        );

        /* STATISTICS */

        setText("resultTotal", total);
        setText("resultAttempted", attempted);
        setText("resultCorrect", correct);
        setText("resultWrong", wrong);
        setText("resultUnattempted", unattempted);
        setText("resultMarks", marks);

        /* PERFORMANCE BARS */

        const correctPercent = percentage(correct, total);
        const wrongPercent = percentage(wrong, total);
        const unansweredPercent = percentage(unattempted, total);

        updateBar("correctFill", "correctPercentage", correctPercent);
        updateBar("wrongFill", "wrongPercentage", wrongPercent);
        updateBar("unansweredFill", "unansweredPercentage", unansweredPercent);

        /* SCORE CIRCLE */

        const scoreCircle = getElement("scoreCircle");

        if (scoreCircle) {
            scoreCircle.style.setProperty("--score", accuracy + "%");
            scoreCircle.setAttribute("aria-label", "Accuracy " + accuracy + "%");
        }

        /* TOPIC PERFORMANCE */

        renderTopicPerformance(currentReviewData);

        /* ANSWER REVIEW */

        currentFilter = "all";
        updateActiveFilter();
        renderAnswerReview();

        /* SHOW RESULTS */

        const resultsSection = getElement("resultsSection");
        const quizSection = getElement("quizSection");

        if (resultsSection) {
            resultsSection.classList.remove("hidden");
        }

        if (quizSection) {
            quizSection.classList.add("hidden");
        }

        if (resultsSection) {
            resultsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        updateDashboard({
            total,
            attempted,
            correct,
            accuracy
        });

    }

    /* -------------------------------------------------
       RESULT MESSAGE
    ------------------------------------------------- */

    function getResultMessage(accuracy) {

        if (accuracy >= 90) {
            return "Outstanding Performance! 🏆";
        }

        if (accuracy >= 75) {
            return "Excellent Work! Keep It Up! 🎉";
        }

        if (accuracy >= 60) {
            return "Good Performance! Keep Practicing! 👍";
        }

        if (accuracy >= 40) {
            return "Nice Attempt! More Practice Will Help! 📚";
        }

        return "Keep Learning and Improving! 💪";
    }

    /* -------------------------------------------------
       PERFORMANCE BARS
    ------------------------------------------------- */

    function updateBar(barId, textId, value) {

        const bar = getElement(barId);

        if (bar) {
            bar.style.width = value + "%";
        }

        setText(textId, value + "%");
    }

    /* -------------------------------------------------
       TOPIC-WISE PERFORMANCE
    ------------------------------------------------- */

    function renderTopicPerformance(reviewData) {

        const container = getElement("topicPerformanceContainer");

        if (!container) return;

        const topics = {};

        reviewData.forEach(item => {

            const topic = item.topic || "General";

            if (!topics[topic]) {
                topics[topic] = {
                    total: 0,
                    correct: 0,
                    wrong: 0,
                    unattempted: 0
                };
            }

            topics[topic].total++;

            if (item.status === "correct") {
                topics[topic].correct++;
            } else if (item.status === "wrong") {
                topics[topic].wrong++;
            } else {
                topics[topic].unattempted++;
            }

        });

        const topicNames = Object.keys(topics);

        if (topicNames.length === 0) {
            container.innerHTML =
                '<p class="empty-results">No topic performance data available.</p>';
            return;
        }

        container.innerHTML = topicNames.map(topic => {

            const result = topics[topic];

            const accuracy = percentage(
                result.correct,
                result.total
            );

            return `
                <div class="topic-performance-item">

                    <div class="topic-performance-info">
                        <strong>${escapeHTML(topic)}</strong>

                        <span>
                            ${result.correct} / ${result.total} Correct
                        </span>
                    </div>

                    <div class="performance-track">
                        <div
                            class="performance-fill correct-fill"
                            style="width: ${accuracy}%">
                        </div>
                    </div>

                    <p>
                        Accuracy: ${accuracy}%
                        | Wrong: ${result.wrong}
                        | Unattempted: ${result.unattempted}
                    </p>

                </div>
            `;

        }).join("");

    }

    /* -------------------------------------------------
       ANSWER REVIEW
    ------------------------------------------------- */

    function renderAnswerReview() {

        const container = getElement("answerReviewContainer");

        if (!container) return;

        let filteredData = currentReviewData;

        if (currentFilter !== "all") {
            filteredData = currentReviewData.filter(
                item => item.status === currentFilter
            );
        }

        if (filteredData.length === 0) {

            container.innerHTML = `
                <p class="empty-results">
                    No questions found in this category.
                </p>
            `;

            return;
        }

        container.innerHTML = filteredData.map((item, index) => {

            const statusLabel = {
                correct: "Correct",
                wrong: "Wrong",
                unattempted: "Unattempted"
            }[item.status] || "Unattempted";

            const optionsHTML = Array.isArray(item.options)
                ? item.options.map(option => `
                    <li>${escapeHTML(option)}</li>
                `).join("")
                : "";

            return `
                <article class="answer-review-card ${escapeHTML(item.status)}">

                    <div class="review-card-header">

                        <span class="review-question-number">
                            Question ${escapeHTML(item.id)}
                        </span>

                        <span class="review-status ${escapeHTML(item.status)}">
                            ${statusLabel}
                        </span>

                    </div>

                    <h3>${escapeHTML(item.question)}</h3>

                    ${
                        optionsHTML
                            ? `<ul class="review-options">${optionsHTML}</ul>`
                            : ""
                    }

                    <div class="review-answer-details">

                        <p>
                            <strong>Your Answer:</strong>
                            ${formatAnswer(item.userAnswer)}
                        </p>

                        <p>
                            <strong>Correct Answer:</strong>
                            ${formatAnswer(item.correctAnswer)}
                        </p>

                    </div>

                    <div class="review-explanation">

                        <strong>💡 Explanation</strong>

                        <p>${escapeHTML(item.explanation)}</p>

                    </div>

                    <div class="review-card-footer">

                        <span>📚 ${escapeHTML(item.topic)}</span>

                        <span>🎯 ${escapeHTML(item.difficulty)}</span>

                    </div>

                </article>
            `;

        }).join("");

    }

    /* -------------------------------------------------
       FORMAT ANSWERS
    ------------------------------------------------- */

    function formatAnswer(answer) {

        if (
            answer === null ||
            answer === undefined ||
            answer === "" ||
            (Array.isArray(answer) && answer.length === 0)
        ) {
            return '<span class="unanswered-label">Not Attempted</span>';
        }

        if (Array.isArray(answer)) {
            return escapeHTML(answer.join(", "));
        }

        return escapeHTML(answer);
    }

    /* -------------------------------------------------
       REVIEW FILTERS
    ------------------------------------------------- */

    function updateActiveFilter() {

        document.querySelectorAll(".filter-btn").forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === currentFilter
            );

        });

    }

    function initializeFilters() {

        document.querySelectorAll(".filter-btn").forEach(button => {

            button.addEventListener("click", () => {

                currentFilter = button.dataset.filter || "all";

                updateActiveFilter();
                renderAnswerReview();

            });

        });

    }

    /* -------------------------------------------------
       DASHBOARD
    ------------------------------------------------- */

    function updateDashboard(data) {

        setText("dashboardTotalQuestions", data.total);
        setText("dashboardAttempted", data.attempted);
        setText("dashboardCorrect", data.correct);
        setText("dashboardAccuracy", data.accuracy + "%");

    }

    /* -------------------------------------------------
       RESET RESULTS
    ------------------------------------------------- */

    function reset() {

        currentReviewData = [];
        currentFilter = "all";

        const container = getElement("answerReviewContainer");
        const topics = getElement("topicPerformanceContainer");

        if (container) container.innerHTML = "";
        if (topics) topics.innerHTML = "";

        const resultsSection = getElement("resultsSection");

        if (resultsSection) {
            resultsSection.classList.add("hidden");
        }

    }

    /* -------------------------------------------------
       INITIALIZE
    ------------------------------------------------- */

    function init() {
        initializeFilters();
    }

    document.addEventListener("DOMContentLoaded", init);

    /* -------------------------------------------------
       PUBLIC METHODS
    ------------------------------------------------- */

    return {
        render,
        reset,
        updateDashboard,
        renderTopicPerformance,
        renderAnswerReview
    };

})();

/* MAKE RESULTS AVAILABLE TO OTHER JAVASCRIPT FILES */

window.Results = Results;
