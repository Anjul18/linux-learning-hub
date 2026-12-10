/* =====================================================
   TuxTrail - Main Quiz Application
   File: mcqs/js/app.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ==========================================
       ELEMENT SELECTOR
    ========================================== */

    const $ = id => document.getElementById(id);

    const elements = {
        configuration: $("configuration"),
        topicSelect: $("topicSelect"),
        difficultySelect: $("difficultySelect"),
        questionCount: $("questionCount"),
        questionType: $("questionType"),
        timerSelect: $("timerSelect"),
        markingSelect: $("markingSelect"),
        startQuizBtn: $("startQuizBtn"),
        availabilityMessage: $("availabilityMessage"),

        quizSection: $("quizSection"),
        quizTitle: $("quizTitle"),
        timer: $("timer"),
        timerBox: $("timerBox"),

        questionProgress: $("questionProgress"),
        answeredProgress: $("answeredProgress"),
        progressBar: $("progressBar"),

        questionDifficulty: $("questionDifficulty"),
        questionCategory: $("questionCategory"),
        questionText: $("questionText"),
        selectionInstruction: $("selectionInstruction"),
        optionsContainer: $("optionsContainer"),

        hintBtn: $("hintBtn"),
        hintText: $("hintText"),

        previousBtn: $("previousBtn"),
        nextBtn: $("nextBtn"),
        markReviewBtn: $("markReviewBtn"),
        submitQuizBtn: $("submitQuizBtn"),

        questionPalette: $("questionPalette"),

        sidebarAnswered: $("sidebarAnswered"),
        sidebarRemaining: $("sidebarRemaining"),
        sidebarReview: $("sidebarReview"),

        submitModal: $("submitModal"),
        modalAnswered: $("modalAnswered"),
        modalUnanswered: $("modalUnanswered"),
        modalMarked: $("modalMarked"),

        cancelSubmitBtn: $("cancelSubmitBtn"),
        confirmSubmitBtn: $("confirmSubmitBtn"),

        resultsSection: $("resultsSection"),

        retakeQuizBtn: $("retakeQuizBtn"),
        newQuizBtn: $("newQuizBtn")
    };


    /* ==========================================
       CHECK REQUIRED FILES
    ========================================== */

    if (
        typeof questionBank === "undefined" ||
        typeof QuizEngine === "undefined"
    ) {
        console.error("TuxTrail: Required JavaScript files are missing.");
        return;
    }

    if (!Array.isArray(questionBank) || questionBank.length === 0) {
        console.error("TuxTrail: Question bank is empty.");
        return;
    }


    /* ==========================================
       APPLICATION STATE
    ========================================== */

    let timerInterval = null;
    let remainingSeconds = 0;
    let examDuration = 0;
    let selectedQuestions = [];
    let lastSettings = null;


    /* ==========================================
       INITIALIZE DASHBOARD
    ========================================== */

    function updateDashboard() {

        const total = questionBank.length;

        if ($("totalQuestionCount")) {
            $("totalQuestionCount").textContent = total;
        }

        if ($("dashboardTotalQuestions")) {
            $("dashboardTotalQuestions").textContent = total;
        }

    }

    updateDashboard();


    /* ==========================================
       FILTER QUESTIONS
    ========================================== */

    function filterQuestions() {

        let questions = [...questionBank];

        const topic = elements.topicSelect.value;
        const difficulty = elements.difficultySelect.value;
        const type = elements.questionType.value;

        if (topic !== "all") {
            questions = questions.filter(
                question => question.topic === topic
            );
        }

        if (difficulty !== "all") {
            questions = questions.filter(
                question => question.difficulty === difficulty
            );
        }

        if (type !== "all") {
            questions = questions.filter(
                question => question.type === type
            );
        }

        return questions;

    }


    /* ==========================================
       UPDATE AVAILABLE QUESTION MESSAGE
    ========================================== */

    function updateAvailability() {

        const questions = filterQuestions();

        const count = questions.length;

        const requested = elements.questionCount.value;

        if (count === 0) {

            elements.availabilityMessage.textContent =
                "No questions are available for these filters.";

            elements.startQuizBtn.disabled = true;

            return;

        }

        elements.startQuizBtn.disabled = false;

        const finalCount =
            requested === "all"
                ? count
                : Math.min(Number(requested), count);

        elements.availabilityMessage.textContent =
            `${count} questions available. Your examination will contain ${finalCount} questions.`;

    }


    [
        elements.topicSelect,
        elements.difficultySelect,
        elements.questionCount,
        elements.questionType
    ].forEach(element => {

        element.addEventListener("change", updateAvailability);

    });

    updateAvailability();


    /* ==========================================
       RANDOMIZE QUESTIONS
    ========================================== */

    function shuffleQuestions(questions) {

        const shuffled = [...questions];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];

        }

        return shuffled;

    }


    /* ==========================================
       START EXAMINATION
    ========================================== */

    function startQuiz() {

        const filteredQuestions = filterQuestions();

        if (filteredQuestions.length === 0) {
            alert("No questions available.");
            return;
        }

        const requestedCount = elements.questionCount.value;

        const count =
            requestedCount === "all"
                ? filteredQuestions.length
                : Math.min(
                    Number(requestedCount),
                    filteredQuestions.length
                );

        selectedQuestions = shuffleQuestions(filteredQuestions)
            .slice(0, count);

        const marks = Number(elements.markingSelect.value);

        examDuration = Number(elements.timerSelect.value);

        lastSettings = {
            topic: elements.topicSelect.value,
            difficulty: elements.difficultySelect.value,
            type: elements.questionType.value,
            count,
            marks,
            timer: examDuration
        };

        const initialized = QuizEngine.init(selectedQuestions, {
            questionLimit: count,
            marksPerQuestion: marks,
            negativeMarks: 0,
            shuffle: false
        });

        if (initialized === false) {
            alert("Unable to start examination. Check your quiz engine.");
            return;
        }

        clearInterval(timerInterval);

        remainingSeconds = examDuration * 60;

        elements.configuration.classList.add("hidden");
        elements.resultsSection.classList.add("hidden");
        elements.quizSection.classList.remove("hidden");

        elements.quizTitle.textContent =
            elements.topicSelect.value === "all"
                ? "Complete Linux Examination"
                : "Linux Topic Examination";

        if (examDuration === 0) {
            elements.timerBox.classList.add("hidden");
        } else {
            elements.timerBox.classList.remove("hidden");
            startTimer();
        }

        renderQuestion();
        renderPalette();
        updateProgress();

        elements.quizSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* ==========================================
       TIMER
    ========================================== */

    function startTimer() {

        updateTimerDisplay();

        timerInterval = setInterval(() => {

            remainingSeconds--;

            updateTimerDisplay();

            if (remainingSeconds <= 0) {

                clearInterval(timerInterval);

                finishQuiz();

            }

        }, 1000);

    }


    function updateTimerDisplay() {

        const minutes = Math.floor(remainingSeconds / 60);

        const seconds = remainingSeconds % 60;

        elements.timer.textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        if (remainingSeconds <= 60) {
            elements.timerBox.classList.add("timer-warning");
        } else {
            elements.timerBox.classList.remove("timer-warning");
        }

    }


    /* ==========================================
       RENDER QUESTION
    ========================================== */

    function renderQuestion() {

        const question = QuizEngine.getCurrentQuestion();

        if (!question) return;

        const progress = QuizEngine.getProgress();

        const index = progress.currentIndex;

        const savedAnswer = QuizEngine.answers[index];

        elements.questionDifficulty.textContent =
            question.difficulty || "Beginner";

        elements.questionCategory.textContent =
            question.category || question.topic;

        elements.questionText.textContent =
            question.question;

        elements.optionsContainer.innerHTML = "";

        elements.hintText.textContent =
            question.hint || "No hint available.";

        elements.hintText.classList.add("hidden");

        elements.hintBtn.textContent = "💡 Show Hint";

        const multiple = question.type === "multi_select";

        elements.selectionInstruction.textContent =
            multiple
                ? "Select all correct answers."
                : "Select the correct answer.";

        const inputType = multiple ? "checkbox" : "radio";

        question.options.forEach((option, index) => {

            const letter = String.fromCharCode(65 + index);

            const label = document.createElement("label");

            label.className = "option-label";

            const input = document.createElement("input");

            input.type = inputType;
            input.name = "quizAnswer";
            input.value = letter;

            if (Array.isArray(savedAnswer)) {

                input.checked = savedAnswer.includes(letter);

            } else {

                input.checked = savedAnswer === letter;

            }

            const optionLetter = document.createElement("span");

            optionLetter.className = "option-letter";
            optionLetter.textContent = letter;

            const optionText = document.createElement("span");

            optionText.className = "option-text";
            optionText.textContent = option;

            label.appendChild(input);
            label.appendChild(optionLetter);
            label.appendChild(optionText);

            if (input.checked) {
                label.classList.add("selected");
            }

            input.addEventListener("change", () => {

                if (multiple) {

                    const selected = Array.from(
                        elements.optionsContainer.querySelectorAll(
                            'input[type="checkbox"]:checked'
                        )
                    ).map(item => item.value);

                    QuizEngine.submitAnswer(selected);

                } else {

                    QuizEngine.submitAnswer(letter);

                }

                renderQuestionSelection();
                renderPalette();
                updateProgress();

            });

            elements.optionsContainer.appendChild(label);

        });


        const marked = QuizEngine.markedQuestions.has(index);

        elements.markReviewBtn.textContent =
            marked
                ? "🔖 Remove Review Mark"
                : "🔖 Mark for Review";

        elements.previousBtn.disabled = index === 0;

        elements.nextBtn.disabled =
            index === progress.totalQuestions - 1;

        renderQuestionSelection();

    }


    /* ==========================================
       UPDATE OPTION SELECTION
    ========================================== */

    function renderQuestionSelection() {

        const labels =
            elements.optionsContainer.querySelectorAll(".option-label");

        labels.forEach(label => {

            const input = label.querySelector("input");

            label.classList.toggle("selected", input.checked);

        });

    }


    /* ==========================================
       QUESTION NAVIGATION
    ========================================== */

    function nextQuestion() {

        QuizEngine.nextQuestion();

        renderQuestion();
        renderPalette();
        updateProgress();

    }


    function previousQuestion() {

        QuizEngine.previousQuestion();

        renderQuestion();
        renderPalette();
        updateProgress();

    }


    /* ==========================================
       QUESTION PALETTE
    ========================================== */

    function renderPalette() {

        const progress = QuizEngine.getProgress();

        const currentIndex = progress.currentIndex;

        elements.questionPalette.innerHTML = "";

        selectedQuestions.forEach((question, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.textContent = index + 1;
            button.className = "palette-button";

            const status = QuizEngine.getQuestionStatus(index);

            if (status === "answered") {
                button.classList.add("answered");
            }

            if (QuizEngine.markedQuestions.has(index)) {
                button.classList.add("marked");
            }

            if (index === currentIndex) {
                button.classList.add("current");
            }

            button.addEventListener("click", () => {

                QuizEngine.goToQuestion(index);

                renderQuestion();
                renderPalette();
                updateProgress();

            });

            elements.questionPalette.appendChild(button);

        });

    }


    /* ==========================================
       UPDATE PROGRESS
    ========================================== */

    function updateProgress() {

        const progress = QuizEngine.getProgress();

        const total = progress.totalQuestions;

        const answered = progress.answered;

        const remaining = total - answered;

        const marked = QuizEngine.markedQuestions.size;

        elements.questionProgress.textContent =
            `Question ${progress.currentIndex + 1} of ${total}`;

        elements.answeredProgress.textContent =
            `${answered} Answered`;

        elements.progressBar.style.width =
            `${(answered / total) * 100}%`;

        elements.sidebarAnswered.textContent = answered;

        elements.sidebarRemaining.textContent = remaining;

        elements.sidebarReview.textContent = marked;

    }


    /* ==========================================
       MARK FOR REVIEW
    ========================================== */

    function toggleReview() {

        QuizEngine.toggleMarkForReview();

        renderQuestion();
        renderPalette();
        updateProgress();

    }


    /* ==========================================
       SHOW HINT
    ========================================== */

    function toggleHint() {

        const hidden = elements.hintText.classList.toggle("hidden");

        elements.hintBtn.textContent =
            hidden
                ? "💡 Show Hint"
                : "🙈 Hide Hint";

    }


    /* ==========================================
       SUBMISSION MODAL
    ========================================== */

    function openSubmitModal() {

        const progress = QuizEngine.getProgress();

        elements.modalAnswered.textContent =
            progress.answered;

        elements.modalUnanswered.textContent =
            progress.totalQuestions - progress.answered;

        elements.modalMarked.textContent =
            QuizEngine.markedQuestions.size;

        elements.submitModal.classList.remove("hidden");

    }


    function closeSubmitModal() {

        elements.submitModal.classList.add("hidden");

    }


    /* ==========================================
       FINISH EXAMINATION
    ========================================== */

    function finishQuiz() {

        if (QuizEngine.finished) return;

        clearInterval(timerInterval);

        QuizEngine.finishQuiz();

        closeSubmitModal();

        const results = QuizEngine.getResults();

        renderResults(results);

        elements.quizSection.classList.add("hidden");

        elements.resultsSection.classList.remove("hidden");

        elements.resultsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }


    /* ==========================================
       FORMAT ANSWERS
    ========================================== */

    function formatAnswer(answer, options) {

        if (!answer || answer.length === 0) {
            return "Not Answered";
        }

        const answers = Array.isArray(answer) ? answer : [answer];

        return answers.map(letter => {

            const index = letter.charCodeAt(0) - 65;

            return `${letter}. ${options[index] || ""}`;

        }).join(", ");

    }


    /* ==========================================
       RENDER RESULTS
    ========================================== */

    function renderResults(data) {

        const total = data.totalQuestions;

        const attempted = data.attempted;

        const correct = data.correct;

        const wrong = data.wrong;

        const unattempted = data.unattempted;

        const accuracy = attempted
            ? Math.round((correct / attempted) * 100)
            : 0;

        const percentage = total
            ? Math.round((correct / total) * 100)
            : 0;

        $("percentageScore").textContent = `${accuracy}%`;

        $("finalMarks").textContent =
            `${data.marks} / ${data.maximumMarks}`;

        $("timeTaken").textContent =
            formatTime(data.timeTaken);

        $("resultTotal").textContent = total;
        $("resultAttempted").textContent = attempted;
        $("resultCorrect").textContent = correct;
        $("resultWrong").textContent = wrong;
        $("resultUnattempted").textContent = unattempted;
        $("resultMarks").textContent = data.marks;

        $("resultMessage").textContent =
            accuracy >= 85
                ? "Excellent Performance!"
                : accuracy >= 65
                    ? "Good Work! Keep Practicing."
                    : accuracy >= 40
                        ? "Keep Learning and Improving."
                        : "More Practice Will Help You Improve.";

        $("correctFill").style.width =
            `${(correct / total) * 100}%`;

        $("wrongFill").style.width =
            `${(wrong / total) * 100}%`;

        $("unansweredFill").style.width =
            `${(unattempted / total) * 100}%`;

        $("correctPercentage").textContent =
            `${Math.round((correct / total) * 100)}%`;

        $("wrongPercentage").textContent =
            `${Math.round((wrong / total) * 100)}%`;

        $("unansweredPercentage").textContent =
            `${Math.round((unattempted / total) * 100)}%`;

        $("scoreCircle").style.background =
            `conic-gradient(#16a34a ${percentage}%, #e5e7eb ${percentage}%)`;

        updateDashboardResults(data);

        renderTopicPerformance(data.review);

        renderAnswerReview(data.review);

    }


    /* ==========================================
       FORMAT TIME
    ========================================== */

    function formatTime(seconds) {

        const minutes = Math.floor(seconds / 60);

        const remaining = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;

    }


    /* ==========================================
       UPDATE DASHBOARD RESULTS
    ========================================== */

    function updateDashboardResults(data) {

        $("dashboardTotalQuestions").textContent =
            data.totalQuestions;

        $("dashboardAttempted").textContent =
            data.attempted;

        $("dashboardCorrect").textContent =
            data.correct;

        const accuracy = data.attempted
            ? Math.round((data.correct / data.attempted) * 100)
            : 0;

        $("dashboardAccuracy").textContent =
            `${accuracy}%`;

    }


    /* ==========================================
       TOPIC PERFORMANCE
    ========================================== */

    function renderTopicPerformance(review) {

        const container = $("topicPerformanceContainer");

        container.innerHTML = "";

        const topics = {};

        review.forEach(item => {

            const topic = item.topic || "Other";

            if (!topics[topic]) {
                topics[topic] = {
                    total: 0,
                    correct: 0
                };
            }

            topics[topic].total++;

            if (item.status === "correct") {
                topics[topic].correct++;
            }

        });

        Object.entries(topics).forEach(([name, stats]) => {

            const percentage =
                Math.round((stats.correct / stats.total) * 100);

            const card = document.createElement("div");

            card.className = "topic-result";

            const heading = document.createElement("h4");

            heading.textContent = name;

            const details = document.createElement("p");

            details.textContent =
                `${stats.correct} correct out of ${stats.total} questions`;

            const track = document.createElement("div");

            track.className = "performance-track";

            const fill = document.createElement("div");

            fill.className = "performance-fill correct-fill";

            fill.style.width = `${percentage}%`;

            track.appendChild(fill);

            card.appendChild(heading);
            card.appendChild(details);
            card.appendChild(track);

            container.appendChild(card);

        });

    }


    /* ==========================================
       ANSWER REVIEW
    ========================================== */

    function renderAnswerReview(review) {

        const container = $("answerReviewContainer");

        container.innerHTML = "";

        review.forEach((item, index) => {

            const card = document.createElement("article");

            card.className = "answer-review-card";

            card.dataset.status = item.status;

            const heading = document.createElement("h4");

            heading.textContent =
                `Question ${index + 1}: ${item.questionText || item.question}`;

            const status = document.createElement("p");

            status.textContent =
                `Status: ${item.status.toUpperCase()}`;

            const yourAnswer = document.createElement("p");

            yourAnswer.textContent =
                `Your Answer: ${formatAnswer(item.userAnswer, item.options)}`;

            const correctAnswer = document.createElement("p");

            correctAnswer.textContent =
                `Correct Answer: ${formatAnswer(item.correctAnswer, item.options)}`;

            const explanation = document.createElement("p");

            explanation.textContent =
                `Explanation: ${item.explanation || "No explanation available."}`;

            card.appendChild(heading);
            card.appendChild(status);
            card.appendChild(yourAnswer);
            card.appendChild(correctAnswer);
            card.appendChild(explanation);

            container.appendChild(card);

        });

        setupReviewFilters();

    }


    /* ==========================================
       REVIEW FILTERS
    ========================================== */

    function setupReviewFilters() {

        const buttons =
            document.querySelectorAll(".filter-btn");

        buttons.forEach(button => {

            button.addEventListener("click", () => {

                buttons.forEach(item =>
                    item.classList.remove("active")
                );

                button.classList.add("active");

                const filter = button.dataset.filter;

                document.querySelectorAll(".answer-review-card")
                    .forEach(card => {

                        card.style.display =
                            filter === "all" ||
                            card.dataset.status === filter
                                ? ""
                                : "none";

                    });

            });

        });

    }


    /* ==========================================
       RESET EXAMINATION
    ========================================== */

    function resetQuiz() {

        clearInterval(timerInterval);

        closeSubmitModal();

        elements.quizSection.classList.add("hidden");

        elements.resultsSection.classList.add("hidden");

        elements.configuration.classList.remove("hidden");

        elements.configuration.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        updateAvailability();

    }


    /* ==========================================
       RETAKE EXAMINATION
    ========================================== */

    function retakeQuiz() {

        if (!lastSettings) return;

        elements.topicSelect.value = lastSettings.topic;

        elements.difficultySelect.value = lastSettings.difficulty;

        elements.questionType.value = lastSettings.type;

        elements.questionCount.value =
            lastSettings.count >= 100
                ? "all"
                : String(lastSettings.count);

        elements.markingSelect.value =
            String(lastSettings.marks);

        elements.timerSelect.value =
            String(lastSettings.timer);

        startQuiz();

    }


    /* ==========================================
       EVENT LISTENERS
    ========================================== */

    elements.startQuizBtn.addEventListener(
        "click",
        startQuiz
    );

    elements.nextBtn.addEventListener(
        "click",
        nextQuestion
    );

    elements.previousBtn.addEventListener(
        "click",
        previousQuestion
    );

    elements.markReviewBtn.addEventListener(
        "click",
        toggleReview
    );

    elements.hintBtn.addEventListener(
        "click",
        toggleHint
    );

    elements.submitQuizBtn.addEventListener(
        "click",
        openSubmitModal
    );

    elements.cancelSubmitBtn.addEventListener(
        "click",
        closeSubmitModal
    );

    elements.confirmSubmitBtn.addEventListener(
        "click",
        finishQuiz
    );

    elements.retakeQuizBtn.addEventListener(
        "click",
        retakeQuiz
    );

    elements.newQuizBtn.addEventListener(
        "click",
        resetQuiz
    );


    /* ==========================================
       APPLICATION READY
    ========================================== */

    console.log("TuxTrail Quiz Application Loaded Successfully.");

});
