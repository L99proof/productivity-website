const display = document.getElementById("timeDisplay");

let time = 0;
let start = true;

function count() {
    time+=1
    setTimeout(count, 1000)
    display.textContent = "time:" + time
};

if (start === true) {
    count()
    start = false
}