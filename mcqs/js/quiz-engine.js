/* =====================================================
   TuxTrail - Compatible Quiz Engine
   File: mcqs/js/quiz-engine.js
===================================================== */

const QuizEngine = (() => {

    let questions = [];
    let currentIndex = 0;
    let answers = {};
    let markedQuestions = new Set();

    let finished = false;
    let startTime = null;
    let endTime = null;

    let settings = {
        questionLimit: 20,
        marksPerQuestion: 1,
        negativeMarks: 0,
        shuffle: true
    };

    function shuffleArray(array) {
        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }

        return result;
    }

    function init(questionList, options = {}) {

        if (!Array.isArray(questionList)) {
            throw new Error("Question bank must be an array.");
        }

        if (typeof options === "number") {
            settings.questionLimit = options;
        } else {
            settings = {
                ...settings,
                ...options
            };
        }

        let prepared = [...questionList];

        if (settings.shuffle) {
            prepared = shuffleArray(prepared);
        }

        const limit = Number(settings.questionLimit);

        questions = prepared.slice(
            0,
            limit > 0 ? limit : prepared.length
        );

        currentIndex = 0;
        answers = {};
        markedQuestions = new Set();

        finished = false;
        startTime = Date.now();
        endTime = null;

        return getCurrentQuestion();
    }

    function getCurrentQuestion() {

        if (!questions.length) return null;

        const question = questions[currentIndex];

        return {
            ...question,
            questionNumber: currentIndex + 1,
            totalQuestions: questions.length,
            progress: ((currentIndex + 1) / questions.length) * 100,
            userAnswer: answers[question.id] ?? null,
            isMarked: markedQuestions.has(question.id)
        };
    }

    function submitAnswer(answer) {

        if (finished || !questions.length) {
            return false;
        }

        const question = questions[currentIndex];

        if (question.type === "multi_select") {
            if (!Array.isArray(answer)) return false;
            answers[question.id] = [...answer];
        } else {
            answers[question.id] = answer;
        }

        return true;
    }

    function nextQuestion() {

        if (finished) return null;

        if (currentIndex < questions.length - 1) {
            currentIndex++;
            return getCurrentQuestion();
        }

        return null;
    }

    function previousQuestion() {

        if (finished || currentIndex <= 0) {
            return null;
        }

        currentIndex--;
        return getCurrentQuestion();
    }

    function goToQuestion(index) {

        if (
            finished ||
            !Number.isInteger(index) ||
            index < 0 ||
            index >= questions.length
        ) {
            return null;
        }

        currentIndex = index;

        return getCurrentQuestion();
    }

    function toggleMarkForReview() {

        if (finished || !questions.length) {
            return false;
        }

        const id = questions[currentIndex].id;

        if (markedQuestions.has(id)) {
            markedQuestions.delete(id);
            return false;
        }

        markedQuestions.add(id);
        return true;
    }

    function hasAnswer(answer) {

        if (Array.isArray(answer)) {
            return answer.length > 0;
        }

        return (
            answer !== null &&
            answer !== undefined &&
            String(answer).trim() !== ""
        );
    }

    function normalizeAnswer(answer) {

        if (Array.isArray(answer)) {
            return answer.map(String).sort();
        }

        return [String(answer ?? "")];
    }

    function checkAnswer(userAnswer, correctAnswer) {

        const user = normalizeAnswer(userAnswer);
        const correct = normalizeAnswer(correctAnswer);

        return (
            JSON.stringify(user) === JSON.stringify(correct)
        );
    }

    function getResults() {

        let attempted = 0;
        let correct = 0;
        let wrong = 0;
        let marks = 0;

        const review = questions.map(question => {

            const userAnswer = answers[question.id] ?? null;

            let status = "unattempted";

            if (hasAnswer(userAnswer)) {

                attempted++;

                if (
                    checkAnswer(
                        userAnswer,
                        question.correctAnswer
                    )
                ) {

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
                correctAnswer: question.correctAnswer,
                explanation: question.explanation || "",
                topic: question.category || question.topic || "General",
                difficulty: question.difficulty || "beginner",
                type: question.type || "single_select",
                status: status,
                isMarked: markedQuestions.has(question.id)
            };
        });

        const totalQuestions = questions.length;
        const unattempted = totalQuestions - attempted;

        const maximumMarks =
            totalQuestions *
            (Number(settings.marksPerQuestion) || 1);

        const timeTaken = startTime
            ? Math.floor(
                ((endTime || Date.now()) - startTime) / 1000
            )
            : 0;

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

        if (!finished) {
            finished = true;
            endTime = Date.now();
        }

        return getResults();
    }

    function getProgress() {

        const total = questions.length;

        const answered = Object.values(answers).filter(
            hasAnswer
        ).length;

        return {
            current: currentIndex + 1,
            total,
            answered,
            unanswered: total - answered,
            percentage: total
                ? (answered / total) * 100
                : 0
        };
    }

    function getQuestionStatus() {

        return questions.map((question, index) => ({
            id: question.id,
            number: index + 1,
            answered: hasAnswer(answers[question.id]),
            marked: markedQuestions.has(question.id),
            current: index === currentIndex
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
