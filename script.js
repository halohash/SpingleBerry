
"use strict";

const ticker = document.getElementById("ticker");
const tickerText = document.getElementById("ticker-text");

async function loadTicker() {
    try {
        const response = await fetch("/ticker.json", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Ticker request failed");
        }

        const data = await response.json();

        tickerText.textContent = data.message || "hold on a sec...";

        const type = ["normal", "urgent", "warning"].includes(data.type)
            ? data.type
            : "normal";

        ticker.className = "ticker " + type;

    } catch (error) {
        tickerText.textContent = "hold on a sec...";
        ticker.className = "ticker normal";
    }
}

loadTicker();

// Refresh ticker every 15 seconds
setInterval(loadTicker, 15000);

// Holo glowing cursor
const cursor = document.createElement("div");
cursor.id = "holo-cursor";
document.body.appendChild(cursor);

let cursorX = 0;
let cursorY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener("mousemove", function(event) {
    targetX = event.clientX;
    targetY = event.clientY;
});

function animateCursor() {
    cursorX += (targetX - cursorX) * 0.2;
    cursorY += (targetY - cursorY) * 0.2;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Hide custom cursor on touch devices
if ("ontouchstart" in window) {
    cursor.style.display = "none";
}
