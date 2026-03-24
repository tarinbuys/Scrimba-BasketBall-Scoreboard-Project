let homeScore =  0

function homeAddOne() {
    homeScore = homeScore + 1
    document.getElementById("home-score").textContent = homeScore
}

function homeAddTwo(){
    homeScore = homeScore + 2
    document.getElementById("home-score").textContent = homeScore
}

function homeAddThree(){
    homeScore = homeScore + 3
    document.getElementById("home-score").textContent = homeScore
}



let guestScore = 0

function guestPlusOne() {
    guestScore = guestScore + 1
    document.getElementById("guest-score").textContent = guestScore
}

function guestPlusTwo() {
    guestScore = guestScore + 2
    document.getElementById("guest-score").textContent = guestScore
}

function guestPlusThree() {
    guestScore = guestScore + 3
    document.getElementById("guest-score").textContent = guestScore
}

function newGame() {
    homeScore = 0
    guestScore = 0
    document.getElementById("home-score").textContent = 0
    document.getElementById("guest-score").textContent = 0
}