const startBtn = document.getElementById("startBtn");
const inputScreen = document.getElementById("inputScreen");
const countdownScreen = document.getElementById("countdownScreen");
const dashboard = document.getElementById("dashboard");

const countdownText = document.getElementById("countdown");
const welcomeText = document.getElementById("welcomeText");
const ageCounter = document.getElementById("ageCounter");

let dobDate;
let countdown = 3;

// START BUTTON
startBtn.addEventListener("click", () => {
    const name = document.getElementById("username").value;
    const dob = document.getElementById("dob").value;

    if (!name || !dob) {
        alert("Please enter all details");
        return;
    }

    dobDate = new Date(dob);
    welcomeText.innerHTML = `Hello, ${name} 👋`;

    inputScreen.classList.add("hidden");
    countdownScreen.classList.remove("hidden");

    startCountdown();
});

// COUNTDOWN
function startCountdown() {
    countdownText.innerHTML = countdown;

    const timer = setInterval(() => {
        countdown--;
        countdownText.innerHTML = countdown;

        if (countdown === 0) {
            clearInterval(timer);
            countdownScreen.classList.add("hidden");
            dashboard.classList.remove("hidden");
            startAgeCounter();
        }
    }, 1000);
}

// LIVE AGE COUNTER
function startAgeCounter() {
    setInterval(() => {
        const now = new Date();
        const diff = now - dobDate;

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);
        const years = Math.floor(days / 365);

        ageCounter.innerHTML =
            `${years} Years | ${days} Days | ${hours} Hours | ${minutes} Minutes | ${seconds} Seconds`;
    }, 1000);
}

// CALCULATOR
let expression = "";

function press(value) {
    expression += value;
    document.getElementById("calcDisplay").value = expression;
}

function clearCalc() {
    expression = "";
    document.getElementById("calcDisplay").value = "";
}

function calculate() {
    try {
        expression = eval(expression).toString();
        document.getElementById("calcDisplay").value = expression;
    } catch {
        document.getElementById("calcDisplay").value = "Error";
        expression = "";
    }
}
