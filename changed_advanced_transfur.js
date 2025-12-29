// ===================================
// CHANGED — BLACK LATEX STAGES SYSTEM
// Sandboxels
// ===================================

// ---------- HUMAN ----------

elements.human = {
    color: ["#f2c9ac","#e0b394"],
    behavior: behaviors.WALK,
    category: "life",
    state: "solid",
    density: 1300,
    tempHigh: 100,
    stateHigh: "cooked_human",
    reactions: {
        white_latex: { elem1: "transfur_white_stage1", chance: 0.8 },
        black_latex: { elem1: "transfur_black_stage1", chance: 1.0 }
    }
};

elements.cooked_human = {
    color: "#8b5a2b",
    behavior: behaviors.STURDYPOWDER,
    category: "life",
    state: "solid",
    density: 1200
};

// ===================================
// WHITE LATEX (simple)
// ===================================

elements.white_latex = {
    color: "#ffffff",
    behavior: behaviors.STICKY,
    category: "transfur",
    state: "solid",
    density: 1450,
    reactions: {
        human: { elem2: "transfur_white_stage1", chance: 1.0 }
    }
};

elements.transfur_white_stage1 = {
    color: "#e0e0e0",
    behavior: behaviors.WALK,
    category: "transfur",
    tick(pixel) {
        if (Math.random() < 0.004) {
            changePixel(pixel, "white_latex_furry");
        }
    }
};

elements.white_latex_furry = {
    color: ["#ffffff","#e6e6e6"],
    behavior: [
        "XX|M1|XX",
        "M1|ST|M1",
        "XX|M1|XX"
    ],
    category: "life",
    state: "solid",
    density: 1500,
    reactions: {
        fire: { elem1: null, chance: 0.2 }
    }
};

// ===================================
// BLACK LATEX — CHANGED STYLE
// ===================================

elements.black_latex = {
    color: "#141414",
    behavior: behaviors.STICKY,
    category: "transfur",
    state: "solid",
    density: 1550,
    reactions: {
        human: { elem2: "transfur_black_stage1", chance: 1.0 }
    }
};

// ---------- STAGE 1: CONTACT ----------
// ноги слипаются, контроль есть

elements.transfur_black_stage1 = {
    color: "#2a2a2a",
    behavior: behaviors.WALK,
    category: "transfur",
    density: 1400,
    tick(pixel) {
        if (Math.random() < 0.003) {
            changePixel(pixel, "transfur_black_stage2");
        }
    }
};

// ---------- STAGE 2: GRAB ----------
// замедление, латекс поднимается выше

elements.transfur_black_stage2 = {
    color: "#1f1f1f",
    behavior: behaviors.WALK,
    category: "transfur",
    density: 1450,
    tick(pixel) {
        if (Math.random() < 0.004) {
            changePixel(pixel, "transfur_black_stage3");
        }
    }
};

// ---------- STAGE 3: OVERRIDE ----------
// почти нет контроля, тянет к другим

elements.transfur_black_stage3 = {
    color: "#151515",
    behavior: [
        "XX|M1|XX",
        "M1|ST|M1",
        "XX|M1|XX"
    ],
    category: "transfur",
    density: 1500,
    tick(pixel) {
        if (Math.random() < 0.005) {
            changePixel(pixel, "black_latex_furry");
        }
    }
};

// ---------- FINAL FORM ----------

function seekHuman(pixel) {
    let dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    for (let d of dirs) {
        let nx = pixel.x + d[0];
        let ny = pixel.y + d[1];
        if (!outOfBounds(nx, ny)) {
            let other = pixelMap[nx][ny];
            if (other && other.element === "human") return other;
        }
    }
    return null;
}

elements.black_latex_furry = {
    color: ["#0f0f0f","#222222"],
    behavior: [
        "XX|M1|XX",
        "M1|ST|M1",
        "XX|M1|XX"
    ],
    category: "life",
    state: "solid",
    density: 1600,
    tick(pixel) {
        let target = seekHuman(pixel);
        if (target && Math.random() < 0.8) {
            changePixel(target, "transfur_black_stage1");
        }
        if (Math.random() < 0.002) {
            createPixel("black_latex", pixel.x, pixel.y+1);
        }
    },
    reactions: {
        fire: { elem1: null, chance: 0.1 }
    }
};
