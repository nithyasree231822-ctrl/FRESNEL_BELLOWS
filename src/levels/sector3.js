(function () {
  const FB = (window.FB = window.FB || {});
  const t = FB.target;
  const reg = (cfg) => FB.registerChamber("Sector III — Cryogenic Spire", cfg);

// CHAMBER 11 — Frost-Valve Ascent
  reg({
    id: "c11", code: "CHAMBER 11", name: "Frost-Valve Ascent",
    subtitle: "Scale a vertical cryogenic lift tower dotted with Amber gates and brittle shelves.",
    hint: "Ascend via the spire lifts, lock CYAN 1 : 3 and RED 2 : 3 to open the summit.",
    worldW: 1900, worldH: 900, spawn: { x: 100, y: 660 },
    sealsRequired: ["red", "cyan"],
    platforms: [
      { x: 20, y: 710, w: 500, h: 190, style: "steel" },
      { x: 640, y: 710, w: 480, h: 190, style: "steel" },
      { x: 640, y: 520, w: 320, h: 24, style: "ice" },
      { x: 680, y: 330, w: 360, h: 24, style: "ice" },
      { x: 1200, y: 360, w: 660, h: 540, style: "steel" },
      { x: 1200, y: 120, w: 660, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 900, style: "wall" },
      { x: 1870, y: 0, w: 50, h: 900, style: "wall" },
    ],
    fractures: [
      { id: "f11a", x: 520, y: 710, w: 60, h: 22 }, { id: "f11b", x: 580, y: 710, w: 60, h: 22 },
      { id: "f11c", x: 1040, y: 330, w: 80, h: 22 }, { id: "f11d", x: 1120, y: 330, w: 80, h: 22 },
    ],
    movingPlatforms: [
      { id: "mp11_1", x: 1010, y: 620, w: 92, h: 18, x1: 1010, y1: 695, x2: 1010, y2: 530, speed: 0.50 },
      { id: "mp11_2", x: 575, y: 420, w: 90, h: 18, x1: 575, y1: 515, x2: 575, y2: 340, speed: 0.50 },
    ],
    barriers: [
      { id: "b11_c1", x: 1360, y: 146, w: 26, h: 214, phase: "cyan", openWhenCyanHigh: true },
      { id: "b11_r1", x: 1455, y: 146, w: 26, h: 214, phase: "red", link: "m11_red" },
    ],
    switches: [
      { id: "sw11_c1", x: 910, y: 710, phase: "cyan", label: "CRYO FLOW" },
    ],
    monochords: [
      { id: "m11_c", name: "Base Cryo Array", x: 200, y: 642, w: 180, bridgePos: 0.68, baseFreq: 246.94,
        targets: [t("m11_cyan", "cyan", 1, 3, "1 : 3  (Cyan)")] },
      { id: "m11_r", name: "Mid-Spire Red Valve", x: 700, y: 452, w: 190, bridgePos: 0.2, baseFreq: 196,
        targets: [t("m11_red", "red", 2, 3, "2 : 3  (Red)")] },
    ],
    checkpoints: [{ id: "cp11", x: 790, y: 330 }],
    exit: { x: 1715, y: 298 },
    props: [
      { type: "canister", x: 85, y: 710 }, { type: "canister", x: 1270, y: 360 },
      { type: "lamp", x: 820, y: 210 }, { type: "lamp", x: 1690, y: 210 },
    ],
    pipes: [
      { phase: "cyan", link: "m11_cyan", points: [[290, 660], [290, 790], [1373, 790], [1373, 360]] },
      { phase: "red", link: "m11_red", points: [[795, 470], [795, 495], [1468, 495], [1468, 360]] },
    ],
  });

// CHAMBER 12 — Mirror Harmonics
  reg({
    id: "c12", code: "CHAMBER 12", name: "Mirror Harmonics",
    subtitle: "Inverse ratios mirror each other: 1 : 2 sits at 1/3, while 2 : 1 sits at 2/3.",
    hint: "Tune CYAN to 1 : 2 on the west mirror and RED to 2 : 1 on the east mirror.",
    worldW: 2040, worldH: 790, spawn: { x: 960, y: 470 },
    sealsRequired: ["red", "cyan"],
    platforms: [
      { x: 780, y: 530, w: 460, h: 260, style: "steel" },
      { x: 60, y: 550, w: 500, h: 240, style: "steel" },
      { x: 1460, y: 550, w: 560, h: 240, style: "steel" },
      { x: 1460, y: 270, w: 560, h: 26, style: "beam" },
      { x: 585, y: 530, w: 170, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1265, y: 530, w: 170, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 790, style: "wall" },
      { x: 2010, y: 0, w: 50, h: 790, style: "wall" },
    ],
    fractures: [
      { id: "f12a", x: 560, y: 580, w: 110, h: 22 }, { id: "f12b", x: 670, y: 580, w: 110, h: 22 },
      { id: "f12c", x: 1240, y: 580, w: 110, h: 22 }, { id: "f12d", x: 1350, y: 580, w: 110, h: 22 },
    ],
    barriers: [
      { id: "b12_c1", x: 1580, y: 296, w: 26, h: 254, phase: "cyan", openWhenCyanHigh: true },
      { id: "b12_r1", x: 1680, y: 296, w: 26, h: 254, phase: "red", link: "m12_red" },
    ],
    switches: [
      { id: "sw12_c1", x: 840, y: 530, phase: "cyan", label: "CRYO FLOW" },
    ],
    monochords: [
      { id: "m12_w", name: "West Mirror Array", x: 210, y: 482, w: 195, bridgePos: 0.75, baseFreq: 261.6,
        targets: [t("m12_cyan", "cyan", 1, 2, "1 : 2  (West)")] },
      { id: "m12_e", name: "Center Mirror Array", x: 930, y: 462, w: 195, bridgePos: 0.22, baseFreq: 196,
        targets: [t("m12_red", "red", 2, 1, "2 : 1  (Mirror)")] },
    ],
    checkpoints: [{ id: "cp12", x: 1020, y: 530 }],
    exit: { x: 1895, y: 488 },
    props: [
      { type: "canister", x: 115, y: 550 }, { type: "canister", x: 1510, y: 550 },
      { type: "lamp", x: 1010, y: 360 }, { type: "lamp", x: 1875, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m12_red", points: [[1027, 480], [1027, 670], [1693, 670], [1693, 550]] },
      { phase: "cyan", link: "m12_cyan", points: [[307, 500], [307, 700], [1593, 700], [1593, 550]] },
    ],
  });

// CHAMBER 13 — Shatter Conduit
  reg({
    id: "c13", code: "CHAMBER 13", name: "Shatter Conduit",
    subtitle: "Sprint across brittle cryo-plates linking reinforced steel pylons.",
    hint: "Do not hesitate on cracked frost! Tune RED 3 : 4 and AMBER 2 : 5.",
    worldW: 2140, worldH: 790, spawn: { x: 95, y: 540 },
    sealsRequired: ["red", "amber"],
    platforms: [
      { x: 20, y: 590, w: 320, h: 200, style: "steel" },
      { x: 560, y: 590, w: 120, h: 200, style: "steel" },
      { x: 920, y: 550, w: 280, h: 240, style: "steel" },
      { x: 1420, y: 590, w: 120, h: 200, style: "steel" },
      { x: 1680, y: 590, w: 440, h: 200, style: "steel" },
      { x: 1680, y: 310, w: 440, h: 26, style: "beam" },
      { x: -20, y: 0, w: 40, h: 790, style: "wall" },
      { x: 2110, y: 0, w: 50, h: 790, style: "wall" },
    ],
    fractures: [
      { id: "f13a", x: 340, y: 590, w: 74, h: 22 }, { id: "f13b", x: 414, y: 590, w: 74, h: 22 },
      { id: "f13c", x: 488, y: 590, w: 72, h: 22 },
      { id: "f13d", x: 680, y: 590, w: 80, h: 22 }, { id: "f13e", x: 760, y: 590, w: 80, h: 22 },
      { id: "f13f", x: 840, y: 590, w: 80, h: 22 },
      { id: "f13g", x: 1200, y: 590, w: 74, h: 22 }, { id: "f13h", x: 1274, y: 590, w: 74, h: 22 },
      { id: "f13i", x: 1348, y: 590, w: 72, h: 22 },
      { id: "f13j", x: 1540, y: 590, w: 70, h: 22 }, { id: "f13k", x: 1610, y: 590, w: 70, h: 22 },
    ],
    barriers: [
      { id: "b13_a1", x: 1755, y: 336, w: 26, h: 254, phase: "amber", group: 1 },
      { id: "b13_r1", x: 1835, y: 336, w: 26, h: 254, phase: "red", link: "m13_red" },
    ],
    switches: [
      { id: "sw13_a1", x: 1475, y: 590, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m13_r", name: "Conduit Red Array", x: 135, y: 522, w: 175, bridgePos: 0.72, baseFreq: 207.65,
        targets: [t("m13_red", "red", 3, 4, "3 : 4  (Red)")] },
      { id: "m13_a", name: "Pylon Amber Array", x: 965, y: 482, w: 195, bridgePos: 0.72, baseFreq: 220,
        targets: [t("m13_amb", "amber", 2, 5, "2 : 5  (Amber)")] },
    ],
    checkpoints: [{ id: "cp13", x: 1145, y: 550 }],
    exit: { x: 1995, y: 528 },
    props: [
      { type: "canister", x: 75, y: 590 }, { type: "canister", x: 940, y: 550 },
      { type: "lamp", x: 620, y: 420 }, { type: "lamp", x: 1480, y: 420 }, { type: "lamp", x: 1990, y: 420 },
    ],
    pipes: [
      { phase: "red", link: "m13_red", points: [[222, 540], [222, 680], [1848, 680], [1848, 590]] },
      { phase: "amber", link: "m13_amb", points: [[1062, 500], [1062, 650], [1768, 650], [1768, 590]] },
    ],
  });

// CHAMBER 14 — Dual-Bellows Relay
  reg({
    id: "c14", code: "CHAMBER 14", name: "Dual-Bellows Relay",
    subtitle: "Relay power across three harmonic islands with sweeping cryo-bridges.",
    hint: "Lock RED 3 : 5, CYAN 1 : 4, and AMBER 2 : 3 to unseal the east relay gate.",
    worldW: 2300, worldH: 830, spawn: { x: 95, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 340, h: 220, style: "steel" },
      { x: 600, y: 560, w: 360, h: 270, style: "steel" },
      { x: 1200, y: 520, w: 360, h: 310, style: "steel" },
      { x: 1780, y: 580, w: 500, h: 250, style: "steel" },
      { x: 1780, y: 310, w: 500, h: 26, style: "beam" },
      { x: 405, y: 585, w: 155, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1005, y: 535, w: 155, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 830, style: "wall" },
      { x: 2270, y: 0, w: 50, h: 830, style: "wall" },
    ],
    movingPlatforms: [
      { id: "mp14_1", x: 1580, y: 490, w: 120, h: 20, x1: 1575, y1: 490, x2: 1665, y2: 550, speed: 0.48 },
    ],
    fractures: [
      { id: "f14a", x: 360, y: 625, w: 120, h: 22 }, { id: "f14b", x: 480, y: 625, w: 120, h: 22 },
      { id: "f14c", x: 960, y: 585, w: 120, h: 22 }, { id: "f14d", x: 1080, y: 585, w: 120, h: 22 },
    ],
    barriers: [
      { id: "b14_a1", x: 1850, y: 336, w: 26, h: 244, phase: "amber", group: 1 },
      { id: "b14_c1", x: 1930, y: 336, w: 26, h: 244, phase: "cyan", openWhenCyanHigh: true },
      { id: "b14_r1", x: 2010, y: 336, w: 26, h: 244, phase: "red", link: "m14_red" },
    ],
    switches: [
      { id: "sw14_c1", x: 120, y: 610, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw14_a1", x: 1815, y: 580, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m14_r", name: "Relay One (Red)", x: 155, y: 542, w: 175, bridgePos: 0.72, baseFreq: 196,
        targets: [t("m14_red", "red", 3, 5, "3 : 5  (Red)")] },
      { id: "m14_c", name: "Relay Two (Cyan)", x: 685, y: 492, w: 190, bridgePos: 0.72, baseFreq: 246.94,
        targets: [t("m14_cyan", "cyan", 1, 4, "1 : 4  (Cyan)")] },
      { id: "m14_a", name: "Relay Three (Amber)", x: 1290, y: 452, w: 190, bridgePos: 0.18, baseFreq: 220,
        targets: [t("m14_amb", "amber", 2, 3, "2 : 3  (Amber)")] },
    ],
    checkpoints: [{ id: "cp14a", x: 635, y: 560 }, { id: "cp14b", x: 1235, y: 520 }],
    exit: { x: 2155, y: 518 },
    props: [
      { type: "canister", x: 80, y: 610 }, { type: "canister", x: 900, y: 560 },
      { type: "canister", x: 1495, y: 520 }, { type: "lamp", x: 780, y: 360 }, { type: "lamp", x: 2155, y: 420 },
    ],
    pipes: [
      { phase: "red", link: "m14_red", points: [[242, 560], [242, 700], [2023, 700], [2023, 580]] },
      { phase: "cyan", link: "m14_cyan", points: [[780, 510], [780, 670], [1943, 670], [1943, 580]] },
    ],
  });

// CHAMBER 15 — Octave Well
  reg({
    id: "c15", code: "CHAMBER 15", name: "Octave Well",
    subtitle: "Sector III climax: one deep acoustic shaft tuned to 1:2, 1:3, and 1:4.",
    hint: "Master the Octave Well Monochord to drop all three concentric iris barriers.",
    worldW: 2040, worldH: 850, spawn: { x: 95, y: 560 },
    sealsRequired: ["red", "amber", "cyan"],
    platforms: [
      { x: 20, y: 610, w: 360, h: 240, style: "steel" },
      { x: 560, y: 670, w: 620, h: 180, style: "steel" },
      { x: 560, y: 430, w: 210, h: 24, style: "ice" },
      { x: 970, y: 430, w: 210, h: 24, style: "ice" },
      { x: 1360, y: 560, w: 660, h: 290, style: "steel" },
      { x: 1360, y: 280, w: 660, h: 26, style: "beam" },
      { x: 400, y: 590, w: 130, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: 1210, y: 560, w: 120, h: 22, style: "cyan-phase", solidWhenCyanHigh: true },
      { x: -20, y: 0, w: 40, h: 850, style: "wall" },
      { x: 2010, y: 0, w: 50, h: 850, style: "wall" },
    ],
    movingPlatforms: [
      { id: "mp15_1", x: 825, y: 540, w: 100, h: 18, x1: 825, y1: 645, x2: 825, y2: 435, speed: 0.50 },
    ],
    fractures: [
      { id: "f15a", x: 380, y: 635, w: 90, h: 22 }, { id: "f15b", x: 470, y: 635, w: 90, h: 22 },
      { id: "f15c", x: 1180, y: 620, w: 90, h: 22 }, { id: "f15d", x: 1270, y: 620, w: 90, h: 22 },
    ],
    barriers: [
      { id: "b15_a1", x: 1470, y: 306, w: 26, h: 254, phase: "amber", group: 1 },
      { id: "b15_c1", x: 1555, y: 306, w: 26, h: 254, phase: "cyan", openWhenCyanHigh: true },
      { id: "b15_r1", x: 1640, y: 306, w: 26, h: 254, phase: "red", link: "m15_red" },
    ],
    switches: [
      { id: "sw15_c1", x: 250, y: 610, phase: "cyan", label: "CRYO FLOW" },
      { id: "sw15_a1", x: 1405, y: 560, phase: "amber", label: "AMBER I ↔ II" },
    ],
    monochords: [
      { id: "m15_well", name: "Octave Well Master String", x: 645, y: 602, w: 240, bridgePos: 0.65, baseFreq: 196,
        targets: [
          t("m15_red", "red", 1, 2, "1 : 2  (Red)"),
          t("m15_amb", "amber", 1, 3, "1 : 3  (Amber)"),
          t("m15_cyan", "cyan", 1, 4, "1 : 4  (Cyan)"),
        ] },
    ],
    checkpoints: [{ id: "cp15", x: 1090, y: 430 }],
    exit: { x: 1865, y: 498 },
    props: [
      { type: "canister", x: 80, y: 610 }, { type: "canister", x: 1095, y: 670 },
      { type: "lamp", x: 875, y: 260 }, { type: "lamp", x: 1865, y: 390 },
    ],
    pipes: [
      { phase: "red", link: "m15_red", points: [[765, 620], [765, 760], [1653, 760], [1653, 560]] },
      { phase: "cyan", link: "m15_cyan", points: [[765, 620], [765, 730], [1568, 730], [1568, 560]] },
    ],
  });
})();
