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

let bird5 = new Image();
bird5.src = "img/bird5.png";

let bird6 = new Image();
bird6.src = "img/bird6.png";

let bird7 = new Image();
bird7.src = "img/bird7.png";

let bird8 = new Image();
bird8.src = "img/bird8.png";

let bird9 = new Image();
bird9.src = "img/bird9.png";

let back = new Image();
back.src = "img/back.png";

let back2 = new Image();
back2.src = "img/back2.png";

let back3 = new Image();
back3.src = "img/back3.jpg";

let back4 = new Image();
back4.src = "img/back4.jpg";

let back5 = new Image();
back5.src = "img/back5.png";

let back6 = new Image();
back6.src = "img/back6.png";

let back7 = new Image();
back7.src = "img/back7.jpg";

let back8 = new Image();
back8.src = "img/back8.jpg";

let back9 = new Image();
back9.src = "img/back9.jpg";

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

let back_audioWitcher = new Audio();
back_audioWitcher.src = "audio/back_audioWitcher3.mp3";

let back_audio6 = new Audio();
back_audio6.src = "audio/back_audioWarcraft3.mp3";

let back_audio7 = new Audio();
back_audio7.src = "audio/back_audio7.mp3";

let back_audio8 = new Audio();
back_audio8.src = "audio/back_audio8.mp3";

let back_audio9 = new Audio();
back_audio9.src = "audio/back_audio9.mp3";

let back_audioChina = new Audio();
back_audioChina.src = "audio/back_audioChina.mp3";

let back_audioEggypt = new Audio();
back_audioEggypt.src = "audio/back_audioEggypt.mp3";

//Массиви для Спрайтів та аудіо

let arrayBackgrounds = [back, back2, back3, back4, back5, back6, back7, back8, back9];

let arrayBirds = [bird, bird2, bird3, bird4, bird5, bird6, bird7, bird8, bird9];

let arrayback_audio = [
    back_audio,
    back_audioChina,
    back_audioEggypt,
    back_audio4,
    back_audioWitcher,
    back_audio6,
    back_audio7,
    back_audio8,
    back_audio9
];

let arrayPipeUpSrc = [
    "img/pipeUp.png",
    "img/japan lantern.png",
    "img/egypt_lantern.png",
    "img/neonUp.png",
    "img/meteorUp.png",
    "img/bannerallianceUp.png",
    "img/butt-onUp.png",
    "img/broomUp.png",
    "img/bannerUltramariniUp.png"

];

let arrayPipeBottomSrc = [
    "img/pipeBottom.png",
    "img/shinto-tower.png",
    "img/desert monument.png",
    "img/neonbottom.png",
    "img/trisbottom.png",
    "img/bannerhordeUp.png",
    "img/butt-offbottom.png",
    "img/broombottom.png",
    "img/bannerUltramarinibottom.png"

];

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
let lastlevel = 0;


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

//Перевірка рахунку на досягнення межі для зміни рівня
function scoreCheck() {
    if ((score == 1)) {
        randomlevelPick();
        // level = 7;
        backgroundchanges = true;
        Xbackground = 256;
    }
    else if (score % 20 == 0) {
        randomlevelPick();
        backgroundchanges = true;
        Xbackground = 256;
    }
}

//Вибір випадкового рівню з массиву
function randomlevelPick() {
    lastlevel = level;
    do {
        level = Math.floor((Math.random() * (arrayBirds.length - 1)) + 0.5);
    } while (level == lastlevel)

}

//Перевірка респавну труб та їх респавн
function pipeRespawnCheck() {
    if ((pipeupX + pipeUp.width) < 0) {
        pipeupX = 256;
        pipeupXvel = pipeupXvel + pipeupXaccel;
        pipeupXaccel *= 0.85;
        randomY();
        pipeupY = -towalpipeandgapheight / 2 + pipeYchange;
        score += 1;
        scoreCheck();
    }
}

//Зсув фону при зміні рівня
function movebackground() {
    if (backgroundchanges) {
        Xbackground = Xbackground - 1;
        if (Xbackground <= 0) {
            backgroundchanges = false;
            pipeUp.src = arrayPipeUpSrc[level];
            pipeBottom.src = arrayPipeBottomSrc[level];
            bird = arrayBirds[level];
            Xbackground = 0;
            back = arrayBackgrounds[level];
            setBodyColorByPixel();

            if (level != 5) {
                turnOnbackMusic(level);
            }
            if (level == 5) {
                turnOnbackMusic(level);
            }
        }
        ctx.drawImage(arrayBackgrounds[level], Xbackground, 0);
        ctx.drawImage(back, Xbackground - 256, 0);
    }
}

// Відмальовування User interfase штук (наразы рахунку)
function UIdraw() {
    ctx.beginPath();
    ctx.fillStyle = "rgba(145, 254, 105, 0.28)";
    ctx.fillRect(0, 0, 85, 25);
    ctx.font = "15px serif";
    ctx.fillStyle = "rgb(0, 0, 0)";
    ctx.fillText("Score: " + score, 10, 20);
}

//Зміна фона відносно певного пікселя на екрані
function setBodyColorByPixel() {
    ctx.drawImage(back, 0, 0);
    let color = ctx.getImageData(128, 256, 1, 1).data;
    document.body.style.backgroundColor = `rgba(${color[0]},${color[1]},${color[2]},1)`;

}

// Функция конца Гри
function endingOfGame() {
    endgame = true;
    startgame = false;
    ctx.font = "16px serif";
    ctx.fillStyle = "rgb(106, 221, 106)";
    ctx.fillRect((canvas.width / 2) - 55, (canvas.height / 2) - 25, 150, 50);
    ctx.fillStyle = "rgb(0, 0, 0)";
    ctx.fillText("Your final Score: " + score, (canvas.width / 2) - 50, (canvas.height / 2));
}

//Перезавантаження сторінки
function reloadGame() {
    location.reload();
}

//Основна команда відмалювання кадрів гри
function draw() {   // Фон та плашка
    ctx.drawImage(back, 0, 0);
    movebackground();
    ctx.drawImage(bird, xPos, yPos);
    pipeupX = pipeupX - pipeupXvel;

    //  Перешкоди, респавн перешкод
    ctx.drawImage(pipeUp, pipeupX, pipeupY);
    ctx.drawImage(pipeBottom, pipeupX, pipeupY + pipeUp.height + pipegap);

    pipeRespawnCheck();

    // Фізика пташки та перевірка стикання
    velY = velY + gravity;
    yPos = yPos + velY;
    wallcheck();

    // Перезавантаження сторінки при торканні нижньої межі
    if (yPos + bird.height >= canvas.height) {
        endingOfGame();
    }

    //Відмалювання рахунку
    UIdraw();
}

//Дії при кліканні мишки мишки
function mouseClick() {
    if (!startgame && !endgame) {
        setBodyColorByPixel();
        turnOnbackMusic(level);
    }
    if (!endgame) {
        startgame = true;
    }
    if (startgame) {
        velY = jumpvelocity;
        fly_audio.play();
    }

}

//Функція оновлення аудіо при зміні рівня
function turnOnbackMusic(levelmusic) {
    arrayback_audio.forEach(audio => audio.pause());
    arrayback_audio[levelmusic].play();
}


// Стрибок при натисканні кнопки миші
canvas.addEventListener
    ("mousedown",
        function () {
            mouseClick();
        }
    );

//Завантаження спрайтів перед початком гри
randomY();
window.onload = draw;


//Основний цикл гри 
setInterval
    (
        function () {
            if (startgame) {
                draw();
            }
        }
        , 33.3);


