// get elements from html
const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const questionBox = document.getElementById("question");
const answerBox = document.getElementById("answer");
const scoreCounter = document.getElementById("score-info");
const questionCounter = document.getElementById("question-info");
const progressBar = document.getElementById("progress-bar");
const resultScreen = document.getElementById("result-screen");
const header = document.getElementById("header");
const resultText = document.getElementById("result");
const restartBtn = document.getElementById("restart");
const resultQuality = document.getElementById("quality");

// definition for start button's interaction

startBtn.addEventListener("click", () => {
    startBtn.style.backgroundColor = "#c15e11";
    startScreen.style.display = "none";
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
})

// generate question lists

let quiz = [
    {
        question: "what is the capital of Italy?",
        answer: [
            {text: "Tokyo", correct: false},
            {text: "Kingston", correct: false},
            {text: "Rome", correct: true},
            {text: "Dublin", correct: false},
        ]
    },
    {
        question: "what is the capital of Indonesia?",
        answer: [
            {text: "Jakarta", correct: true},
            {text: "Victoria", correct: false},
            {text: "San Marino", correct: false},
            {text: "Lisbon", correct: false},
        ]
    },
    {
        question: "what is the capital of Iran?",
        answer: [
            {text: "Doha", correct: false},
            {text: "Tehran", correct: true},
            {text: "Baghdad", correct: false},
            {text: "New Delhi", correct: false},
        ]
    },
    {
        question: "what is the capital of Greece?",
        answer: [
            {text: "Accra", correct: false},
            {text: "Athens", correct: true},
            {text: "Seoul", correct: false},
            {text: "Cairo", correct: false},
        ]
    },
    {
        question: "what is the capital of Jamaica?",
        answer: [
            {text: "Helsinki", correct: false},
            {text: "Banjul", correct: false},
            {text: "Accra", correct: false},
            {text: "Kingston", correct: true},
        ]
    },
    {
        question: "what is the capital of Germany?",
        answer: [
            {text: "Berlin", correct: true},
            {text: "Dublin", correct: false},
            {text: "Harvard", correct: false},
            {text: "Homburg", correct: false},
        ]
    },
    {
        question: "what is the capital of United Kingdom?",
        answer: [
            {text: "Edinburgh", correct: false},
            {text: "Oxford", correct: false},
            {text: "London", correct: true},
            {text: "Shire", correct: false},
        ]
    },
    {
        question: "what is the capital of Russia?",
        answer: [
            {text: "Saint Petersburg", correct: false},
            {text: "Moscow", correct: true},
            {text: "Belgrade", correct: false},
            {text: "Bangkok", correct: false},
        ]
    }
]

//Initial definition

let current = 0;  //current refers to current question
let score = 0;    // user score at first is 0

//ShowQuestion function definition
function showQuestion() {
    const item = quiz[current];
    questionBox.textContent = item.question;
    answerBox.innerHTML = "";
    //show some current data for user
    questionCounter.getElementsByTagName("span")[0].textContent = current + 1;
    questionCounter.getElementsByTagName("span")[1].textContent = quiz.length;
    //create progress bar
    let progress = (current + 1) / quiz.length * 100;
    progressBar.style.width = progress + "%";

    //handle answer interaction
    item.answer.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;
        answerBox.appendChild(button);
        button.addEventListener("click", () => {
            if (!answer.correct) {
                button.classList.add("wrong");
            } else {
                score++;
                scoreCounter.getElementsByTagName("span")[0].innerText = score;
            }
            answerBox.querySelectorAll(".answer-btn").forEach(btn => {
                if (btn.dataset.correct === "true") {
                    btn.classList.add("correct");

                }
                btn.disabled = true;
            })
            setTimeout(() => {
                current++;
                if (current < quiz.length) {
                    showQuestion();
                } else {
                    showResult()
                }
            }, 1000)


        })

    })
}

showQuestion();

//ShowQuestion function definition

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    resultText.textContent = `your score : ${score}`;
    if (score < 4) {
        header.textContent = `Nice try!`;
        resultQuality.textContent = `Your general information level is C .\n you need read more and try again later.\n If you want to try again now please click down here.`;
    } else if (score >= 4 && score < 7) {
        header.textContent = `Well done!`;
        resultQuality.textContent = `Your general information level is B .\n It's pretty good and you are talented\n If you want to try again , please click down here.`;
    } else {
        header.textContent = `Congratulations!`;
        resultQuality.textContent = ` Your general information level is A .\n you are brilliant and so talented\n If you want to try again , please click down here.`;
    }

}

// definition for click handler at the last page

restartBtn.addEventListener('click', () => {
    current = 0;  //restart quiz and start questions from 0 index
    score = 0;   // for restart score should calculate again
    scoreCounter.getElementsByTagName("span")[0].innerText = score;
    restartBtn.style.backgroundColor = "#c15e11";
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
})




