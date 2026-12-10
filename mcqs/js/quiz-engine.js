/* =====================================================
   TuxTrail - Quiz Engine
   File: mcqs/js/quiz-engine.js
===================================================== */

const QuizEngine = (() => {
    let questions = [];
    let currentQuestionIndex = 0;
    let userAnswers = {};
    let markedQuestions = new Set();
    let quizFinished = false;

    let startTime = null;
    let endTime = null;

    let settings = {
        questionLimit: 20,
        marksPerQuestion: 1,
        negativeMarks: 0,
        shuffle: true
    };

    function shuffleArray(array) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    function init(questionList, options = 20) {
        if (!Array.isArray(questionList)) {
            throw new Error("Questions must be provided as an array.");
        }

        if (typeof options === "number") {
            settings.questionLimit = options;
        } else {
            settings = {
                ...settings,
                ...options
            };
        }

        let preparedQuestions = [...questionList];

        if (settings.shuffle) {
            preparedQuestions = shuffleArray(preparedQuestions);
        }

        const limit = Number(settings.questionLimit) || preparedQuestions.length;

        questions = preparedQuestions.slice(0, limit);

        currentQuestionIndex = 0;
        userAnswers = {};
        markedQuestions = new Set();
        quizFinished = false;

        startTime = Date.now();
        endTime = null;

        return getCurrentQuestion();
    }

    function getCurrentQuestion() {
        if (questions.length === 0) {
            return null;
        }

        const question = questions[currentQuestionIndex];

        return {
            ...question,
            questionNumber: currentQuestionIndex + 1,
            totalQuestions: questions.length,
            progress: ((currentQuestionIndex + 1) / questions.length) * 100,
            userAnswer: userAnswers[question.id] ?? null,
            isMarked: markedQuestions.has(question.id)
        };
    }

    function submitAnswer(answer) {
        if (quizFinished || questions.length === 0) {
            return false;
        }

        const question = questions[currentQuestionIndex];

        if (!question) {
            return false;
        }

        userAnswers[question.id] = answer;
        return true;
    }

    function nextQuestion() {
        if (quizFinished) return null;

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            return getCurrentQuestion();
        }

        return null;
    }

    function previousQuestion() {
        if (currentQuestionIndex > 0 && !quizFinished) {
            currentQuestionIndex--;
            return getCurrentQuestion();
        }

        return null;
    }

    function goToQuestion(index) {
        if (
            !quizFinished &&
            Number.isInteger(index) &&
            index >= 0 &&
            index < questions.length
        ) {
            currentQuestionIndex = index;
            return getCurrentQuestion();
        }

        return null;
    }

    function toggleMarkForReview() {
        if (quizFinished || questions.length === 0) {
            return false;
        }

        const questionId = questions[currentQuestionIndex].id;

        if (markedQuestions.has(questionId)) {
            markedQuestions.delete(questionId);
            return false;
        }

        markedQuestions.add(questionId);
        return true;
    }

    function normalizeAnswer(answer) {
        if (Array.isArray(answer)) {
            return answer.map(String).sort();
        }

        return String(answer ?? "").trim();
    }

    function isCorrect(userAnswer, correctAnswer) {
        const user = normalizeAnswer(userAnswer);
        const correct = normalizeAnswer(correctAnswer);

        if (Array.isArray(user) && Array.isArray(correct)) {
            return JSON.stringify(user) === JSON.stringify(correct);
        }

        return user === correct;
    }

    function getResults() {
        const totalQuestions = questions.length;
        let attempted = 0;
        let correct = 0;
        let wrong = 0;
        let marks = 0;

        const review = questions.map(question => {
            const userAnswer = userAnswers[question.id] ?? null;

            const hasAnswer =
                userAnswer !== null &&
                userAnswer !== undefined &&
                (Array.isArray(userAnswer)
                    ? userAnswer.length > 0
                    : String(userAnswer).trim() !== "");

            let status = "unattempted";

            if (hasAnswer) {
                attempted++;

                if (isCorrect(userAnswer, question.answer)) {
                    correct++;
                    marks += Number(settings.marksPerQuestion) || 1;
                    status = "correct";
                } else {
                    wrong++;
                    marks -= Number(settings.negativeMarks) || 0;
                    status = "wrong";
                }
            }

            return {
                id: question.id,
                question: question,
                questionText: question.question,
                options: question.options || [],
                userAnswer: userAnswer,
                correctAnswer: question.answer,
                explanation: question.explanation || "",
                topic: question.topic || "General",
                difficulty: question.difficulty || "Beginner",
                status: status,
                isMarked: markedQuestions.has(question.id)
            };
        });

        const unattempted = totalQuestions - attempted;
        const maximumMarks =
            totalQuestions * (Number(settings.marksPerQuestion) || 1);

        const timeTaken = endTime
            ? Math.floor((endTime - startTime) / 1000)
            : Math.floor((Date.now() - startTime) / 1000);

        return {
            totalQuestions,
            attempted,
            correct,
            wrong,
            unattempted,
            marks,
            maximumMarks,
            timeTaken,
            review
        };
    }

    function finishQuiz() {
        if (quizFinished) {
            return getResults();
        }

        quizFinished = true;
        endTime = Date.now();

        return getResults();
    }

    function getProgress() {
        const total = questions.length;
        const answered = Object.keys(userAnswers).filter(id => {
            const answer = userAnswers[id];

            return Array.isArray(answer)
                ? answer.length > 0
                : answer !== null &&
                  answer !== undefined &&
                  String(answer).trim() !== "";
        }).length;

        return {
            current: currentQuestionIndex + 1,
            total,
            answered,
            unanswered: total - answered,
            percentage: total ? (answered / total) * 100 : 0
        };
    }

    function getQuestionStatus() {
        return questions.map((question, index) => ({
            id: question.id,
            number: index + 1,
            answered: userAnswers[question.id] !== undefined,
            marked: markedQuestions.has(question.id),
            current: index === currentQuestionIndex
        }));
    }

    function restart() {
        return init(questions, {
            ...settings,
            shuffle: false
        });
    }

    return {
        init,
        getCurrentQuestion,
        submitAnswer,
        nextQuestion,
        previousQuestion,
        goToQuestion,
        toggleMarkForReview,
        finishQuiz,
        getResults,
        getProgress,
        getQuestionStatus,
        restart
    };
})();

window.QuizEngine = QuizEngine;
