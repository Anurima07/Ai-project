const levels = [];

for (let i = 1; i <= 15; i++) {

    let size;
    let difficulty;

    if (i <= 5) {
        size = 3;
        difficulty = 10 + i * 3;   // 13,16,19,22,25
    }
    else if (i <= 10) {
        size = 3;
        difficulty = 30 + i * 3;   // harder 3x3
    }
    else if (i <= 13) {
        size = 4;
        difficulty = 45 + i * 3;   // medium 4x4
    }
    else {
        size = 4;
        difficulty = 65 + i * 4;   // hard 4x4
    }

    levels.push({
        id: i,
        size: size,
        difficulty: difficulty
    });
}