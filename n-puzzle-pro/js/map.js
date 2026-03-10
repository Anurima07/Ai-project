//localStorage.clear();
document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("levels");

    let progress = JSON.parse(localStorage.getItem("progress")) || {};
    let unlocked = JSON.parse(localStorage.getItem("unlocked")) || 1;

   const pathPositions = [
    { x: 10, y: 45 },
    { x: 16, y: 60},
    { x: 15, y: 81 },
    { x: 13, y: 98},
    { x: 18, y: 108},
    { x: 16, y: 125 },
    { x: 20, y: 140 },
    { x: 30, y: 130 },
    { x: 33, y: 108 },
    { x: 40, y: 103 },
    { x: 48, y: 100},
    { x: 53, y: 93 },
    { x: 75, y: 108 },
    { x: 82, y: 118 },
    { x: 85, y: 135 }
];

    const Y_SCALE = 1.56; // scales 156% max down to 100%

    levels.forEach((level, index) => {

        const node = document.createElement("div");
        node.classList.add("level-node");
        node.innerText = level.id;

        // Scale positions to fit image height
        node.style.left = pathPositions[index].x + "%";
        node.style.top = (pathPositions[index].y / Y_SCALE) + "%";

        if (level.id > unlocked) {
            node.classList.add("locked");
        }

        const starDiv = document.createElement("div");
        starDiv.classList.add("stars");

        if (progress[level.id]) {
            starDiv.innerText = "⭐".repeat(progress[level.id]);
        }

        node.appendChild(starDiv);

        node.onclick = () => {
            if (node.classList.contains("locked")) return;
            localStorage.setItem("currentLevel", JSON.stringify(level));
            window.location.href = "loading.html";
        };

        container.appendChild(node);
    });

});