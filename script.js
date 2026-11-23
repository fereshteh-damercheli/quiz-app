const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const questionBox = document.getElementById("question");
const answerBox = document.getElementById("answer");
let scoreCounter = document.getElementById("score-info");
let questionCounter = document.getElementById("question-info");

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
    questionCounter.getElementsByTagName("span")[0].textContent = current+1;
    questionCounter.getElementsByTagName("span")[1].textContent = quiz.length;
    item.answer.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
        button.dataset.correct = answer.correct;
        answerBox.appendChild(button);
        button.addEventListener("click", () => {
            if (!answer.correct) {
                button.classList.add("wrong");
            }else{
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
                showQuestion();
            }, 1000)
        })

    })
}

showQuestion();

