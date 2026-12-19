(function () {
  const FB = (window.FB = window.FB || {});
  const t = FB.target;
  const reg = (cfg) => FB.registerChamber("Sector I — Awakening Vaults", cfg);

  // CHAMBER 01 — The Tuning Vestibule
  reg({
    id: "c1",
    code: "CHAMBER 01",
    name: "The Tuning Vestibule",
    subtitle: "Divide a vibrating monochord into 1 : 1 and avoid brittle frost.",
    hint: "Press [E] at the Monochord, align the bridge to 1 : 1, and pluck [F] to open the RED barrier.",
    worldW: 1620,
    worldH: 760,
    spawn: { x: 110, y: 510 },
    sealsRequired: ["red"],
    platforms: [
      { x: 20, y: 560, w: 420, h: 200, style: "steel" },
      { x: 70, y: 455, w: 150, h: 22, style: "ice" },
      { x: 580, y: 560, w: 330, h: 200, style: "steel" },
      { x: 740, y: 465, w: 150, h: 24, style: "ice" },
      { x: 1050, y: 560, w: 540, h: 200, style: "steel" },
      { x: 1020, y: 270, w: 560, h: 28, style: "beam" },
      { x: -20, y: 0, w: 40, h: 760, style: "wall" },
      { x: 1590, y: 0, w: 50, h: 760, style: "wall" },
    ],
    fractures: [
      { id: "f1a", x: 440, y: 560, w: 70, h: 22 },
      { id: "f1b", x: 510, y: 560, w: 70, h: 22 },
      { id: "f1c", x: 910, y: 560, w: 70, h: 22 },
      { id: "f1d", x: 980, y: 560, w: 70, h: 22 },
    ],
    barriers: [
      { id: "b1_red", x: 1210, y: 298, w: 28, h: 262, phase: "red", link: "m1_red" },
    ],
    monochords: [
      {
        id: "m1",
        name: "Vestibule Monochord",
        x: 240, y: 492, w: 170, bridgePos: 0.24, baseFreq: 196,
        targets: [t("m1_red", "red", 1, 1, "1 : 1  (Unison)")],
      },
    ],
    checkpoints: [{ id: "cp1", x: 815, y: 465 }],
    exit: { x: 1455, y: 498 },
    props: [
      { type: "canister", x: 140, y: 560 },
      { type: "canister", x: 635, y: 560 },
      { type: "canister", x: 1125, y: 560 },
      { type: "lamp", x: 325, y: 420 },
      { type: "lamp", x: 815, y: 365 },
      { type: "lamp", x: 1380, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m1_red", points: [[325, 510], [325, 625], [1224, 625], [1224, 560]] },
    ],
  });

  // CHAMBER 02 — Bellows of Duality
  reg({
    id: "c2",
    code: "CHAMBER 02",
    name: "Bellows of Duality",
    subtitle: "Amber gates alternate globally: every Amber pulse flips SET I ↔ SET II.",
    hint: "Tune 2 : 3 [RED] on the upper balcony, then toggle Amber switches [E] to open SET I.",
    worldW: 1840,
    worldH: 780,
    spawn: { x: 100, y: 540 },
    sealsRequired: ["red", "amber"],
    platforms: [
      { x: 20, y: 590, w: 360, h: 190, style: "steel" },
      { x: 520, y: 590, w: 420, h: 190, style: "steel" },
      { x: 520, y: 340, w: 390, h: 28, style: "ice" },
      { x: 1070, y: 340, w: 310, h: 28, style: "ice" },
      { x: 1120, y: 590, w: 690, h: 190, style: "steel" },
      { x: 940, y: 120, w: 32, h: 248, style: "wall" },
      { x: -20, y: 0, w: 40, h: 780, style: "wall" },
      { x: 1810, y: 0, w: 50, h: 780, style: "wall" },
    ],
    fractures: [
      { id: "f2a", x: 380, y: 590, w: 70, h: 22 },
      { id: "f2b", x: 450, y: 590, w: 70, h: 22 },
      { id: "f2c", x: 940, y: 590, w: 90, h: 22 },
      { id: "f2d", x: 1030, y: 590, w: 90, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp2_1", x: 945, y: 540, w: 110, h: 20, x1: 945, y1: 560, x2: 945, y2: 350, speed: 0.42 },
    ],
    barriers: [
      { id: "b2_a1", x: 1165, y: 368, w: 28, h: 222, phase: "amber", group: 1 },
      { id: "b2_a2", x: 710, y: 165, w: 26, h: 175, phase: "amber", group: 2 },
      { id: "b2_red", x: 1475, y: 368, w: 28, h: 222, phase: "red", link: "m2_red" },
    ],
    switches: [
      { id: "sw2_a1", x: 660, y: 590, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw2_a2", x: 1220, y: 340, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      {
        id: "m2", name: "Duality Harmonic Rail",
        x: 560, y: 272, w: 185, bridgePos: 0.18, baseFreq: 220,
        targets: [t("m2_red", "red", 2, 3, "2 : 3  (Fifth)")],
      },
      {
        id: "m2b", name: "Amber Pulse Resonator",
        x: 155, y: 522, w: 165, bridgePos: 0.76, baseFreq: 174.6,
        targets: [t("m2_amb", "amber", 1, 2, "1 : 2  (Pulse)")],
      },
    ],
    checkpoints: [{ id: "cp2", x: 1320, y: 340 }],
    exit: { x: 1665, y: 528 },
    props: [
      { type: "canister", x: 90, y: 590 },
      { type: "canister", x: 830, y: 590 },
      { type: "canister", x: 1370, y: 590 },
      { type: "lamp", x: 235, y: 440 },
      { type: "lamp", x: 650, y: 200 },
      { type: "lamp", x: 1610, y: 430 },
    ],
    pipes: [
      { phase: "red", link: "m2_red", points: [[652, 292], [652, 312], [1489, 312], [1489, 368]] },
      { phase: "amber", link: "m2_amb", points: [[237, 540], [237, 650], [1179, 650], [1179, 590]] },
    ],
  });

// CHAMBER 03 — Sub-Zero Inversion
  reg({
    id: "c3", code: "CHAMBER 03", name: "Sub-Zero Inversion",
    subtitle: "Cyan LOW keeps walls solid. Cyan HIGH opens walls and freezes dashed ice bridges!",
    hint: "Activate the Cyan valve [E] or tune 1 : 2 to freeze the phantom chasm bridge.",
    worldW: 1960, worldH: 790, spawn: { x: 95, y: 530 },
    sealsRequired: ["cyan", "red"],
    platforms: [
      { x: 20, y: 580, w: 390, h: 210, style: "steel" },
      { x: 760, y: 540, w: 280, h: 250, style: "steel" },
      { x: 820, y: 345, w: 280, h: 26, style: "ice" },
      { x: 1380, y: 540, w: 560, h: 250, style: "steel" },
      { x: 1380, y: 270, w: 560, h: 26, style: "beam" },
      { x: 465, y: 560, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 625, y: 540, w: 100, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1090, y: 540, w: 115, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1240, y: 540, w: 110, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 760, y: 440, w: 80, h: 22, style: "ice" },
      { x: -20, y: 0, w: 40, h: 790, style: "wall" },
      { x: 1930, y: 0, w: 50, h: 790, style: "wall" },
    ],
    fractures: [
      { id: "f3a", x: 1100, y: 345, w: 85, h: 22 },
      { id: "f3b", x: 1185, y: 345, w: 85, h: 22 },
    ],
    barriers: [
      { id: "b3_c1", x: 1525, y: 296, w: 28, h: 244, phase: "cyan", openWhenCyanHigh: true },
      { id: "b3_r1", x: 1620, y: 296, w: 28, h: 244, phase: "red", link: "m3_red" },
    ],
    switches: [
      { id: "sw3_c1", x: 160, y: 580, phase: "cyan", label: "CRYO FLOW" },
    ],
    monochords: [
      { id: "m3_a", name: "Cryo Condenser Array", x: 205, y: 512, w: 170, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m3_cyan", "cyan", 1, 2, "1 : 2  (Freeze)")] },
      { id: "m3_b", name: "Core Thermal Valve", x: 875, y: 277, w: 185, bridgePos: 0.2, baseFreq: 220,
        targets: [t("m3_red", "red", 3, 4, "3 : 4  (Fourth)")] },
    ],
    checkpoints: [{ id: "cp3", x: 925, y: 540 }],
    exit: { x: 1795, y: 478 },
    props: [
      { type: "canister", x: 80, y: 580 }, { type: "canister", x: 800, y: 540 },
      { type: "canister", x: 1445, y: 540 }, { type: "lamp", x: 290, y: 430 },
      { type: "lamp", x: 965, y: 210 }, { type: "lamp", x: 1745, y: 390 },
    ],
    pipes: [
      { phase: "cyan", link: "m3_cyan", points: [[290, 530], [290, 650], [1539, 650], [1539, 540]] },
      { phase: "red", link: "m3_red", points: [[967, 297], [967, 230], [1634, 230], [1634, 296]] },
    ],
  });

// CHAMBER 04 — The Fresnel Triplet
  reg({
    id: "c4", code: "CHAMBER 04", name: "The Fresnel Triplet",
    subtitle: "One master string governs all three phases. Tune, cross, and alternate cleanly.",
    hint: "The central array holds RED (1:2), AMBER (2:3), and CYAN (1:3) targets.",
    worldW: 2040, worldH: 820, spawn: { x: 100, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 460, h: 210, style: "steel" },
      { x: 640, y: 530, w: 500, h: 290, style: "steel" },
      { x: 680, y: 320, w: 420, h: 24, style: "ice" },
      { x: 495, y: 565, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1140, y: 530, w: 110, h: 22, style: "ice" },
      { x: 1380, y: 530, w: 630, h: 290, style: "steel" },
      { x: 1265, y: 500, w: 95, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1380, y: 265, w: 630, h: 26, style: "beam" },
      { x: 590, y: 425, w: 80, h: 22, style: "ice" },
      { x: -20, y: 0, w: 40, h: 820, style: "wall" },
      { x: 2010, y: 0, w: 50, h: 820, style: "wall" },
    ],
    fractures: [
      { id: "f4a", x: 480, y: 610, w: 80, h: 22 },
      { id: "f4b", x: 560, y: 610, w: 80, h: 22 },
      { id: "f4c", x: 1250, y: 530, w: 65, h: 22 },
      { id: "f4d", x: 1315, y: 530, w: 65, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp4_1", x: 1090, y: 430, w: 95, h: 18, x1: 1090, y1: 505, x2: 1090, y2: 335, speed: 0.45 },
    ],
    barriers: [
      { id: "b4_a1", x: 1470, y: 291, w: 26, h: 239, phase: "amber", group: 1 },
      { id: "b4_c1", x: 1560, y: 291, w: 26, h: 239, phase: "cyan", openWhenCyanHigh: true },
      { id: "b4_r1", x: 1650, y: 291, w: 26, h: 239, phase: "red", link: "m4_red" },
      { id: "b4_a2", x: 890, y: 155, w: 24, h: 165, phase: "amber", group: 2 },
    ],
    switches: [
      { id: "sw4_a1", x: 150, y: 610, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw4_c1", x: 740, y: 320, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw4_a2", x: 1415, y: 530, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m4_main", name: "Triplet Master Monochord", x: 790, y: 462, w: 220, bridgePos: 0.62, baseFreq: 196,
        targets: [
          t("m4_red", "red", 1, 2, "1 : 2  (Red)"),
          t("m4_amb", "amber", 2, 3, "2 : 3  (Amber)"),
          t("m4_cyan", "cyan", 1, 3, "1 : 3  (Cyan)"),
        ] },
      { id: "m4_sub", name: "Auxiliary Cryo Valve", x: 245, y: 542, w: 170, bridgePos: 0.5, baseFreq: 261.6,
        targets: [t("m4_cyan_aux", "cyan", 1, 2, "1 : 2  (Cyan)")] },
    ],
    checkpoints: [{ id: "cp4", x: 705, y: 530 }, { id: "cp4b", x: 1015, y: 320 }],
    exit: { x: 1855, y: 468 },
    props: [
      { type: "canister", x: 70, y: 610 }, { type: "canister", x: 1075, y: 530 },
      { type: "canister", x: 1745, y: 530 }, { type: "lamp", x: 900, y: 380 },
      { type: "lamp", x: 1820, y: 380 },
    ],
    pipes: [
      { phase: "red", link: "m4_red", points: [[900, 480], [900, 620], [1663, 620], [1663, 530]] },
      { phase: "cyan", link: "m4_cyan", points: [[900, 480], [900, 585], [1573, 585], [1573, 530]] },
      { phase: "amber", link: "m4_amb", points: [[900, 480], [900, 655], [1483, 655], [1483, 530]] },
    ],
  });

// CHAMBER 05 — Fracture Gallery
  reg({
    id: "c5", code: "CHAMBER 05", name: "Fracture Gallery",
    subtitle: "Ride moving cryo-bridges above shattering frost fissures and lock 3 : 4 & 2 : 5.",
    hint: "Use the lifts to reach upper valves. RED needs 3 : 4; CYAN unlocks on 2 : 5.",
    worldW: 2220, worldH: 830, spawn: { x: 90, y: 550 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 600, w: 300, h: 230, style: "steel" },
      { x: 740, y: 570, w: 280, h: 260, style: "steel" },
      { x: 740, y: 360, w: 280, h: 24, style: "ice" },
      { x: 1460, y: 600, w: 740, h: 230, style: "steel" },
      { x: 40, y: 375, w: 255, h: 24, style: "ice" },
      { x: 1185, y: 450, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1520, y: 315, w: 660, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 830, style: "wall" },
      { x: 2190, y: 0, w: 50, h: 830, style: "wall" },
    ],
    fractures: [
      { id: "f5a", x: 320, y: 600, w: 70, h: 22 }, { id: "f5b", x: 390, y: 600, w: 70, h: 22 },
      { id: "f5c", x: 460, y: 600, w: 70, h: 22 }, { id: "f5d", x: 530, y: 600, w: 70, h: 22 },
      { id: "f5e", x: 600, y: 600, w: 70, h: 22 }, { id: "f5f", x: 670, y: 600, w: 70, h: 22 },
      { id: "f5g", x: 1020, y: 600, w: 88, h: 22 }, { id: "f5h", x: 1108, y: 600, w: 88, h: 22 },
      { id: "f5i", x: 1196, y: 600, w: 88, h: 22 }, { id: "f5j", x: 1284, y: 600, w: 88, h: 22 },
      { id: "f5k", x: 1372, y: 600, w: 88, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp5_1", x: 370, y: 500, w: 125, h: 20, x1: 345, y1: 500, x2: 590, y2: 500, speed: 0.44 },
      { id: "mp5_2", x: 245, y: 520, w: 80, h: 18, x1: 245, y1: 565, x2: 245, y2: 390, speed: 0.50 },
      { id: "mp5_3", x: 1070, y: 370, w: 120, h: 20, x1: 1045, y1: 370, x2: 1320, y2: 370, speed: 0.48 },
      { id: "mp5_4", x: 960, y: 510, w: 82, h: 18, x1: 960, y1: 545, x2: 960, y2: 375, speed: 0.46 },
    ],
    barriers: [
      { id: "b5_a1", x: 880, y: 400, w: 26, h: 170, phase: "amber", group: 1 },
      { id: "b5_c1", x: 1620, y: 341, w: 26, h: 259, phase: "cyan", openWhenCyanHigh: true },
      { id: "b5_a2", x: 1710, y: 341, w: 26, h: 259, phase: "amber", group: 2 },
      { id: "b5_r1", x: 1800, y: 341, w: 26, h: 259, phase: "red", link: "m5_red" },
    ],
    switches: [
      { id: "sw5_a1", x: 785, y: 570, phase: "amber", label: "AMBER I ↔ II" },
      { id: "sw5_a2", x: 1525, y: 600, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m5_red", name: "West Gallery Red Valve", x: 68, y: 307, w: 175, bridgePos: 0.28, baseFreq: 207.65,
        targets: [t("m5_red", "red", 3, 4, "3 : 4  (Fourth)")] },
      { id: "m5_cyan", name: "Spire Cryo-Ratio Array", x: 775, y: 292, w: 195, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m5_cyan", "cyan", 2, 5, "2 : 5  (Cryo)")] },
    ],
    checkpoints: [{ id: "cp5a", x: 840, y: 570 }, { id: "cp5b", x: 1575, y: 600 }],
    exit: { x: 2020, y: 538 },
    props: [
      { type: "canister", x: 75, y: 600 }, { type: "canister", x: 950, y: 570 },
      { type: "canister", x: 1910, y: 600 }, { type: "lamp", x: 155, y: 240 },
      { type: "lamp", x: 870, y: 230 }, { type: "lamp", x: 1980, y: 450 },
    ],
    pipes: [
      { phase: "red", link: "m5_red", points: [[155, 325], [155, 200], [1813, 200], [1813, 341]] },
      { phase: "cyan", link: "m5_cyan", points: [[872, 310], [872, 240], [1633, 240], [1633, 341]] },
    ],
  });
})();
