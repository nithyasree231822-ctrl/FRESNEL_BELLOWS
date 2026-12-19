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
})();
