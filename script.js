/** @type {HTMLCanvasElement}*/
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

canvas.width = 256;
canvas.height = 512;

// Об'єкти зображень
let bird = new Image();
bird.src = "img/bird.png";

let bird2 = new Image();
bird2.src = "img/japan bird.png";

let bird3 = new Image();
bird3.src = "img/falcon.png";

let bird4 = new Image();
bird4.src = "img/bird4.png";

let back = new Image();
back.src = "img/back.png";

let back2 = new Image();
back2.src = "img/back2.png";

let back3 = new Image();
back3.src = "img/back3.jpg";

let back4 = new Image();
back4.src = "img/back4.jpg";

let road = new Image();
road.src = "img/road.png";

let pipeUp = new Image();
pipeUp.src = "img/pipeUp.png";

let pipeBottom = new Image();
pipeBottom.src = "img/pipeBottom.png";

// Аудіооб'єкти
let fly_audio = new Audio();
fly_audio.src = "audio/fly.mp3";

let score_audio = new Audio();
score_audio.src = "audio/score.mp3";

let back_audio = new Audio();
back_audio.src = "audio/back_audio.mp3";

let back_audio2 = new Audio();
back_audio2.src = "audio/back_audio2.mp3";

let back_audio3 = new Audio();
back_audio3.src = "audio/back_audio3.mp3";

let back_audio4 = new Audio();
back_audio4.src = "audio/back_audio4.mp3";

let arrayBackgrounds = [back, back2, back3, back4];

let arrayBirds = [bird, bird2, bird3, bird4];

let arrayback_audio = [back_audio, back_audio2, back_audio3, back_audio4];

// Координати пташки її швидкість по осі У та гравітація
let xPos = 10;
let yPos = 150;
let gravity = 0.4;
let velY = 0;
let jumpvelocity = -6;


// Координати, швидкість, рандомне положенння труб та проміжок між трубами 

let pipegap = 110;
let pipeupXvel = 1.67;
let pipeupXaccel = 0.3;
let towalpipeandgapheight = (350 * 2 + pipegap) - 512;
let pipeYchange = (Math.random() * (towalpipeandgapheight)) - towalpipeandgapheight / 2;
let pipeupX = 256;
let pipeupY = -216.5 + pipeYchange;


// змінна старту гри
let startgame = false;
let endgame = false;
let score = 0;
let Xbackground = 256;
let backgroundchanges = false;
let level = 0;

//Вибір випадкової висоти стін
function randomY() {
    pipeYchange = (Math.random() * (towalpipeandgapheight)) - towalpipeandgapheight / 2;

}


//Перевірка стикання зі стіною
function wallcheck() {
    if ((xPos + 32) > (pipeupX) && (xPos + 32) < (pipeupX + pipeUp.width)) {

        if ((yPos < pipeupY + pipeUp.height) || (yPos + bird.height > pipeupY + pipeUp.height + pipegap)) {
            endingOfGame();
        }
    }
}

function pipeRespawnCheck() {
    if ((pipeupX + pipeUp.width) < 0) {
        pipeupX = 256;
        pipeupXvel = pipeupXvel + pipeupXaccel;
        pipeupXaccel *= 0.90;
        randomY();
        pipeupY = -towalpipeandgapheight / 2 + pipeYchange;
        score += 1;
        if ((score == 5)) {
            pipeUp.src = "img/japan lantern.png";
            pipeBottom.src = "img/shinto-tower.png";
            backgroundchanges = true;
            level = 1;
            bird = arrayBirds[level];
            Xbackground = 256;
        }
        if ((score == 13)) {
            pipeUp.src = "img/egypt_lantern.png";
            pipeBottom.src = "img/desert monument.png";
            backgroundchanges = true;
            level = 2;
            bird = arrayBirds[level];
            Xbackground = 256;
        }
        if ((score == 20)) {
            pipeUp.src = "img/neonUp.png";
            pipeBottom.src = "img/neonbottom.png";
            backgroundchanges = true;
            level = 3;
            bird = arrayBirds[level];
            Xbackground = 256;
        }
    }
}
function movebackground() {
    if (backgroundchanges) {
        Xbackground = Xbackground - 1;

        if (Xbackground <= 0) {
            backgroundchanges = false;
            Xbackground = 0;
            back = arrayBackgrounds[level];
            turnOnbackMusic();
        }
        ctx.drawImage(arrayBackgrounds[level], Xbackground, 0);
        ctx.drawImage(back, Xbackground - 256, 0);
    }

}

// Відмальовування User interfase штук (наразы рахунку)
function UIdraw() {
    ctx.font = "20px serif";
    ctx.fillStyle = "rgb(0, 0, 0)";
    ctx.fillText("Score: " + score, 10, 20);
}

function endingOfGame() {
    endgame = true;
    startgame = false;
    ctx.font = "16px serif";
    ctx.fillStyle = "rgb(106, 221, 106)";
    ctx.fillRect((canvas.width / 2) - 55, (canvas.height / 2) - 25, 150, 50);
    ctx.fillStyle = "rgb(0, 0, 0)";
    ctx.fillText("Your final Score: " + score, (canvas.width / 2) - 50, (canvas.height / 2));
}
function reloadGame() {
    location.reload();

}

//Основна команда відмалювання кадрів гри
function draw() {

    ctx.drawImage(back, 0, 0);
    movebackground();
    ctx.drawImage(bird, xPos, yPos);
    pipeupX = pipeupX - pipeupXvel;

    ctx.drawImage(pipeUp, pipeupX, pipeupY);
    ctx.drawImage(pipeBottom, pipeupX, pipeupY + pipeUp.height + pipegap);

    pipeRespawnCheck();

    velY = velY + gravity;
    yPos = yPos + velY;
    wallcheck();
    // Перезавантаження сторінки при торканні нижньої межі
    if (yPos + bird.height >= canvas.height) {
        endingOfGame();
    }
    UIdraw();
}

function moveUp() {
    if (!startgame && !endgame) {
        turnOnbackMusic();
    }
    if (!endgame) {
        startgame = true;
    }

    if (startgame) {
        velY = jumpvelocity;
        fly_audio.play();
    }

}
function turnOnbackMusic() {
    arrayback_audio.forEach(audio => audio.pause());
    arrayback_audio[Math.floor(Math.random() * (arrayback_audio.length - 1))].play();
}


// Стрибок при натисканні кнопки миші
canvas.addEventListener("mousedown", function () {
    moveUp();
});



randomY();
window.onload = draw;

setInterval(function () {
    if (startgame) {
        draw();
    }
}, 33.3);


back_audio.addEventListener('ended', function () {
    turnOnbackMusic();
});
back_audio2.addEventListener('ended', function () {
    turnOnbackMusic();
});
back_audio3.addEventListener('ended', function () {
    turnOnbackMusic();
});
back_audio4.addEventListener('ended', function () {
    turnOnbackMusic();
});
