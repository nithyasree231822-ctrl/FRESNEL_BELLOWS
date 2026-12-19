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
})();
