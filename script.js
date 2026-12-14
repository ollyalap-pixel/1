const btnstart = document.getElementById("btnstart")
const btnrestart = document.getElementById("btnrestartt")
const btnb1 = document.getElementById("btn1")
const btnn1 = document.getElementById("btn11")
const btnb2 = document.getElementById("btn2")
const btnn2 = document.getElementById("btn22")
const btnb3 = document.getElementById("btn3")
const btnn3 = document.getElementById("btn33")

const kiss = new Audio("kiss.mp3")

const all_wind = document.getElementById("all")

let meaning2 = document.getElementById("meaning2")
let meaning3 = document.getElementById("meaning3")

const start = document.getElementById("start")

let timer  = document.getElementById("timer")

// мой код 827

let x1 = 1
let x2 = 1
let x3 = 1

function startbtn(element1, element2) {
    element1.classList.add("all_wind")
    element2.classList.remove("all_wind")
    timer.style.display = "flex"

    document.body.className = "bg-game"

    let time = 90
    timer.textContent = "1:30"
    
    id = setInterval(() => {
        time--
        timer.textContent = parseInt(time / 60) + ":" + String(time % 60).padStart(2, "0")
        if (time <= 0) {
            clearInterval(id)
            defeat()
        }
    }, 1000)
}

function restartbtn() {
    x1 = 1
    x2 = 1
    x3 = 1
    document.documentElement.style.setProperty("--pos1", "0px")
    document.documentElement.style.setProperty("--pos2", "0px")
    document.documentElement.style.setProperty("--pos3", "0px")

    clearInterval(id)
    timer.textContent = "1:30"
    timer.style.display = "none";

    meaning2.classList.add("meaning2");
    meaning3.classList.add("meaning3");

    btnrestart.style.display = "none";
    start.classList.remove("all_wind");
    all_wind.classList.add("all_wind");
    document.body.className = "bg-start";
}

function slide_next(position, x) {
    x++
    if (x > 10) {
        x = 1
    }
    document.documentElement.style.setProperty(position, ((x-1) * (-100)) + "px")
    
    return x 
}

function slide_back(position, x) {
    x--
    if (x < 1) {
        x = 10
    }
    document.documentElement.style.setProperty(position, ((x-1) * (-100)) + "px")

    return x
}

function victory() {
    timer.style.display = "none";
    document.body.className = "bg-victory"
    all_wind.classList.add("all_wind")
    meaning2.classList.remove("meaning2")
    btnrestart.style.display = "block";
    clearInterval(id)
}

function defeat() {
    timer.style.display = "none";
    document.body.className = "bg-defeat"
    all_wind.classList.add("all_wind")
    meaning3.classList.remove("meaning3")
    btnrestart.style.display = "block";
    kiss.play();
}

function check(x1, x2, x3, func1) {
    if (x1 - 1 == 8 && x2 - 1 == 2 && x3 - 1 == 7) {
        func1()
}
}

btnstart.addEventListener("click", () => {startbtn(start, all_wind)})
btnrestart.addEventListener("click", restartbtn)
btnb1.addEventListener("click", () => {x1 = slide_back("--pos1", x1); check(x1, x2, x3, victory)})
btnn1.addEventListener("click", () => {x1 = slide_next("--pos1", x1); check(x1, x2, x3, victory)})
btnb2.addEventListener("click", () => {x2 = slide_back("--pos2", x2); check(x1, x2, x3, victory)})
btnn2.addEventListener("click", () => {x2 = slide_next("--pos2", x2); check(x1, x2, x3, victory)})
btnb3.addEventListener("click", () => {x3 = slide_back("--pos3", x3); check(x1, x2, x3, victory)})
btnn3.addEventListener("click", () => {x3 = slide_next("--pos3", x3); check(x1, x2, x3, victory)})
