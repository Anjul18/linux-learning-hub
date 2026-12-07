```javascript
/* =====================================================
   TuxTrail - MCQ Quiz Engine
   File: mcqs/js/quiz-engine.js
   ===================================================== */

const QuizEngine = (() => {

    let questions = [];
    let currentQuestionIndex = 0;
    let userAnswers = [];
    let score = 0;
    let totalQuestions = 0;
    let quizFinished = false;

    // Initialize quiz
    function init(questionList, questionLimit = 20) {

        if (!Array.isArray(questionList) || questionList.length === 0) {
            throw new Error("No questions available.");
        }

        questions = [...questionList];

        // Shuffle questions
        questions = shuffleArray(questions);

        // Select requested number of questions
        questions = questions.slice(
            0,
            Math.min(questionLimit, questions.length)
        );

        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        totalQuestions = questions.length;
        quizFinished = false;

        return getCurrentQuestion();
    }

    // Shuffle array
    function shuffleArray(array) {

        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] =
                [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    // Get current question
    function getCurrentQuestion() {

        if (quizFinished || currentQuestionIndex >= totalQuestions) {
            return null;
        }

        const question = questions[currentQuestionIndex];

        return {
            ...question,
            questionNumber: currentQuestionIndex + 1,
            totalQuestions: totalQuestions,
            progress: Math.round(
                ((currentQuestionIndex + 1) / totalQuestions) * 100
            )
        };
    }

    // Submit answer
    function submitAnswer(selectedAnswer) {

        if (quizFinished) {
            return {
                success: false,
                message: "Quiz already completed."
            };
        }

        const question = questions[currentQuestionIndex];

        if (!question) {
            return {
                success: false,
                message: "No question available."
            };
        }

        if (selectedAnswer === undefined || selectedAnswer === null) {
            return {
                success: false,
                message: "Please select an answer."
            };
        }

        // Prevent multiple submissions
        if (userAnswers[currentQuestionIndex]) {
            return {
                success: false,
                message: "Answer already submitted."
            };
        }

        const correctAnswer = question.answer;

        const isCorrect =
            String(selectedAnswer).trim().toLowerCase() ===
            String(correctAnswer).trim().toLowerCase();

        if (isCorrect) {
            score++;
        }

        userAnswers[currentQuestionIndex] = {
            questionId: question.id,
            question: question.question,
            selectedAnswer: selectedAnswer,
            correctAnswer: correctAnswer,
            isCorrect: isCorrect,
            explanation: question.explanation || ""
        };

        return {
            success: true,
            isCorrect: isCorrect,
            correctAnswer: correctAnswer,
            explanation: question.explanation || "",
            score: score
        };
    }

    // Move to next question
    function nextQuestion() {

        if (quizFinished) {
            return null;
        }

        if (!userAnswers[currentQuestionIndex]) {
            return {
                success: false,
                message: "Submit your answer first."
            };
        }

        currentQuestionIndex++;

        if (currentQuestionIndex >= totalQuestions) {
            return finishQuiz();
        }

        return {
            success: true,
            question: getCurrentQuestion()
        };
    }

    // Move to previous question
    function previousQuestion() {

        if (currentQuestionIndex <= 0) {
            return null;
        }

        currentQuestionIndex--;

        return getCurrentQuestion();
    }

    // Finish quiz
    function finishQuiz() {

        if (quizFinished) {
            return getResults();
        }

        quizFinished = true;

        const attempted = userAnswers.filter(Boolean).length;
        const correct = userAnswers.filter(
            answer => answer && answer.isCorrect
        ).length;

        const wrong = userAnswers.filter(
            answer => answer && !answer.isCorrect
        ).length;

        const skipped = totalQuestions - attempted;

        const percentage = totalQuestions > 0
            ? Math.round((correct / totalQuestions) * 100)
            : 0;

        return {
            completed: true,
            totalQuestions: totalQuestions,
            attempted: attempted,
            correct: correct,
            wrong: wrong,
            skipped: skipped,
            score: score,
            percentage: percentage,
            results: [...userAnswers]
        };
    }

    // Get final results
    function getResults() {

        const attempted = userAnswers.filter(Boolean).length;

        const correct = userAnswers.filter(
            answer => answer && answer.isCorrect
        ).length;

        const wrong = userAnswers.filter(
            answer => answer && !answer.isCorrect
        ).length;

        const skipped = totalQuestions - attempted;

        return {
            completed: quizFinished,
            totalQuestions: totalQuestions,
            attempted: attempted,
            correct: correct,
            wrong: wrong,
            skipped: skipped,
            score: score,
            percentage: totalQuestions
                ? Math.round((correct / totalQuestions) * 100)
                : 0,
            results: [...userAnswers]
        };
    }

    // Get answer review
    function getReview() {

        return userAnswers.map((answer, index) => {

            if (!answer) {
                return {
                    questionNumber: index + 1,
                    attempted: false,
                    status: "Skipped",
                    question: questions[index].question,
                    correctAnswer: questions[index].answer
                };
            }

            return {
                questionNumber: index + 1,
                attempted: true,
                question: answer.question,
                selectedAnswer: answer.selectedAnswer,
                correctAnswer: answer.correctAnswer,
                status: answer.isCorrect ? "Correct" : "Wrong",
                explanation: answer.explanation
            };
        });
    }

    // Restart quiz
    function restart() {

        return init(questions, totalQuestions);
    }

    // Get quiz progress
    function getProgress() {

        return {
            current: currentQuestionIndex + 1,
            total: totalQuestions,
            percentage: totalQuestions
                ? Math.round(
                    (userAnswers.filter(Boolean).length / totalQuestions) * 100
                )
                : 0
        };
    }

    // Public methods
    return {
        init,
        getCurrentQuestion,
        submitAnswer,
        nextQuestion,
        previousQuestion,
        finishQuiz,
        getResults,
        getReview,
        restart,
        getProgress
    };

})();

// Make available to other JavaScript files
window.QuizEngine = QuizEngine;
```
