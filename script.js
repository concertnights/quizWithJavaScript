// DOM Elements

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false},
            { text: "Berlin", correct: false},
            { text: "Paris", correct: true},
            { text: "Madrid", correct: false},
        ],
    },
    {
        question: "What name is singer-actor Stefani Germanotta better known by?",
        answers: [
            { text: "Beyonce", correct: false},
            { text: "Lady Gaga", correct: true},
            { text: "Sabrina Carpenter", correct: false},
            { text: "Britney Spears", correct: false},
        ],
    },
        {
        question: "The first iPhone was released in what year?",
        answers: [
            { text: "2007", correct: true},
            { text: "2004", correct: false},
            { text: "2006", correct: false},
            { text: "2009", correct: false},
        ],
    },
            {
        question: "What singer holds the record for most Grammy nominations?",
        answers: [
            { text: "Taylor Swift", correct: false},
            { text: "Billie Eilish", correct: false},
            { text: "Beyonce", correct: true},
            { text: "Madonna", correct: false},
        ],
    },
            {
        question: "What is the Chemical Formula for Water?",
        answers: [
            { text: "H₂0", correct: true},
            { text: "OH", correct: false},
            { text: "0H₂", correct: false},
            { text: "CO₂", correct: false},
        ],
    },

];


// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0
let answersDisabled = false

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz(){
    // reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;
    startScreen.classList.remove("active")
    quizScreen.classList.add("active")

    showQuestion()
}


function showQuestion() {
    // reset state
    answersDisabled = false

    const currentQuestion = quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent = currentQuestionIndex + 1

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%"
    
    questionText.textContent = currentQuestion.question

    answersContainer.innerHTML = "",

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("Button")
        button.textContent = answer.text
        button.classList.add("answers-btn")

        // what is dataset? it is a property of the button element that allows you to store custom data
        button.dataset.correct = answer.correct
        
        button.addEventListener("click",selectAnswer)

        answersContainer.appendChild(button)
    })
}

function selectAnswer (event) {
    // optimistation check
    if(answersDisabled) return

    answersDisabled = true
    
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct ==="true"){
            button.classList.add("correct")
        } else{
            button.classList.add("incorrect")
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score
    }
    setTimeout(() => {
        currentQuestionIndex++;
        // check if there are more questions or if the quiz is over
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion()
        } else{
            showResults()
        }
    }, 1000)
}

function showResults() {
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100

    if(percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!"
    } else {
        resultMessage.textContent = "You suck, study next time!!!"
    }
}

function restartQuiz(){
    resultScreen.classList.remove("active")
    startQuiz();
}

