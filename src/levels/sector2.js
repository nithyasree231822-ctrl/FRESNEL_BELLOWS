(function () {
  const FB = (window.FB = window.FB || {});
  const t = FB.target;
  const reg = (cfg) => FB.registerChamber("Sector II — Harmonic Conduits", cfg);

// CHAMBER 06 — Heart of the Cryo-Monochord
  reg({
    id: "c6", code: "CHAMBER 06", name: "Heart of the Cryo-Monochord",
    subtitle: "Harmonize three sanctuary wings: RED 3:4, CYAN 2:3, and AMBER 3:5.",
    hint: "Ride lifts up to both crown arrays, then cross the frozen East Iris Hall.",
    worldW: 2440, worldH: 850, spawn: { x: 95, y: 570 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 620, w: 340, h: 230, style: "steel" },
      { x: 520, y: 560, w: 320, h: 290, style: "steel" },
      { x: 540, y: 310, w: 310, h: 24, style: "ice" },
      { x: 1020, y: 520, w: 420, h: 330, style: "steel" },
      { x: 1090, y: 290, w: 280, h: 24, style: "ice" },
      { x: 1475, y: 520, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1625, y: 520, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1780, y: 560, w: 640, h: 290, style: "steel" },
      { x: 1780, y: 285, w: 640, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 850, style: "wall" },
      { x: 2410, y: 0, w: 50, h: 850, style: "wall" },
    ],
    fractures: [
      { id: "f6a", x: 360, y: 620, w: 80, h: 22 }, { id: "f6b", x: 440, y: 620, w: 80, h: 22 },
      { id: "f6c", x: 840, y: 560, w: 90, h: 22 }, { id: "f6d", x: 930, y: 560, w: 90, h: 22 },
      { id: "f6e", x: 1440, y: 640, w: 112, h: 22 }, { id: "f6f", x: 1552, y: 640, w: 112, h: 22 },
      { id: "f6g", x: 1664, y: 640, w: 116, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp6_1", x: 865, y: 510, w: 88, h: 18, x1: 865, y1: 540, x2: 865, y2: 325, speed: 0.48 },
      { id: "mp6_2", x: 1390, y: 470, w: 86, h: 18, x1: 1390, y1: 500, x2: 1390, y2: 300, speed: 0.48 },
      { id: "mp6_3", x: 1490, y: 390, w: 115, h: 18, x1: 1465, y1: 390, x2: 1660, y2: 390, speed: 0.44 },
    ],
    barriers: [
      { id: "b6_a1", x: 1860, y: 311, w: 26, h: 249, phase: "amber", group: 1 },
      { id: "b6_c1", x: 1945, y: 311, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b6_r1", x: 2030, y: 311, w: 26, h: 249, phase: "red", link: "m6_red" },
      { id: "b6_a2", x: 1150, y: 335, w: 24, h: 185, phase: "amber", group: 2 },
    ],
    switches: [
      { id: "sw6_a1", x: 220, y: 620, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw6_c1", x: 1065, y: 520, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw6_a2", x: 1815, y: 560, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m6_red", name: "Red Resonance Choir", x: 590, y: 492, w: 185, bridgePos: 0.25, baseFreq: 196,
        targets: [t("m6_red", "red", 3, 4, "3 : 4  (Red)")] },
      { id: "m6_cyan", name: "Cryo-Bellows Spire", x: 600, y: 242, w: 185, bridgePos: 0.18, baseFreq: 246.94,
        targets: [t("m6_cyan", "cyan", 2, 3, "2 : 3  (Cyan)")] },
      { id: "m6_amb", name: "Grand Crown Monochord", x: 1125, y: 222, w: 210, bridgePos: 0.72, baseFreq: 220,
        targets: [t("m6_amb", "amber", 3, 5, "3 : 5  (Amber)")] },
    ],
    checkpoints: [
      { id: "cp6a", x: 560, y: 560 }, { id: "cp6b", x: 1320, y: 520 }, { id: "cp6c", x: 1805, y: 560 },
    ],
    exit: { x: 2245, y: 498 },
    props: [
      { type: "canister", x: 80, y: 620 }, { type: "canister", x: 780, y: 560 },
      { type: "canister", x: 1215, y: 520 }, { type: "canister", x: 2120, y: 560 },
      { type: "lamp", x: 690, y: 170 }, { type: "lamp", x: 1230, y: 140 }, { type: "lamp", x: 2200, y: 410 },
    ],
    pipes: [
      { phase: "red", link: "m6_red", points: [[682, 510], [682, 700], [2043, 700], [2043, 560]] },
      { phase: "cyan", link: "m6_cyan", points: [[692, 260], [692, 175], [1958, 175], [1958, 311]] },
      { phase: "amber", link: "m6_amb", points: [[1230, 240], [1230, 205], [1873, 205], [1873, 311]] },
    ],
  });

// CHAMBER 07 — Pendulum Frostbridge
  reg({
    id: "c7", code: "CHAMBER 07", name: "Pendulum Frostbridge",
    subtitle: "Dual opposing ferries glide across a wide brittle basin.",
    hint: "Ride the twin ferries cleanly. Tune RED 1 : 3 and AMBER 2 : 3.",
    worldW: 2060, worldH: 790, spawn: { x: 90, y: 540 },
    sealsRequired: ["red", "amber"],
    platforms: [
      { x: 20, y: 590, w: 340, h: 200, style: "steel" },
      { x: 860, y: 530, w: 320, h: 260, style: "steel" },
      { x: 1580, y: 590, w: 460, h: 200, style: "steel" },
      { x: 1580, y: 310, w: 460, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 790, style: "wall" },
      { x: 2030, y: 0, w: 50, h: 790, style: "wall" },
    ],
    fractures: [
      { id: "f7a", x: 360, y: 590, w: 125, h: 22 }, { id: "f7b", x: 485, y: 590, w: 125, h: 22 },
      { id: "f7c", x: 610, y: 590, w: 125, h: 22 }, { id: "f7d", x: 735, y: 590, w: 125, h: 22 },
      { id: "f7e", x: 1180, y: 590, w: 133, h: 22 }, { id: "f7f", x: 1313, y: 590, w: 133, h: 22 },
      { id: "f7g", x: 1446, y: 590, w: 134, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp7_1", x: 390, y: 500, w: 115, h: 20, x1: 375, y1: 500, x2: 715, y2: 500, speed: 0.45 },
      { id: "mp7_2", x: 1420, y: 495, w: 115, h: 20, x1: 1440, y1: 495, x2: 1200, y2: 495, speed: 0.48 },
    ],
    barriers: [
      { id: "b7_a1", x: 1660, y: 336, w: 26, h: 254, phase: "amber", group: 1 },
      { id: "b7_r1", x: 1745, y: 336, w: 26, h: 254, phase: "red", link: "m7_red" },
    ],
    switches: [
      { id: "sw7_a1", x: 1615, y: 590, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m7_red", name: "Pendulum Thermal Rail", x: 150, y: 522, w: 175, bridgePos: 0.72, baseFreq: 196,
        targets: [t("m7_red", "red", 1, 3, "1 : 3  (Red)")] },
      { id: "m7_amb", name: "Basin Pulse Rail", x: 920, y: 462, w: 185, bridgePos: 0.18, baseFreq: 220,
        targets: [t("m7_amb", "amber", 2, 3, "2 : 3  (Amber)")] },
    ],
    checkpoints: [{ id: "cp7", x: 1090, y: 530 }],
    exit: { x: 1900, y: 528 },
    props: [
      { type: "canister", x: 80, y: 590 }, { type: "canister", x: 895, y: 530 },
      { type: "lamp", x: 600, y: 350 }, { type: "lamp", x: 1380, y: 350 }, { type: "lamp", x: 1890, y: 430 },
    ],
    pipes: [
      { phase: "red", link: "m7_red", points: [[237, 540], [237, 670], [1758, 670], [1758, 590]] },
      { phase: "amber", link: "m7_amb", points: [[1012, 480], [1012, 640], [1673, 640], [1673, 590]] },
    ],
  });

// CHAMBER 08 — Phase Lattice
  reg({
    id: "c8", code: "CHAMBER 08", name: "Phase Lattice",
    subtitle: "Weave between alternating Amber SET I and SET II gates while activating Cyan 3 : 5.",
    hint: "Use Amber switches in rhythm to unlock the upper Cryo valve.",
    worldW: 2020, worldH: 810, spawn: { x: 95, y: 560 },
    sealsRequired: ["amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 500, h: 200, style: "steel" },
      { x: 640, y: 610, w: 500, h: 200, style: "steel" },
      { x: 660, y: 375, w: 460, h: 24, style: "ice" },
      { x: 1260, y: 550, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1460, y: 590, w: 540, h: 220, style: "steel" },
      { x: 1460, y: 315, w: 540, h: 26, style: "beam" },
      { x: 520, y: 495, w: 100, h: 22, style: "ice" },
      { x: -20, y: 0, w: 40, h: 810, style: "wall" },
      { x: 1990, y: 0, w: 50, h: 810, style: "wall" },
    ],
    fractures: [
      { id: "f8a", x: 520, y: 610, w: 60, h: 22 }, { id: "f8b", x: 580, y: 610, w: 60, h: 22 },
      { id: "f8c", x: 1140, y: 610, w: 80, h: 22 }, { id: "f8d", x: 1220, y: 610, w: 80, h: 22 },
      { id: "f8e", x: 1300, y: 610, w: 80, h: 22 }, { id: "f8f", x: 1380, y: 610, w: 80, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp8_1", x: 1135, y: 500, w: 80, h: 18, x1: 1135, y1: 585, x2: 1135, y2: 390, speed: 0.48 },
    ],
    barriers: [
      { id: "b8_a1", x: 760, y: 400, w: 26, h: 210, phase: "amber", group: 1 },
      { id: "b8_a2", x: 960, y: 400, w: 26, h: 210, phase: "amber", group: 2 },
      { id: "b8_c1", x: 1620, y: 341, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b8_a3", x: 1710, y: 341, w: 26, h: 249, phase: "amber", group: 1 },
    ],
    switches: [
      { id: "sw8_a1", x: 320, y: 610, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw8_a2", x: 860, y: 610, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw8_a3", x: 1525, y: 590, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m8_c", name: "Lattice Cryo Resonator", x: 780, y: 307, w: 200, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m8_cyan", "cyan", 3, 5, "3 : 5  (Cyan)")] },
    ],
    checkpoints: [{ id: "cp8", x: 690, y: 375 }],
    exit: { x: 1865, y: 528 },
    props: [
      { type: "canister", x: 85, y: 610 }, { type: "canister", x: 1080, y: 610 },
      { type: "lamp", x: 880, y: 225 }, { type: "lamp", x: 1840, y: 430 },
    ],
    pipes: [
      { phase: "cyan", link: "m8_cyan", points: [[880, 325], [880, 250], [1633, 250], [1633, 341]] },
    ],
  });

// CHAMBER 09 — Sublimation Deck
  reg({
    id: "c9", code: "CHAMBER 09", name: "Sublimation Deck",
    subtitle: "Freeze a soaring staircase of Cyan phantom ledges to reach the upper thermal core.",
    hint: "Flip Cryo Flow HIGH first, climb the cyan ice steps, then lock RED 2 : 5.",
    worldW: 2080, worldH: 830, spawn: { x: 95, y: 580 },
    sealsRequired: ["cyan", "red"],
    platforms: [
      { x: 20, y: 630, w: 420, h: 200, style: "steel" },
      { x: 480, y: 560, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 645, y: 480, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 810, y: 400, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 970, y: 340, w: 340, h: 26, style: "ice" },
      { x: 980, y: 630, w: 320, h: 200, style: "steel" },
      { x: 1470, y: 600, w: 590, h: 230, style: "steel" },
      { x: 1470, y: 310, w: 590, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 830, style: "wall" },
      { x: 2050, y: 0, w: 50, h: 830, style: "wall" },
    ],
    fractures: [
      { id: "f9a", x: 1300, y: 630, w: 85, h: 22 },
      { id: "f9b", x: 1385, y: 630, w: 85, h: 22 },
    ],
    barriers: [
      { id: "b9_c1", x: 1580, y: 336, w: 26, h: 264, phase: "cyan", openWhenCyanHigh: true },
      { id: "b9_r1", x: 1680, y: 336, w: 26, h: 264, phase: "red", link: "m9_red" },
    ],
    switches: [
      { id: "sw9_c1", x: 340, y: 630, phase: "cyan", label: "CRYO FLOW" },
    ],
    monochords: [
      { id: "m9_c", name: "Sublimation Condenser", x: 145, y: 562, w: 165, bridgePos: 0.72, baseFreq: 261.6,
        targets: [t("m9_cyan", "cyan", 1, 2, "1 : 2  (Cyan)")] },
      { id: "m9_r", name: "Upper Thermal Core", x: 1035, y: 272, w: 195, bridgePos: 0.68, baseFreq: 196,
        targets: [t("m9_red", "red", 2, 5, "2 : 5  (Red)")] },
    ],
    checkpoints: [{ id: "cp9", x: 1125, y: 630 }],
    exit: { x: 1905, y: 538 },
    props: [
      { type: "canister", x: 80, y: 630 }, { type: "canister", x: 1035, y: 630 },
      { type: "lamp", x: 1130, y: 195 }, { type: "lamp", x: 1870, y: 420 },
    ],
    pipes: [
      { phase: "cyan", link: "m9_cyan", points: [[227, 580], [227, 700], [1593, 700], [1593, 600]] },
      { phase: "red", link: "m9_red", points: [[1132, 290], [1132, 225], [1693, 225], [1693, 336]] },
    ],
  });

// CHAMBER 10 — Resonator Cascade
  reg({
    id: "c10", code: "CHAMBER 10", name: "Resonator Cascade",
    subtitle: "Sector II climax: harmonize 1:4 RED, 3:4 AMBER, and 1:2 CYAN across dual decks.",
    hint: "Ride the twin lifts between decks and lock all three harmonic seals.",
    worldW: 2260, worldH: 850, spawn: { x: 95, y: 590 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 640, w: 420, h: 210, style: "steel" },
      { x: 580, y: 570, w: 460, h: 280, style: "steel" },
      { x: 600, y: 315, w: 420, h: 24, style: "ice" },
      { x: 1180, y: 570, w: 300, h: 280, style: "steel" },
      { x: 1200, y: 315, w: 260, h: 24, style: "ice" },
      { x: 1620, y: 570, w: 620, h: 280, style: "steel" },
      { x: 1620, y: 295, w: 620, h: 26, style: "beam" },
      { x: 1495, y: 530, w: 110, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 850, style: "wall" },
      { x: 2230, y: 0, w: 50, h: 850, style: "wall" },
    ],
    fractures: [
      { id: "f10a", x: 440, y: 640, w: 70, h: 22 }, { id: "f10b", x: 510, y: 640, w: 70, h: 22 },
      { id: "f10c", x: 1040, y: 570, w: 70, h: 22 }, { id: "f10d", x: 1110, y: 570, w: 70, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp10_1", x: 510, y: 495, w: 85, h: 18, x1: 510, y1: 560, x2: 510, y2: 330, speed: 0.48 },
      { id: "mp10_2", x: 1090, y: 470, w: 85, h: 18, x1: 1090, y1: 560, x2: 1090, y2: 330, speed: 0.46 },
    ],
    barriers: [
      { id: "b10_a1", x: 1710, y: 321, w: 26, h: 249, phase: "amber", group: 1 },
      { id: "b10_c1", x: 1800, y: 321, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b10_r1", x: 1890, y: 321, w: 26, h: 249, phase: "red", link: "m10_red" },
    ],
    switches: [
      { id: "sw10_a1", x: 155, y: 640, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw10_c1", x: 1410, y: 570, phase: "cyan", label: "CRYO FLOW" },
    ],
    monochords: [
      { id: "m10_a", name: "Cascade Red Valve", x: 700, y: 247, w: 200, bridgePos: 0.65, baseFreq: 196,
        targets: [t("m10_red", "red", 1, 4, "1 : 4  (Red)")] },
      { id: "m10_b", name: "Cascade Amber Array", x: 720, y: 502, w: 200, bridgePos: 0.25, baseFreq: 220,
        targets: [
          t("m10_amb", "amber", 3, 4, "3 : 4  (Amber)"),
          t("m10_cyan", "cyan", 1, 2, "1 : 2  (Cyan)"),
        ] },
    ],
    checkpoints: [{ id: "cp10a", x: 640, y: 570 }, { id: "cp10b", x: 1265, y: 570 }],
    exit: { x: 2095, y: 508 },
    props: [
      { type: "canister", x: 80, y: 640 }, { type: "canister", x: 960, y: 570 },
      { type: "canister", x: 2005, y: 570 }, { type: "lamp", x: 800, y: 170 }, { type: "lamp", x: 2045, y: 410 },
    ],
    pipes: [
      { phase: "red", link: "m10_red", points: [[800, 265], [800, 215], [1903, 215], [1903, 321]] },
      { phase: "cyan", link: "m10_cyan", points: [[820, 520], [820, 680], [1813, 680], [1813, 570]] },
    ],
  });
})();
