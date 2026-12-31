const display = document.getElementById("timeDisplay");

let time = 0;
let start = true;

function count(type) {
    if (type = "stop") {
        time = 0
        display.textContent = "time:" + time
        return
    };
    if (type = "pause") return
    time+=1
    setTimeout(count, 1000)
    display.textContent = "time:" + time
};

// if (start === true) {
//     count()
//     start = false
// }