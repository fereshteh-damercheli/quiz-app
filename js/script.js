const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const questionBox = document.getElementById("question");
const answerBox = document.getElementById("answer");
const scoreCounter = document.getElementById("score-info");
const questionCounter = document.getElementById("question-info");
const progressBar = document.getElementById("progress-bar");
const resultScreen = document.getElementById("result-screen");
const resultText = document.getElementById("result");
const restartBtn = document.getElementById("restart");

startBtn.addEventListener("click", () => {
    startBtn.style.backgroundColor = "#c15e11";
    startScreen.style.display = "none";
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
})
let quiz = [
    {
        question: "what is the capital of France?",
        answer: [
            {text: "tehran", correct: false},
            {text: "rome", correct: false},
            {text: "paris", correct: true},
            {text: "dubai", correct: false},
        ]
    },
    {
        question: "what is the capital of iran?",
        answer: [
            {text: "tehran", correct: true},
            {text: "rome", correct: false},
            {text: "paris", correct: false},
            {text: "dubai", correct: false},
        ]
    },
    {
        question: "what is the capital of The US?",
        answer: [
            {text: "chicago", correct: false},
            {text: "new york", correct: false},
            {text: "washington", correct: true},
            {text: "los angeles", correct: false},
        ]
    }
]
let current = 0;
let score = 0;

function showQuestion() {
    const item = quiz[current];

    questionBox.textContent = item.question;
    answerBox.innerHTML = "";
    questionCounter.getElementsByTagName("span")[0].textContent = current + 1;
    questionCounter.getElementsByTagName("span")[1].textContent = quiz.length;
    let progress = (current + 1) / quiz.length * 100;
    // progress=Math.round(progress);
    progressBar.style.width = progress + "%";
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

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    resultText.textContent = `your score is ${score}`;

}

restartBtn.addEventListener('click', () => {
    current = 0;
    score = 0;
    scoreCounter.getElementsByTagName("span")[0].innerText = score;
    restartBtn.style.backgroundColor = "#c15e11";
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");
    showQuestion();
})




