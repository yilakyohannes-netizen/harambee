/* Economics National Exit Exam Portal Logic
   System Architecture & Implementation by Yilak Yohannes
*/

let studentName = "";
let examPool = [];
let timerInterval;

// Starts session, validates credentials, shifts display elements, and initializes clocks
function startExam() {
    const nameInput = document.getElementById('user-name');
    studentName = nameInput.value.trim();

    if (studentName === "") {
        alert("Verification Failed: Please enter your full name to access the examination database.");
        return;
    }

    // Dynamic UI Interface Transition
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('exam-screen').style.display = 'block';
    document.getElementById('display-name').innerText = studentName;

    loadQuestions();
    startTimer(180); // Initializes countdown for exactly 3 Hours (180 minutes)
}

// Aggregates, shuffles, limits problem pool size to exactly 100 entries, and parses onto HTML
function loadQuestions() {
    let combinedQuestions = [];
    
    // Safety verification check for database presence
    if (typeof examDatabase === 'undefined') {
        alert("CRITICAL LOGICAL ERROR: questions.js core dictionary reference not detected.");
        return;
    }

    // Pull questions from distinct categories dynamically
    for (let track in examDatabase) {
        combinedQuestions = combinedQuestions.concat(examDatabase[track]);
    }

    // Complete random shuffle algorithm
    combinedQuestions.sort(() => Math.random() - 0.5);
    
    // Extract a maximum slice of 100 entries for execution
    examPool = combinedQuestions.slice(0, 100);

    const quizArea = document.getElementById('quiz-area');
    quizArea.innerHTML = ""; // Hard clear target area

    // Append questions structurally to browser layout
    examPool.forEach((q, i) => {
        quizArea.innerHTML += `
            <div class="q-card">
                <p class="question-text"><strong>${i + 1}.</strong> ${q.question}</p>
                <div class="options">
                    <label><input type="radio" name="q${i}" value="a"> A. ${q.a}</label>
                    <label><input type="radio" name="q${i}" value="b"> B. ${q.b}</label>
                    <label><input type="radio" name="q${i}" value="c"> C. ${q.c}</label>
                    <label><input type="radio" name="q${i}" value="d"> D. ${q.d}</label>
                </div>
            </div>`;
    });
}

// Halts tracking metrics, calculates raw correct scores, aggregates error arrays for visual corrections
function submitExam() {
    clearInterval(timerInterval); // Stop tracking time execution loop
    
    let score = 0;
    let reviewHTML = "<hr><h2>Detailed Academic Corrections Review:</h2>";
    let wrongCount = 0;

    examPool.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        const userChoice = selected ? selected.value : "None";

        if (userChoice === q.correct) {
            score++;
        } else {
            wrongCount++;
            // Construct visual mistake feedback cards highlighting student inputs vs correct key properties
            reviewHTML += `
                <div class="q-card" style="border-left-color: #d32f2f; background-color: #fffbfa;">
                    <p><strong>Question ${i + 1}:</strong> ${q.question}</p>
                    <p style="color: #d32f2f; font-weight: 500; margin-bottom: 5px;">
                        Your Answer: ${userChoice.toUpperCase()} ${userChoice !== "None" ? "- " + q[userChoice] : "- [Skipped/Unanswered]"}
                    </p>
                    <p style="color: #00796b; font-weight: 600;">
                        Correct Academic Key: ${q.correct.toUpperCase()} - ${q[q.correct]}
                    </p>
                </div>`;
        }
    });

    if (wrongCount === 0) {
        reviewHTML += `<p style="color: #00796b; font-weight: bold; text-align: center;">Exemplary Execution! Zero conceptual errors logged.</p>`;
    }

    // Switch display screens
    document.getElementById('exam-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    document.getElementById('score-text').innerText = score;

    const messageBox = document.getElementById('performance-msg');
    if (score >= 50) {
        messageBox.innerHTML = `<span style="color: #00796b; font-weight: bold; font-size: 1.25rem;">Congratulations! You passed the Economics national exit exam simulation.</span>`;
    } else {
        messageBox.innerHTML = `<span style="color: #d32f2f; font-weight: bold; font-size: 1.25rem;">Result: Unsatisfactory. Remediate theoretical errors by examining flagged components below.</span>`;
    }

    // Inject corrective feedback structures into target element container
    document.getElementById('review-container').innerHTML = reviewHTML;
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Send screen view instantly back to score view
}

// Counts downward second by second, handles string pad logic additions, and triggers forced submission at terminal threshold 
function startTimer(minutes) {
    let rawSeconds = minutes * 60;
    const timeDisplayBlock = document.getElementById('timer');

    timerInterval = setInterval(() => {
        let m = Math.floor(rawSeconds / 60);
        let s = rawSeconds % 60;

        // String character balancing adjustments (e.g. padding zeroes)
        m = m < 10 ? "0" + m : m;
        s = s < 10 ? "0" + s : s;

        timeDisplayBlock.innerText = `${m}:${s}`;

        if (--rawSeconds < 0) {
            clearInterval(timerInterval);
            alert("Examination Window Expired. Saving all completed matrices and submitting responses immediately.");
            submitExam();
        }
    }, 1000);
}