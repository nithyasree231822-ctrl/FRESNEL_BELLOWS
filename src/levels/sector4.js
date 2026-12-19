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

// CHAMBER 18 — Harmonic Labyrinth
  reg({
    id: "c18", code: "CHAMBER 18", name: "Harmonic Labyrinth",
    subtitle: "Layered upper and lower galleries linked by alternating Amber phase locks.",
    hint: "Explore both decks to tune RED 3 : 4, AMBER 3 : 5, and CYAN 2 : 5.",
    worldW: 2260, worldH: 860, spawn: { x: 90, y: 600 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 650, w: 500, h: 210, style: "steel" },
      { x: 640, y: 650, w: 500, h: 210, style: "steel" },
      { x: 220, y: 410, w: 420, h: 24, style: "ice" },
      { x: 740, y: 390, w: 420, h: 24, style: "ice" },
      { x: 1280, y: 590, w: 960, h: 270, style: "steel" },
      { x: 1280, y: 315, w: 960, h: 26, style: "beam" },
      { x: 1155, y: 550, w: 110, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 860, style: "wall" },
      { x: 2230, y: 0, w: 50, h: 860, style: "wall" },
    ],
    movingPlatforms: [
      { id: "mp18_1", x: 135, y: 520, w: 80, h: 18, x1: 135, y1: 635, x2: 135, y2: 420, speed: 0.50 },
      { id: "mp18_2", x: 1165, y: 470, w: 80, h: 18, x1: 1165, y1: 580, x2: 1165, y2: 400, speed: 0.48 },
    ],
    fractures: [
      { id: "f18a", x: 520, y: 650, w: 60, h: 22 }, { id: "f18b", x: 580, y: 650, w: 60, h: 22 },
      { id: "f18c", x: 640, y: 410, w: 50, h: 22 }, { id: "f18d", x: 690, y: 410, w: 50, h: 22 },
    ],
    barriers: [
      { id: "b18_a1", x: 790, y: 414, w: 26, h: 236, phase: "amber", group: 1 },
      { id: "b18_a2", x: 1460, y: 341, w: 26, h: 249, phase: "amber", group: 2 },
      { id: "b18_c1", x: 1550, y: 341, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b18_r1", x: 1640, y: 341, w: 26, h: 249, phase: "red", link: "m18_red" },
    ],
    switches: [
      { id: "sw18_a1", x: 460, y: 650, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw18_a2", x: 1380, y: 590, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m18_r", name: "Labyrinth Red Valve", x: 310, y: 342, w: 195, bridgePos: 0.72, baseFreq: 196,
        targets: [t("m18_red", "red", 3, 4, "3 : 4  (Red)")] },
      { id: "m18_a", name: "Labyrinth Amber Valve", x: 840, y: 322, w: 195, bridgePos: 0.72, baseFreq: 220,
        targets: [t("m18_amb", "amber", 3, 5, "3 : 5  (Amber)")] },
      { id: "m18_c", name: "Labyrinth Cryo Valve", x: 870, y: 582, w: 195, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m18_cyan", "cyan", 2, 5, "2 : 5  (Cyan)")] },
    ],
    checkpoints: [{ id: "cp18a", x: 255, y: 410 }, { id: "cp18b", x: 1315, y: 590 }],
    exit: { x: 2055, y: 528 },
    props: [
      { type: "canister", x: 75, y: 650 }, { type: "canister", x: 1860, y: 590 },
      { type: "lamp", x: 405, y: 260 }, { type: "lamp", x: 940, y: 250 }, { type: "lamp", x: 2045, y: 430 },
    ],
    pipes: [
      { phase: "red", link: "m18_red", points: [[407, 360], [407, 220], [1653, 220], [1653, 341]] },
      { phase: "cyan", link: "m18_cyan", points: [[967, 600], [967, 720], [1563, 720], [1563, 590]] },
    ],
  });

// CHAMBER 19 — Singularity Rail
  reg({
    id: "c19", code: "CHAMBER 19", name: "Singularity Rail",
    subtitle: "Four harmonic seals converge on a single grand monochord rail.",
    hint: "Lock 1:2, 2:3, 3:4, and 4:5 on the Singularity Rail to shatter the penultimate lock!",
    worldW: 2140, worldH: 830, spawn: { x: 95, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 340, h: 220, style: "steel" },
      { x: 540, y: 550, w: 680, h: 280, style: "steel" },
      { x: 1400, y: 560, w: 720, h: 270, style: "steel" },
      { x: 1400, y: 285, w: 720, h: 26, style: "beam" },
      { x: 380, y: 585, w: 135, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1240, y: 555, w: 135, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 830, style: "wall" },
      { x: 2110, y: 0, w: 50, h: 830, style: "wall" },
    ],
    fractures: [
      { id: "f19a", x: 360, y: 620, w: 90, h: 22 }, { id: "f19b", x: 450, y: 620, w: 90, h: 22 },
      { id: "f19c", x: 1220, y: 600, w: 90, h: 22 }, { id: "f19d", x: 1310, y: 600, w: 90, h: 22 },
    ],
    barriers: [
      { id: "b19_a1", x: 1510, y: 311, w: 26, h: 249, phase: "amber", group: 1 },
      { id: "b19_c1", x: 1595, y: 311, w: 26, h: 249, phase: "cyan", openWhenCyanHigh: true },
      { id: "b19_r1", x: 1680, y: 311, w: 26, h: 249, phase: "red", link: "m19_4" },
    ],
    switches: [
      { id: "sw19_c1", x: 240, y: 610, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw19_a1", x: 1445, y: 560, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m19_main", name: "Singularity Master Rail", x: 705, y: 482, w: 300, bridgePos: 0.78, baseFreq: 196,
        targets: [
          t("m19_1", "red", 1, 2, "1 : 2  (Red)"),
          t("m19_2", "amber", 2, 3, "2 : 3  (Amber)"),
          t("m19_3", "cyan", 3, 4, "3 : 4  (Cyan)"),
          t("m19_4", "red", 4, 5, "4 : 5  (Seal)"),
        ] },
    ],
    checkpoints: [{ id: "cp19", x: 610, y: 550 }],
    exit: { x: 1960, y: 498 },
    props: [
      { type: "canister", x: 80, y: 610 }, { type: "canister", x: 1120, y: 550 },
      { type: "lamp", x: 855, y: 330 }, { type: "lamp", x: 1955, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m19_4", points: [[855, 500], [855, 690], [1693, 690], [1693, 560]] },
      { phase: "cyan", link: "m19_3", points: [[855, 500], [855, 660], [1608, 660], [1608, 560]] },
    ],
  });

// CHAMBER 20 — Fresnel Bellows Core (Grand Finale!)
  reg({
    id: "c20", code: "CHAMBER 20", name: "Fresnel Bellows Core",
    subtitle: "FINAL CHAMBER — Harmonize the entire cryogenic vault and awaken the Aurora Core!",
    hint: "Unite RED 4:5, CYAN 3:5, and AMBER 2:3 across the grand cathedral bridges!",
    worldW: 2660, worldH: 880, spawn: { x: 95, y: 590 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 640, w: 340, h: 240, style: "steel" },
      { x: 540, y: 580, w: 380, h: 300, style: "steel" },
      { x: 560, y: 330, w: 340, h: 24, style: "ice" },
      { x: 1120, y: 530, w: 460, h: 350, style: "steel" },
      { x: 1200, y: 280, w: 300, h: 24, style: "ice" },
      { x: 1620, y: 530, w: 130, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1790, y: 530, w: 130, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1960, y: 580, w: 680, h: 300, style: "steel" },
      { x: 1960, y: 295, w: 680, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 880, style: "wall" },
      { x: 2630, y: 0, w: 50, h: 880, style: "wall" },
    ],
    fractures: [
      { id: "f20a", x: 360, y: 640, w: 90, h: 22 }, { id: "f20b", x: 450, y: 640, w: 90, h: 22 },
      { id: "f20c", x: 920, y: 580, w: 100, h: 22 }, { id: "f20d", x: 1020, y: 580, w: 100, h: 22 },
      { id: "f20e", x: 1580, y: 660, w: 126, h: 22 }, { id: "f20f", x: 1706, y: 660, w: 126, h: 22 },
      { id: "f20g", x: 1832, y: 660, w: 128, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp20_1", x: 940, y: 495, w: 92, h: 18, x1: 940, y1: 560, x2: 940, y2: 345, speed: 0.50 },
      { id: "mp20_2", x: 1540, y: 470, w: 88, h: 18, x1: 1540, y1: 520, x2: 1540, y2: 295, speed: 0.50 },
      { id: "mp20_3", x: 1660, y: 395, w: 120, h: 18, x1: 1625, y1: 395, x2: 1835, y2: 395, speed: 0.48 },
    ],
    barriers: [
      { id: "b20_a1", x: 2050, y: 321, w: 26, h: 259, phase: "amber", group: 1 },
      { id: "b20_c1", x: 2135, y: 321, w: 26, h: 259, phase: "cyan", openWhenCyanHigh: true },
      { id: "b20_r1", x: 2220, y: 321, w: 26, h: 259, phase: "red", link: "m20_red" },
      { id: "b20_a2", x: 1320, y: 304, w: 24, h: 226, phase: "amber", group: 2 },
    ],
    switches: [
      { id: "sw20_a1", x: 185, y: 640, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw20_c1", x: 1170, y: 530, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw20_a2", x: 2005, y: 580, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m20_r", name: "Core Thermal Choir", x: 635, y: 512, w: 200, bridgePos: 0.22, baseFreq: 196,
        targets: [t("m20_red", "red", 4, 5, "4 : 5  (Red)")] },
      { id: "m20_c", name: "Core Cryo Condenser", x: 635, y: 262, w: 200, bridgePos: 0.18, baseFreq: 246.94,
        targets: [t("m20_cyan", "cyan", 3, 5, "3 : 5  (Cyan)")] },
      { id: "m20_a", name: "Aurora Crown Monochord", x: 1240, y: 212, w: 220, bridgePos: 0.72, baseFreq: 220,
        targets: [t("m20_amb", "amber", 2, 3, "2 : 3  (Amber)")] },
    ],
    checkpoints: [
      { id: "cp20a", x: 585, y: 580 }, { id: "cp20b", x: 1475, y: 530 }, { id: "cp20c", x: 2025, y: 580 },
    ],
    exit: { x: 2460, y: 518 },
    props: [
      { type: "canister", x: 80, y: 640 }, { type: "canister", x: 850, y: 580 },
      { type: "canister", x: 1350, y: 530 }, { type: "canister", x: 2330, y: 580 },
      { type: "lamp", x: 735, y: 190 }, { type: "lamp", x: 1350, y: 150 }, { type: "lamp", x: 2440, y: 400 },
    ],
    pipes: [
      { phase: "red", link: "m20_red", points: [[735, 530], [735, 730], [2233, 730], [2233, 580]] },
      { phase: "cyan", link: "m20_cyan", points: [[735, 280], [735, 195], [2148, 195], [2148, 321]] },
      { phase: "amber", link: "m20_amb", points: [[1350, 230], [1350, 235], [2063, 235], [2063, 321]] },
    ],
  });
})();
