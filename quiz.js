// Web Dev I Lab Assignment 4
// Prompt Quizzer – A Quiz Game

// Array of quiz questions and their correct answers
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0; // Initialize score

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {
        // Ask the current question
        const userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
        );

        // Handle Cancel separately
        if (userAnswer === null) {
            alert("Quiz cancelled. Your current score is " + score +
                  " out of " + quizQuestions.length + ".");
            return;
        }

        // Normalize input: lowercase and remove extra spaces
        const normalizedAnswer = userAnswer.toLowerCase().trim();

        // Check the answer
        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert("Wrong answer! The correct answer is: " +
                  quizQuestions[i].answer);
        }
    }

    // Display the final score
    alert("Quiz Over! Your final score is " + score +
          " out of " + quizQuestions.length + ".");
}

// Start the quiz
runQuiz();
