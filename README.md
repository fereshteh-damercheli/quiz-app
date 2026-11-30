**Mini Quiz App**

A simple, interactive quiz app built with HTML, CSS and vanilla JavaScript.
Answer multiple-choice questions, get instant feedback, track your score and progress, and see your result at the end.
*Built as a learning project to practice DOM manipulation, events and state handling in JavaScript.*

**Features**

* Start screen, quiz screen and result screen

* Multiple-choice questions loaded from a JavaScript array 

* Instant feedback: the clicked answer turns green (correct) or red (wrong)

* The correct answer is always revealed after you click

* Answer buttons are locked after the first click (no double answering)

* Automatic move to the next question after a short delay

* Live score counter

* Question counter ("Question 2 of 5")

* Animated progress bar

* Final result screen with your score

* Try again button to restart the quiz


*No frameworks and no libraries. Everything runs in the browser.*

**How It Works**

- Questions are stored in an array of objects. Each question has a text and a list of answers, and each answer has a correct flag.

- showQuestion() renders the current question, creates the answer buttons, and updates the question counter and progress bar.

- When an answer is clicked, the quiz checks answer.correct, updates the score, colors the buttons, and disables all answers.

- After a short delay (setTimeout), the quiz either shows the next question or the result screen.

- Screens are switched by toggling the active class. CSS controls what is visible (display: none by default, display: flex when active).

**Author**

*Fereshteh Damercheli*

GitHub: @fereshteh-damercheli
