let canvas = document.querySelector('canvas');
let ctx = canvas.getContext('2d');

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let colorinput = document.getElementById('color');
let fillbutton = document.getElementById('fill');
let clearbutton = document.getElementById('clear');
let sizeinput = document.getElementById('size');
let sizetext = document.getElementById('sizetext');

let color;
let size = 10;
let mousedown = false;

let savebutton = document.getElementById('save');

function saveCanvas() {

    let link = document.createElement('a');


    link.download = 'my-drawing.png';


    link.href = canvas.toDataURL('image/png');


    link.click();
}


function fillcanvas() {
    console.log("Кнопка Fill натиснута!");
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
function setcolor() {
    ctx.fillStyle = color;
    console.log("Колір обраний");
}
function clearcanvas() {
    console.log("Кнопка Clear натиснута!");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}




colorinput.addEventListener('input', function (event) {
    color = colorinput.value;
    setcolor();
});
sizeinput.addEventListener('input', function (event) {
    size = sizeinput.value;
    sizetext.textContent = size;
});
canvas.addEventListener('mousedown', function (event) {


    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    mousedown = true;

    ctx.beginPath();
    ctx.arc(event.offsetX, event.offsetY, size / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(event.offsetX, event.offsetY);

});
canvas.addEventListener('mouseup', function (event) {
    mousedown = false;
});
canvas.addEventListener('mouseout', function (event) {
    mousedown = false;
});
canvas.addEventListener('mousemove', function (event) {
    if (mousedown) {



        ctx.lineTo(event.offsetX, event.offsetY);
        ctx.stroke();
    }
    else {

    }


});
savebutton.addEventListener('click', saveCanvas);
