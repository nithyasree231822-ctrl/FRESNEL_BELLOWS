(function () {
  const FB = (window.FB = window.FB || {});
  const t = FB.target;
  const reg = (cfg) => FB.registerChamber("Sector IV — Absolute Zero Core", cfg);

// CHAMBER 16 — Prism Aperture
  reg({
    id: "c16", code: "CHAMBER 16", name: "Prism Aperture",
    subtitle: "Four-fifths harmony awaits inside the prism vault.",
    hint: "Align RED 4 : 5, CYAN 2 : 3, and AMBER 3 : 4.",
    worldW: 2140, worldH: 830, spawn: { x: 95, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 380, h: 220, style: "steel" },
      { x: 560, y: 550, w: 420, h: 280, style: "steel" },
      { x: 1140, y: 480, w: 320, h: 350, style: "steel" },
      { x: 1580, y: 560, w: 540, h: 270, style: "steel" },
      { x: 1580, y: 285, w: 540, h: 26, style: "beam" },
      { x: 420, y: 580, w: 110, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 830, style: "wall" },
      { x: 2110, y: 0, w: 50, h: 830, style: "wall" },
    ],
    movingPlatforms: [
      { id: "mp16_1", x: 1015, y: 515, w: 95, h: 18, x1: 1005, y1: 540, x2: 1005, y2: 470, speed: 0.48 },
    ],
    fractures: [
      { id: "f16a", x: 400, y: 615, w: 80, h: 22 }, { id: "f16b", x: 480, y: 615, w: 80, h: 22 },
      { id: "f16c", x: 1460, y: 560, w: 60, h: 22 }, { id: "f16d", x: 1520, y: 560, w: 60, h: 22 },
    ],
    barriers: [
      { id: "b16_a1", x: 1650, y: 311, w: 26, h: 249, phase: "amber", group: 1 },
      { id: "b16_c1", x: 1730, y: 311, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b16_r1", x: 1810, y: 311, w: 26, h: 249, phase: "red", link: "m16_red" },
    ],
    switches: [
      { id: "sw16_c1", x: 145, y: 610, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw16_a1", x: 1615, y: 560, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m16_a", name: "Prism Thermal Rail", x: 645, y: 482, w: 210, bridgePos: 0.72, baseFreq: 196,
        targets: [t("m16_red", "red", 4, 5, "4 : 5  (Red)"), t("m16_cyan", "cyan", 2, 3, "2 : 3  (Cyan)")] },
      { id: "m16_b", name: "Aperture Amber Rail", x: 1210, y: 412, w: 190, bridgePos: 0.22, baseFreq: 220,
        targets: [t("m16_amb", "amber", 3, 4, "3 : 4  (Amber)")] },
    ],
    checkpoints: [{ id: "cp16", x: 1175, y: 480 }],
    exit: { x: 1975, y: 498 },
    props: [
      { type: "canister", x: 80, y: 610 }, { type: "canister", x: 920, y: 550 },
      { type: "lamp", x: 750, y: 330 }, { type: "lamp", x: 1970, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m16_red", points: [[750, 500], [750, 680], [1823, 680], [1823, 560]] },
      { phase: "cyan", link: "m16_cyan", points: [[750, 500], [750, 650], [1743, 650], [1743, 560]] },
    ],
  });

// CHAMBER 17 — Cryo-Turbine Bridge
  reg({
    id: "c17", code: "CHAMBER 17", name: "Cryo-Turbine Bridge",
    subtitle: "Dual turbine lifts and high-speed horizontal ferries span the core abyss.",
    hint: "Use the turbine bridges to reach all three harmonic stations.",
    worldW: 2380, worldH: 850, spawn: { x: 90, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 320, h: 240, style: "steel" },
      { x: 640, y: 530, w: 300, h: 320, style: "steel" },
      { x: 1180, y: 490, w: 300, h: 360, style: "steel" },
      { x: 1760, y: 560, w: 600, h: 290, style: "steel" },
      { x: 1760, y: 290, w: 600, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 850, style: "wall" },
      { x: 2350, y: 0, w: 50, h: 850, style: "wall" },
    ],
    movingPlatforms: [
      { id: "mp17_1", x: 380, y: 520, w: 110, h: 18, x1: 360, y1: 540, x2: 515, y2: 500, speed: 0.56 },
      { id: "mp17_2", x: 970, y: 470, w: 110, h: 18, x1: 960, y1: 510, x2: 1060, y2: 460, speed: 0.58 },
      { id: "mp17_3", x: 1520, y: 490, w: 115, h: 18, x1: 1500, y1: 480, x2: 1630, y2: 540, speed: 0.54 },
    ],
    fractures: [
      { id: "f17a", x: 340, y: 630, w: 100, h: 22 }, { id: "f17b", x: 440, y: 630, w: 100, h: 22 },
      { id: "f17c", x: 540, y: 630, w: 100, h: 22 },
    ],
    barriers: [
      { id: "b17_a1", x: 1850, y: 316, w: 26, h: 244, phase: "amber", group: 1 },
      { id: "b17_c1", x: 1935, y: 316, w: 26, h: 244, phase: "cyan", openWhenCyanHigh: true },
      { id: "b17_r1", x: 2020, y: 316, w: 26, h: 244, phase: "red", link: "m17_red" },
    ],
    switches: [
      { id: "sw17_a1", x: 1805, y: 560, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m17_r", name: "Turbine Red Rail", x: 120, y: 542, w: 175, bridgePos: 0.76, baseFreq: 196,
        targets: [t("m17_red", "red", 4, 5, "4 : 5  (Red)")] },
      { id: "m17_a", name: "Turbine Amber Rail", x: 700, y: 462, w: 185, bridgePos: 0.72, baseFreq: 220,
        targets: [t("m17_amb", "amber", 1, 3, "1 : 3  (Amber)")] },
      { id: "m17_c", name: "Turbine Cryo Rail", x: 1240, y: 422, w: 185, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m17_cyan", "cyan", 2, 3, "2 : 3  (Cyan)")] },
    ],
    checkpoints: [{ id: "cp17a", x: 675, y: 530 }, { id: "cp17b", x: 1210, y: 490 }],
    exit: { x: 2205, y: 498 },
    props: [
      { type: "canister", x: 70, y: 610 }, { type: "canister", x: 1430, y: 490 },
      { type: "lamp", x: 790, y: 340 }, { type: "lamp", x: 2205, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m17_red", points: [[207, 560], [207, 710], [2033, 710], [2033, 560]] },
      { phase: "cyan", link: "m17_cyan", points: [[1332, 440], [1332, 670], [1948, 670], [1948, 560]] },
    ],
  });
})();
