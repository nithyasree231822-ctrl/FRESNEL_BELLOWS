# FRESNEL BELLOWS — Cryogenic Monochord Vault

A 2D atmospheric puzzle-platformer set inside a sealed cryogenic storage vault featuring **20 escalating chambers across 4 sectors**. Move movable bridges along frost-valve monochord arrays, divide vibrating strings into exact mathematical ratios, harmonize three color-coded barrier phases, avoid brittle frost fractures, and unseal the Aurora Core Exit Iris.

## Play

- **Live Demo (GitHub Pages):** [https://nithyasree231822-ctrl.github.io/FRESNEL_BELLOWS/](https://nithyasree231822-ctrl.github.io/FRESNEL_BELLOWS/)
- **Local:** Open `index.html` directly in any modern browser — no build step or server required (works offline via `file://`).

## Controls
| Key / Action | Effect |
| --- | --- |
| `A` / `D` or `←` / `→` | Run left / right (or slide bridge in Tuner Mode) |
| `W` / `↑` / `Space` | Variable-height jump (coyote time & jump buffering) |
| `E` | Open nearest Monochord Tuner or toggle a valve switch |
| `F` | Quick-pluck nearest monochord string (or Pluck & Lock in Tuner Mode) |
| `Shift` | Fine precision bridge tuning |
| Drag on string | Direct mouse/touch bridge positioning in Tuner Mode |
| `R` | Restart current chamber |
| `H` | Open Vault Operator Manual |
| `M` | Mute / unmute procedural Web Audio harmonics |
| `Esc` | Close active tuner or modal |

## Three Color-Coded Barrier Phases
1. **RED — Ratio Lock**: Solid crimson forcefields open only when their linked monochord ratio is matched and locked.
2. **AMBER — Pulse Toggle**: Alternating barriers labeled **`I`** and **`II`**. Every Amber switch flip or tuned Amber pluck toggles both sets globally (`SET I ↔ SET II`).
3. **CYAN — Cryo Flow**: When **LOW**, Cyan walls block and dashed Cyan phantom platforms stay vapor. Switching **HIGH** opens Cyan walls and freezes phantom platforms into solid crystalline ice.

## 20 Vault Chambers (4 Sectors)

### Sector I — Awakening Vaults
1. **Chamber 01 — The Tuning Vestibule** (`1:1` Red)
2. **Chamber 02 — Bellows of Duality** (`2:3` Red, `1:2` Amber)
3. **Chamber 03 — Sub-Zero Inversion** (`1:2` Cyan, `3:4` Red)
4. **Chamber 04 — The Fresnel Triplet** (`1:2` Red, `2:3` Amber, `1:3` Cyan)
5. **Chamber 05 — Fracture Gallery** (`3:4` Red, `2:5` Cyan)

### Sector II — Harmonic Conduits
6. **Chamber 06 — Heart of the Cryo-Monochord** (`3:4` Red, `2:3` Cyan, `3:5` Amber)
7. **Chamber 07 — Pendulum Frostbridge** (`1:3` Red, `2:3` Amber)
8. **Chamber 08 — Phase Lattice** (`3:5` Cyan, Amber I/II rhythm)
9. **Chamber 09 — Sublimation Deck** (`1:2` Cyan staircase, `2:5` Red)
10. **Chamber 10 — Resonator Cascade** (`1:4` Red, `3:4` Amber, `1:2` Cyan)

### Sector III — Cryogenic Spire
11. **Chamber 11 — Frost-Valve Ascent** (`1:3` Cyan, `2:3` Red)
12. **Chamber 12 — Mirror Harmonics** (`1:2` Cyan, `2:1` Red mirror)
13. **Chamber 13 — Shatter Conduit** (`3:4` Red, `2:5` Amber)
14. **Chamber 14 — Dual-Bellows Relay** (`3:5` Red, `1:4` Cyan, `2:3` Amber)
15. **Chamber 15 — Octave Well** (`1:2` Red, `1:3` Amber, `1:4` Cyan)

### Sector IV — Absolute Zero Core
16. **Chamber 16 — Prism Aperture** (`4:5` Red, `2:3` Cyan, `3:4` Amber)
17. **Chamber 17 — Cryo-Turbine Bridge** (`4:5` Red, `1:3` Amber, `2:3` Cyan)
18. **Chamber 18 — Harmonic Labyrinth** (`3:4` Red, `3:5` Amber, `2:5` Cyan)
19. **Chamber 19 — Singularity Rail** (`1:2`, `2:3`, `3:4`, `4:5` master rail)
20. **Chamber 20 — Fresnel Bellows Core** (`4:5` Red, `3:5` Cyan, `2:3` Amber finale)

## Project Structure
- `index.html` — Game shell, HUD, Monochord Tuner console, sector tabs, and overlays.
- `styles.css` — Icy glassmorphic lab theme, animations, and phase badges.
- `src/audio.js` — Procedural Web Audio synthesizer (ratio-pitched string plucks, cryo drone, bellows exhale, harmonic combos, victory fanfare).
- `src/levels/core.js` — Shared chamber registration and automatic rational notch builder.
- `src/levels/sector1.js` … `sector4.js` — All 20 handcrafted vault chambers.
- `src/renderer.js` — Parallax aurora vault renderer, animated bellows pistons, prism crystals, floating feedback popups, and magnified monochord tuner canvas.
- `src/game.js` — Platformer physics, moving bridge carry velocity, brittle frost fracture state machine, tuner controls, and `localStorage` saving.

## Author
- **GitHub:** [@nithyasree231822-ctrl](https://github.com/nithyasree231822-ctrl)
- **Repository:** [FRESNEL_BELLOWS](https://github.com/nithyasree231822-ctrl/FRESNEL_BELLOWS)
