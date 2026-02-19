// Quiz Data - Array of Question Objects
const quizData = [
    {
        question: "What is JavaScript?",
        a: "A programming language",
        b: "A markup language",
        c: "A database system",
        d: "An operating system",
        correct: "a"
    },
    {
        question: "Which HTML element is used to define an unordered list?",
        a: "<ol>",
        b: "<ul>",
        c: "<list>",
        d: "<items>",
        correct: "b"
    },
    {
        question: "What does CSS stand for?",
        a: "Computer Style Sheets",
        b: "Cascading Style Sheets",
        c: "Creative Style System",
        d: "Code Standard Sheet",
        correct: "b"
    },
    {
        question: "Which of the following is NOT a JavaScript data type?",
        a: "String",
        b: "Number",
        c: "Boolean",
        d: "Float",
        correct: "d"
    },
    {
        question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "Home Tool Markup Language",
        c: "Hyperlinks and Text Markup Language",
        d: "High Tech Modern Language",
        correct: "a"
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        a: "shift()",
        b: "push()",
        c: "pop()",
        d: "unshift()",
        correct: "b"
    },
    {
        question: "What is the correct way to create a function in JavaScript?",
        a: "def myFunction() {}",
        b: "function myFunction() {}",
        c: "myFunction = () => {}",
        d: "Both B and C are correct",
        correct: "d"
    },
    {
        question: "Which of the following is the correct syntax for creating a comment in CSS?",
        a: "// This is a comment",
        b: "<!-- This is a comment -->",
        c: "/* This is a comment */",
        d: "# This is a comment",
        correct: "c"
    },
    {
        question: "What does the 'this' keyword refer to in JavaScript?",
        a: "The global object",
        b: "The parent object",
        c: "The current object context",
        d: "The previous object",
        correct: "c"
    },
    {
        question: "Which of the following is used to store multiple values in a single variable?",
        a: "Variable",
        b: "Array",
        c: "Function",
        d: "Object",
        correct: "b"
    }
];

// State Variables
let currentQuestion = 0;
let score = 0;
let answered = [];
let selectedAnswers = [];

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');

const startBtn = document.getElementById('startBtn');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const restartBtn = document.getElementById('restartBtn');
const downloadBtn = document.getElementById('downloadBtn');

const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('optionsContainer');
const feedbackMessage = document.getElementById('feedbackMessage');
const questionNumber = document.getElementById('questionNumber');
const scoreDisplay = document.getElementById('scoreDisplay');
const progressFill = document.getElementById('progressFill');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadQuestionFromLocalStorage();
});

// Setup Event Listeners
function setupEventListeners() {
    startBtn.addEventListener('click', startQuiz);
    submitBtn.addEventListener('click', submitAnswer);
    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', previousQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    downloadBtn.addEventListener('click', downloadResults);
}

// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = new Array(quizData.length).fill(false);
    selectedAnswers = new Array(quizData.length).fill(null);
    
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    
    loadQuestion();
}

// Load Question
function loadQuestion() {
    const question = quizData[currentQuestion];
    
    // Update progress
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressFill.style.width = progress + '%';
    
    // Update question number
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Display question
    questionElement.textContent = question.question;
    
    // Clear previous options
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        const radio = option.querySelector('input[type="radio"]');
        const label = option.querySelector('.option-label');
        const optionKey = String.fromCharCode(97 + index); // a, b, c, d
        
        radio.value = optionKey;
        label.textContent = question[optionKey];
        
        // Remove all classes
        option.classList.remove('correct', 'incorrect', 'selected');
        
        // Re-enable radio buttons
        radio.disabled = false;
        
        // Restore previous selection if exists
        if (selectedAnswers[currentQuestion] === optionKey) {
            radio.checked = true;
            option.classList.add('selected');
        } else {
            radio.checked = false;
        }
    });
    
    // Clear feedback message
    feedbackMessage.textContent = '';
    feedbackMessage.classList.remove('correct', 'incorrect');
    
    // Reset buttons
    submitBtn.style.display = 'block';
    nextBtn.style.display = 'none';
    submitBtn.disabled = false;
    
    // Update previous button state
    if (currentQuestion === 0) {
        prevBtn.disabled = true;
    } else {
        prevBtn.disabled = false;
    }
    
    // If already answered, show the answer
    if (answered[currentQuestion]) {
        showAnswerFeedback();
    }
}

// Submit Answer
function submitAnswer() {
    const selectedRadio = document.querySelector('input[type="radio"]:checked');
    
    if (!selectedRadio) {
        alert('Please select an answer!');
        return;
    }
    
    const userAnswer = selectedRadio.value;
    const correctAnswer = quizData[currentQuestion].correct;
    
    // Store the answer
    selectedAnswers[currentQuestion] = userAnswer;
    answered[currentQuestion] = true;
    
    // Check if correct
    if (userAnswer === correctAnswer) {
        score++;
        feedbackMessage.textContent = '✓ Correct Answer!';
        feedbackMessage.classList.add('correct');
    } else {
        feedbackMessage.textContent = '✗ Incorrect Answer';
        feedbackMessage.classList.add('incorrect');
    }
    
    // Disable radio buttons and show feedback
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        const radio = option.querySelector('input[type="radio"]');
        const optionKey = String.fromCharCode(97 + index);
        
        radio.disabled = true;
        
        if (optionKey === correctAnswer) {
            option.classList.add('correct');
        } else if (optionKey === userAnswer && userAnswer !== correctAnswer) {
            option.classList.add('incorrect');
        }
    });
    
    // Update score display
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Update button states
    submitBtn.style.display = 'none';
    submitBtn.disabled = true;
    nextBtn.style.display = 'block';
    
    // Save state to localStorage
    saveQuestionToLocalStorage();
}

// Show Answer Feedback (when returning to answered question)
function showAnswerFeedback() {
    const correctAnswer = quizData[currentQuestion].correct;
    const userAnswer = selectedAnswers[currentQuestion];
    
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        const radio = option.querySelector('input[type="radio"]');
        const optionKey = String.fromCharCode(97 + index);
        
        radio.disabled = true;
        
        if (optionKey === correctAnswer) {
            option.classList.add('correct');
        } else if (optionKey === userAnswer && userAnswer !== correctAnswer) {
            option.classList.add('incorrect');
        }
    });
    
    if (userAnswer === correctAnswer) {
        feedbackMessage.textContent = '✓ Correct Answer!';
        feedbackMessage.classList.add('correct');
    } else {
        feedbackMessage.textContent = '✗ Incorrect Answer';
        feedbackMessage.classList.add('incorrect');
    }
    
    // Show navigation buttons
    submitBtn.style.display = 'none';
    nextBtn.style.display = 'block';
    submitBtn.disabled = true;
}

// Next Question
function nextQuestion() {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

// Previous Question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// Show Results
function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    const correctCount = score;
    const incorrectCount = quizData.length - score;
    const accuracy = Math.round((score / quizData.length) * 100);
    
    // Update result display
    document.getElementById('finalScore').textContent = score;
    document.getElementById('totalQuestions').textContent = quizData.length;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('incorrectCount').textContent = incorrectCount;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Set result message
    const resultMessage = document.getElementById('resultMessage');
    const resultDescription = document.getElementById('resultDescription');
    
    if (accuracy >= 90) {
        resultMessage.textContent = '🎉 Outstanding!';
        resultDescription.textContent = 'You have mastered this topic!';
    } else if (accuracy >= 70) {
        resultMessage.textContent = '👏 Great Job!';
        resultDescription.textContent = 'You did an excellent job on this quiz!';
    } else if (accuracy >= 50) {
        resultMessage.textContent = '😊 Good Effort!';
        resultDescription.textContent = 'You can do better. Try again!';
    } else {
        resultMessage.textContent = '💪 Keep Trying!';
        resultDescription.textContent = 'Review the material and attempt again.';
    }
    
    // Display review
    displayReview();
    
    // Save results to localStorage
    saveResultsToLocalStorage({
        score: correctCount,
        total: quizData.length,
        accuracy: accuracy,
        date: new Date().toLocaleString()
    });
}

// Display Review
function displayReview() {
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    quizData.forEach((question, index) => {
        const userAnswer = selectedAnswers[index];
        const correctAnswer = question.correct;
        const isCorrect = userAnswer === correctAnswer;
        
        const reviewItem = document.createElement('div');
        reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        reviewItem.innerHTML = `
            <div class="review-item-question">Q${index + 1}: ${question.question}</div>
            <div class="review-item-answer">
                <span class="review-item-label">Your Answer:</span>
                <span class="review-item-answer user">${userAnswer ? question[userAnswer].toUpperCase() : 'Not answered'}</span>
            </div>
            ${!isCorrect ? `
                <div class="review-item-answer">
                    <span class="review-item-label">Correct Answer:</span>
                    <span class="review-item-answer correct">${question[correctAnswer].toUpperCase()}</span>
                </div>
            ` : ''}
        `;
        
        reviewContainer.appendChild(reviewItem);
    });
}

// Restart Quiz
function restartQuiz() {
    resultsScreen.classList.remove('active');
    startScreen.classList.add('active');
    clearQuestionFromLocalStorage();
}

// Download Results
function downloadResults() {
    const correctCount = quizData.length - (quizData.length - score);
    const accuracy = Math.round((score / quizData.length) * 100);
    
    let content = 'QUIZ RESULTS\n';
    content += '='.repeat(50) + '\n\n';
    content += `Date: ${new Date().toLocaleString()}\n`;
    content += `Total Questions: ${quizData.length}\n`;
    content += `Correct Answers: ${correctCount}\n`;
    content += `Incorrect Answers: ${quizData.length - correctCount}\n`;
    content += `Accuracy: ${accuracy}%\n\n`;
    
    content += 'ANSWER REVIEW\n';
    content += '='.repeat(50) + '\n\n';
    
    quizData.forEach((question, index) => {
        const userAnswer = selectedAnswers[index];
        const correctAnswer = question.correct;
        const isCorrect = userAnswer === correctAnswer;
        
        content += `Q${index + 1}: ${question.question}\n`;
        content += `Your Answer: ${userAnswer ? question[userAnswer] : 'Not answered'}\n`;
        content += `Correct Answer: ${question[correctAnswer]}\n`;
        content += `Result: ${isCorrect ? '✓ CORRECT' : '✗ INCORRECT'}\n\n`;
    });
    
    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-results-${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// LocalStorage Functions
function saveQuestionToLocalStorage() {
    const quizState = {
        currentQuestion: currentQuestion,
        score: score,
        answered: answered,
        selectedAnswers: selectedAnswers
    };
    localStorage.setItem('quizState', JSON.stringify(quizState));
}

function loadQuestionFromLocalStorage() {
    const saved = localStorage.getItem('quizState');
    if (saved) {
        // Uncomment to resume quiz from where user left off
        // const state = JSON.parse(saved);
        // currentQuestion = state.currentQuestion;
        // score = state.score;
        // answered = state.answered;
        // selectedAnswers = state.selectedAnswers;
    }
}

function clearQuestionFromLocalStorage() {
    localStorage.removeItem('quizState');
}

function saveResultsToLocalStorage(results) {
    let allResults = JSON.parse(localStorage.getItem('quizResults')) || [];
    allResults.push(results);
    localStorage.setItem('quizResults', JSON.stringify(allResults));
}
