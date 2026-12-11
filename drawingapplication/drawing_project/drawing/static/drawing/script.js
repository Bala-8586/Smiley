
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const width = document.getElementById("width");
const widthValue = document.getElementById("widthValue");
const erase = document.getElementById("erase");
const clear = document.getElementById("clear");

let drawing = false;
let startX, startY;
let snapshot;
let erasing = false;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

width.addEventListener("input", function() {
    widthValue.textContent = width.value;
});

canvas.addEventListener("pointerdown", function(e) {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);

    const pos = getPosition(e);

    startX = pos.x;
    startY = pos.y;

    snapshot = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

    if (erasing) {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
    }
});

canvas.addEventListener("pointermove", function(e) {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.putImageData(snapshot, 0, 0);

    ctx.lineWidth = erasing ? 20 : Number(width.value);
    ctx.strokeStyle = color.value;
    ctx.lineCap = "round";

    if (erasing) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        ctx.globalCompositeOperation = "source-over";

        startX = pos.x;
        startY = pos.y;

        snapshot = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );

    } else if (shape.value === "line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();

    } else if (shape.value === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );

    } else if (shape.value === "circle") {
        const radius = Math.sqrt(
            (pos.x - startX) ** 2 +
            (pos.y - startY) ** 2
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
});

function stopDrawing() {
    drawing = false;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

erase.addEventListener("click", function() {
    erasing = !erasing;
    erase.textContent = erasing ? "Stop Erasing" : "Erase";
});

clear.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

