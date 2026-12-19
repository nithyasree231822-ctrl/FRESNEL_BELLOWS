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
})();
