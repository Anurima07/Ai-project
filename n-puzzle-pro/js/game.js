document.addEventListener("DOMContentLoaded", function(){

const puzzle = document.getElementById("puzzle");
const movesDisplay = document.getElementById("moves");
const levelTitle = document.getElementById("levelTitle");
const congrats = document.getElementById("congrats");
const heuristicDisplay = document.getElementById("heuristicScore");
const shuffleBtn = document.getElementById("shuffleBtn");
const bestBtn = document.getElementById("bestBtn");

/* ---------- SAFE LEVEL INITIALIZATION ---------- */

let level = JSON.parse(localStorage.getItem("currentLevel"));

if (!level) {
    level = { id: 1, size: 3, difficulty: 20 };
}

levelTitle.innerText = "Level " + level.id;

let size = level.size || 3;
let tiles = generateSolved(size);
tiles = shuffleByDepth(tiles, size, level.difficulty || 20);

let moves = 0;

/* ---------- RENDER ---------- */

function render() {

    puzzle.innerHTML = "";
    puzzle.style.width = size * 95 + "px";
    puzzle.style.height = size * 95 + "px";

    tiles.forEach((tile, index) => {
        if (tile === null) return;

        const div = document.createElement("div");
        div.classList.add("tile");
        div.innerText = tile;

        let row = Math.floor(index / size);
        let col = index % size;

        div.style.transform = `translate(${col * 95}px, ${row * 95}px)`;
        div.onclick = () => move(index);

        puzzle.appendChild(div);
    });

    heuristicDisplay.innerText = calculateHeuristic(tiles, size);
}

/* ---------- MOVE ---------- */

function move(index) {
    let empty = tiles.indexOf(null);
    let valid = getValidMoves(tiles, size);

    if (valid.includes(index)) {
        [tiles[empty], tiles[index]] = [tiles[index], tiles[empty]];
        moves++;
        movesDisplay.innerText = moves;
        render();
        checkWin();
    }
}

/* ---------- WIN ---------- */

function checkWin() {
    if (isSolved(tiles)) {

        // ⭐ Calculate stars
        let stars = 1;
        if (moves <= level.difficulty) stars = 3;
        else if (moves <= level.difficulty + 5) stars = 2;

        // 💾 Save progress
        let progress = JSON.parse(localStorage.getItem("progress")) || {};
        progress[level.id] = stars;
        localStorage.setItem("progress", JSON.stringify(progress));

        // 🔓 Unlock next level
        let unlocked = JSON.parse(localStorage.getItem("unlocked")) || 1;
        if (level.id >= unlocked) {
            localStorage.setItem("unlocked", JSON.stringify(level.id + 1));
        }

        // 🎉 Show overlay
        congrats.classList.remove("hidden");

        // 🔁 Return to map after 3 sec
        setTimeout(() => {
           window.location.replace("index.html");
        }, 3000);
    }
}

/* ---------- SHUFFLE BUTTON ---------- */

shuffleBtn.onclick = function(){
    tiles = shuffleByDepth(generateSolved(size), size, level.difficulty || 20);
    moves = 0;
    movesDisplay.innerText = moves;
    render();
};

/* ---------- BEST MOVE BUTTON ---------- */

bestBtn.onclick = function(){

    let bestScore = Infinity;
    let bestIndex = null;

    let valid = getValidMoves(tiles, size);

    valid.forEach(index => {
        let temp = [...tiles];
        let empty = temp.indexOf(null);
        [temp[empty], temp[index]] = [temp[index], temp[empty]];

        let score = calculateHeuristic(temp, size);

        if (score < bestScore) {
            bestScore = score;
            bestIndex = index;
        }
    });

    highlight(bestIndex);
};

/* ---------- HIGHLIGHT ---------- */

function highlight(index) {

    document.querySelectorAll(".tile")
        .forEach(t => t.classList.remove("hint-glow"));

    let row = Math.floor(index / size);
    let col = index % size;

    document.querySelectorAll(".tile").forEach(tile => {
        if (
            tile.style.transform.includes(`${col * 95}px`) &&
            tile.style.transform.includes(`${row * 95}px`)
        ) {
            tile.classList.add("hint-glow");
        }
    });
}

render();

});