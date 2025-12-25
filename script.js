let startTime;
let elapsedTime = 0;
let timerInterval = null;

function start() {
    if (timerInterval !== null) return; // prevent multiple intervals
    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;

        let milliseconds = Math.floor((elapsedTime % 1000) / 10);
        let seconds = Math.floor((elapsedTime / 1000) % 60);
        let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);

        milliseconds = String(milliseconds).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");

        document.getElementById("display").innerText =
            `${minutes}:${seconds}:${milliseconds}`;
    }, 10);
}

function pause() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function reset() {
    pause();
    elapsedTime = 0;
    document.getElementById("display").innerText = "00:00:00";
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (timerInterval === null) return;

    const lapTime = document.getElementById("display").innerText;
    const li = document.createElement("li");
    li.textContent = lapTime;
    document.getElementById("laps").appendChild(li);
}