(function () {
  const FB = (window.FB = window.FB || {});
  FB.LEVELS = [];

  const BASE_NOTCHES = [1/4, 1/3, 2/5, 1/2, 3/5, 2/3, 3/4];

  FB.target = function (id, phase, a, b, label) {
    return {
      id,
      phase,
      a,
      b,
      pos: a / (a + b),
      label: label || `${a} : ${b}`,
      tolerance: 0.028,
    };
  };

  FB.registerChamber = function (sector, cfg) {
    const monochords = (cfg.monochords || []).map((mc) => {
      const merged = [...(mc.notches || BASE_NOTCHES)];
      (mc.targets || []).forEach((tg) => {
        if (!merged.some((n) => Math.abs(n - tg.pos) < 0.004)) {
          merged.push(tg.pos);
        }
      });
      merged.sort((x, y) => x - y);
      return { ...mc, notches: merged };
    });

    FB.LEVELS.push({
      sector,
      initialState: { redActive: false, amberSet: 1, cyanHigh: false },
      movingPlatforms: [],
      fractures: [],
      switches: [],
      checkpoints: [],
      props: [],
      pipes: [],
      ...cfg,
      monochords,
    });
  };
})();
