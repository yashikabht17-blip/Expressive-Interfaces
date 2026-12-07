let scenes = document.getElementsByClassName("scene");
let currentScene = 0;
let closedTabs = 0;
let tabClosed = [false, false, false, false, false, false];

let notificationTimer;
let messageNumber = 0;
let messages = [
    "A new message. Another thing to do.",
    "You opened this tab for a reason. What was it?",
    "One screen. Six different directions.",
    "You can put something down."
];

let pauseTimer;
let pauseRunning = false;
let pauseSeconds = 0;

let fadeTimer;
let opacity = 1;
let circleTimer;
let circleSize = 150;
let circleDirection = 1;

let focusNames = ["One task", "A break", "Someone", "A small idea"];

let focusMessages = [
    "One small step is a place to start.",
    "You are allowed to pause before the list is finished.",
    "Give someone your full attention for a moment.",
    "Make a little room for something you want to create."
];

let focusColours = [
    "#e8e2ce",
    "#cbd6bf",
    "#edcebb",
    "#e3dbea"
];

function changeScene(number) {
    clearInterval(notificationTimer);
    clearInterval(pauseTimer);
    clearInterval(fadeTimer);
    clearInterval(circleTimer);

    pauseRunning = false;
    currentScene = number;

    for (let i = 0; i < scenes.length; i++) {
        scenes[i].style.display = "none";
    }

    scenes[number].style.display = "block";

    document.getElementById("stage-text").innerHTML =
        "Stage " + (number + 1) + " of 5";

    opacity = 0;
    scenes[number].style.opacity = opacity;
    fadeTimer = setInterval(fadeScene, 40);

    if (number === 1) {
        notificationTimer = setInterval(changeMessage, 2500);
    }

    if (number === 2) {
        pauseSeconds = 0;
        circleSize = 150;
        circleDirection = 1;

        document.getElementById("pause-count").innerHTML =
            "Click the circle to begin.";

        circleTimer = setInterval(moveCircle, 40);
    }
}

function fadeScene() {
    opacity += 0.1;

    if (opacity >= 1) {
        opacity = 1;
        clearInterval(fadeTimer);
    }

    scenes[currentScene].style.opacity = opacity;
}

function startProject() {
    changeScene(1);
}

function closeTab(number) {
    if (currentScene === 1 && tabClosed[number] === false) {
        tabClosed[number] = true;

        document.getElementById("tab" + number).style.display = "none";

        closedTabs++;

        let remaining = 6 - closedTabs;

        document.getElementById("tab-count").innerHTML =
            remaining + " tabs open";

        document.getElementById("meter-fill").style.width =
            (remaining / 6) * 100 + "%";

        if (closedTabs === 6) {
            changeScene(2);
        }
    }
}

function changeMessage() {
    messageNumber++;

    if (messageNumber >= messages.length) {
        messageNumber = 0;
    }

    document.getElementById("notification").innerHTML =
        messages[messageNumber];
}

function moveCircle() {
    circleSize += circleDirection;

    if (circleSize >= 170) {
        circleDirection = -1;
    } else if (circleSize <= 150) {
        circleDirection = 1;
    }

    document.getElementById("pause-circle").style.width =
        circleSize + "px";

    document.getElementById("pause-circle").style.height =
        circleSize + "px";
}

function startPause() {
    if (currentScene === 2 && pauseRunning === false) {
        pauseRunning = true;
        pauseSeconds = 0;

        document.getElementById("pause-count").innerHTML =
            "Stay still: 0 of 4 seconds";

        pauseTimer = setInterval(countPause, 1000);
    }
}

function countPause() {
    pauseSeconds++;

    document.getElementById("pause-count").innerHTML =
        "Stay still: " + pauseSeconds + " of 4 seconds";

    if (pauseSeconds === 4) {
        changeScene(3);
    }
}

function resetPause() {
    if (pauseRunning === true) {
        pauseSeconds = 0;

        document.getElementById("pause-count").innerHTML =
            "Try again. Stay still for four seconds.";

        clearInterval(pauseTimer);
        pauseTimer = setInterval(countPause, 1000);
    }
}

function chooseFocus(number) {
    document.getElementById("chosen-focus").innerHTML =
        focusNames[number];

    document.getElementById("final-message").innerHTML =
        focusMessages[number];

    document.getElementById("final-tab").style.backgroundColor =
        focusColours[number];

    changeScene(4);
}

function restartProject() {
    closedTabs = 0;
    messageNumber = 0;
    pauseSeconds = 0;

    for (let i = 0; i < tabClosed.length; i++) {
        tabClosed[i] = false;
        document.getElementById("tab" + i).style.display = "block";
    }

    document.getElementById("tab-count").innerHTML =
        "6 tabs open";

    document.getElementById("meter-fill").style.width =
        "100%";

    document.getElementById("notification").innerHTML =
        messages[0];

    changeScene(0);
}

document.getElementById("pause").addEventListener(
    "mousemove",
    resetPause
); 