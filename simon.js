let highScore = 0;
let gamesplayed =1;
let gameSeq=[]
let userSeq=[]

let btns = ["yellow", "red", "purple", "green"];
let Started = false;
let level = 0;

let h2 = document.querySelector("h2");
document.addEventListener("keypress", function()  {

if (Started == false) {
console.log("game is started");

gameStarted = true;

levelUp();

}

});

function btnFlash(btn) {

btn.classList.add("flash");
setTimeout(function () {

    btn.classList.remove("flash");
}, 250);
}

function userFlash(btn) {

btn.classList.add("userflash");
setTimeout(function () {

    btn.classList.remove("userflash");
}, 250);
}

function levelUp() {

    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
let randIdx = Math.floor(Math.random() * 3);
let randColor = btns[randIdx];
let randBtn = document.querySelector(`.${randColor}`);
// console.log(randIdx);
// console.log(randColor);
// console.log(randBtn);
 gameSeq.push(randColor);
 console.log(gameSeq);

btnFlash(randBtn);
}

function checkAns(idx) {

    // console.log("curr level: ", level);
   // let idx = level - 1;
    if(userSeq[idx] === gameSeq[idx]) {
    if( userSeq.length == gameSeq.length) {

        setTimeout(levelUp, 1000);
    }
    } else {

        // h2.innerHTML = `game over! your highest score was <br>${level}</br> <br>  press any key to restart`;

 h2.innerHTML = `Game over! Your highest score was <br>${level}</br>
<br>Games played: ${gamesplayed}</br>
<br>Press any key to restart`;
    
if (level > highScore) {
  highScore = level;
}

h2.innerHTML = `Game over! You reached level <b>${level}</b> <br>
Highest score: <b>${highScore}</b> <br>
Games played: ${gamesplayed} <br>
Press any key to restart`;

        document.querySelector("body").style.backgroundColor = "red";
         setTimeout( function () {
document.querySelector("body").style.backgroundColor = "white";

         }, 250);
         gameReset();
  }
}

function btnPress() {

    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
userSeq.push(userColor);
checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");

for(btn of allBtns) {
btn.addEventListener("click", btnPress);
};

 function gameReset() {
 started = false;
     gameSeq = [];
userSeq = [];
 level = 0;

 gamesplayed++;
 console.log("games played:", gamesplayed);
}

