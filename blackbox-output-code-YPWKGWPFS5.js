const textElement = document.getElementById('text');
const inputElement = document.getElementById('input');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');
const timeElement = document.getElementById('time');
const resetButton = document.getElementById('reset');

let startTime, endTime, timer, timeLeft = 60;
let originalText = textElement.textContent;
let isTestActive = false;

function startTest() {
    if (!isTestActive) {
        isTestActive = true;
        startTime = new Date().getTime();
        timer = setInterval(updateTimer, 1000);
    }
}

function updateTimer() {
    timeLeft--;
    timeElement.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
        endTest();
    }
}

function endTest() {
    clearInterval(timer);
    endTime = new Date().getTime();
    const timeTaken = (endTime - startTime) / 1000 / 60; // in minutes
    const wordsTyped = inputElement.value.trim().split(/\s+/).length;
    const wpm = Math.round(wordsTyped / timeTaken);
    const accuracy = calculateAccuracy();
    wpmElement.textContent = `WPM: ${wpm}`;
    accuracyElement.textContent = `Accuracy: ${accuracy}%`;
    inputElement.disabled = true;
}

function calculateAccuracy() {
    const typed = inputElement.value;
    const original = originalText;
    let correct = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === original[i]) correct++;
    }
    return Math.round((correct / original.length) * 100);
}

function resetTest() {
    clearInterval(timer);
    timeLeft = 60;
    timeElement.textContent = 'Time: 60s';
    wpmElement.textContent = 'WPM: 0';
    accuracyElement.textContent = 'Accuracy: 100%';
    inputElement.value = '';
    inputElement.disabled = false;
    isTestActive = false;
}

inputElement.addEventListener('input', startTest);
resetButton.addEventListener('click', resetTest);