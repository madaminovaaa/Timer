const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

const alarmSound = document.getElementById("alarmSound");

let seconds = 0;
let timerInterval = null;
const reminderTime = 1800;

function updateTimer() {
    seconds++;

    const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');

    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
    if (seconds % reminderTime === 0) {
        showReminder();
    }
}

function startTimer() {
    if (!timerInterval) {
        timerInterval = setInterval(updateTimer, 1000);
    }
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    seconds = 0;
    timerDisplay.textContent = "00:00:00";
}

function showReminder() {
    popup.style.display = "flex";
    alarmSound.play();

    if (Notification.permission === "granted") {
        new Notification("Eye Break Reminder 👀", {
            body: "You have worked for 2 hours. Time to rest your eyes!"
        });
    }
}

if ("Notification" in window) {
    Notification.requestPermission();
}

closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);