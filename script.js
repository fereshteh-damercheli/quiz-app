const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const questionBox = document.getElementById("question");
const answerBox = document.getElementById("answer");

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
    }
]
let current = 0;
let score = 0;

function showQuestion() {
    const item = quiz[current];
    questionBox.textContent = item.question;
    answerBox.innerHTML = "";
    item.answer.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;
        answerBox.appendChild(button);
        button.addEventListener("click", () => {
            if (!answer.correct) {
                button.classList.add("wrong");
            }
            answerBox.querySelectorAll(".answer-btn").forEach(btn => {
                if (btn.dataset.correct === "true") {
                    btn.classList.add("correct");
                }
                btn.disabled=true;
            })
            setTimeout(() => {
                current++;
                showQuestion();
            }, 3000)
        })
    })
}

showQuestion();

