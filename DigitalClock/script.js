function updateClock(){

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = String(hours).padStart(2,'0');
    minutes = String(minutes).padStart(2,'0');
    seconds = String(seconds).padStart(2,'0');

    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock,1000);

updateClock();

let stopwatchInterval;
let seconds = 0;

function updateStopwatch(){

    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    hrs = String(hrs).padStart(2,'0');
    mins = String(mins).padStart(2,'0');
    secs = String(secs).padStart(2,'0');

    document.getElementById("stopwatch").innerHTML =
        `${hrs}:${mins}:${secs}`;

    seconds++;
}

function startStopwatch(){

    clearInterval(stopwatchInterval);

    stopwatchInterval = setInterval(updateStopwatch,1000);
}

function stopStopwatch(){
    clearInterval(stopwatchInterval);
}

function resetStopwatch(){

    clearInterval(stopwatchInterval);

    seconds = 0;

    document.getElementById("stopwatch").innerHTML =
        "00:00:00";
}