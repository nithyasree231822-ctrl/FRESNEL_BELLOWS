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
})();
