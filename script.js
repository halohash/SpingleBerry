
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

