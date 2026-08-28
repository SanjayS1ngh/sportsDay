// Initial scores
let scores = {
    red: 0,
    blue: 0,
    yellow: 0,
    green: 0
};

// --- Safe DOM Helper Functions ---
function updateDOMScores(scores) {
    const red = document.getElementById("score-red");
    const blue = document.getElementById("score-blue");
    const yellow = document.getElementById("score-yellow");
    const green = document.getElementById("score-green");

    if (red) red.innerText = scores.red;
    if (blue) blue.innerText = scores.blue;
    if (yellow) yellow.innerText = scores.yellow;
    if (green) green.innerText = scores.green;
}

function updateStatus(message) {
    const statusBar = document.getElementById("status-bar");
    if (statusBar) {
        statusBar.innerText = message;
    }
}

function addLog(message, highlight = false) {
    const logBox = document.getElementById("log-box");
    if (logBox) {
        const line = document.createElement("div");
        line.className = `log-line ${highlight ? 'highlight' : ''}`;
        line.innerText = `> ${message}`;
        logBox.appendChild(line);
        logBox.scrollTop = logBox.scrollHeight;
    }
}
// ---------------------------------

// 1. Opening Ceremony
function OpeningCeremony(scores, Race100M) {
    console.log("Opening ceremony has started");
    updateStatus("🎌 Opening Ceremony in progress...");
    addLog("Opening ceremony has started.");

    setTimeout(() => {
        console.log("ceremony has completed");
        console.log(`Initial Scores: Red:${scores.red}, Blue:${scores.blue}, Yellow:${scores.yellow}, Green:${scores.green}`);

        updateDOMScores(scores);
        addLog(`Initial Scores -> Red: ${scores.red}, Blue: ${scores.blue}, Yellow: ${scores.yellow}, Green: ${scores.green}`);

        Race100M(scores, LongJump);
    }, 1000);
}

// 2. 100M Race
function Race100M(scores, LongJump) {
    console.log("100m Race has started");
    updateStatus("🏃 100M Race in progress...");
    addLog("100M Race has started...");

    setTimeout(() => {
        let min = 1000;
        let winner = "";
        for (let i = 0; i < 4; i++) {
            let num = Math.floor(Math.random() * 100);
            if (num < min) {
                min = num;
                winner = Object.keys(scores)[i];
            }
        }

        scores[winner] += 50;

        console.log("100m Race has completed");
        console.log(`Scores after 100m Race: Red:${scores.red}, Blue:${scores.blue}, Yellow:${scores.yellow}, Green:${scores.green}`);

        updateDOMScores(scores);
        addLog(`100M Race completed! ${winner.toUpperCase()} won +50 points!`, true);
        addLog(`Scores -> Red: ${scores.red}, Blue: ${scores.blue}, Yellow: ${scores.yellow}, Green: ${scores.green}`);

        LongJump(scores, HighJump);
    }, 1000);
}

// 3. Long Jump
function LongJump(scores, HighJump) {
    console.log("Long Jump has started");
    updateStatus("👟 Long Jump in progress...");
    addLog("Long Jump has started...");

    setTimeout(() => {
        console.log("Long Jump has completed");
        let index = Math.floor(Math.random() * 4);
        let colors = ['red', 'blue', 'yellow', 'green'];
        let winner = colors[index];

        scores[winner] += 50;

        console.log(`Scores after long jump: Red:${scores.red}, Blue:${scores.blue}, Yellow:${scores.yellow}, Green:${scores.green}`);

        updateDOMScores(scores);
        addLog(`Long Jump completed! ${winner.toUpperCase()} won +50 points!`, true);
        addLog(`Scores -> Red: ${scores.red}, Blue: ${scores.blue}, Yellow: ${scores.yellow}, Green: ${scores.green}`);

        HighJump(scores, checkResults);
    }, 1000);
}

// 4. High Jump
function HighJump(scores, checkResults) {
    console.log("High Jump has started");
    updateStatus("🤸 High Jump awaiting input...");

    setTimeout(() => {
        let teamName = prompt("Enter which team won the high jump (red / blue / yellow / green):");
        if (teamName) {
            teamName = teamName.toLowerCase().trim();
        }

        if (teamName === "red" || teamName === "blue" || teamName === "yellow" || teamName === "green") {
            scores[teamName] += 50;
            console.log(`Scores after high jump: Red:${scores.red}, Blue:${scores.blue}, Yellow:${scores.yellow}, Green:${scores.green}`);

            updateDOMScores(scores);
            addLog(`High Jump completed! ${teamName.toUpperCase()} won +50 points!`, true);
            addLog(`Scores -> Red: ${scores.red}, Blue: ${scores.blue}, Yellow: ${scores.yellow}, Green: ${scores.green}`);

            checkResults(scores);
        } else {
            alert("Invalid or cancelled input! Please enter a valid team (red, blue, yellow, or green).");
            HighJump(scores, checkResults);
        }
    }, 1000);
}

// 5. Check Results / Award Ceremony
function checkResults(scores) {
    console.log("Check Results has started");
    updateStatus("🏆 Calculating final winner...");

    setTimeout(() => {
        console.log("Check Results has completed");
        let maxScore = -1;
        let winner = "";

        for (let score in scores) {
            if (scores[score] > maxScore) {
                maxScore = scores[score];
                winner = score;
            }
        }

        console.log(`Winner is ${winner.toUpperCase()} with ${maxScore} points`);
        updateStatus("🎉 Tournament Finished!");
        addLog(`🏆 CHAMPION: ${winner.toUpperCase()} with ${maxScore} points!`, true);

        // Show celebration banner
        const banner = document.getElementById("winner-banner");
        if (banner) {
            banner.style.display = "block";
            banner.innerHTML = `👑 CHAMPION: ${winner.toUpperCase()} with ${maxScore} points! 🏆`;
        }
    }, 1000);
}

// Start simulation when DOM is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        OpeningCeremony(scores, Race100M);
    });
} else {
    OpeningCeremony(scores, Race100M);
}
