# Port Traffic Simulator

Interactive single-screen **2D/3D port traffic simulator** built with React, TypeScript, SVG, and Three.js, featuring hull-polygon collision detection, grounding risk analysis, and virtual ESP32 sensor telemetry.

- **Repository:** https://github.com/remyvnkhiemtruong/port-traffic-simulator
- **Live Demo:** https://remyvnkhiemtruong.github.io/port-traffic-simulator/
- **Tech Stack:** React, TypeScript, Vite, SVG (2D), Three.js (3D), Vitest, Playwright
- **Author:** Truong Minh Khiem (`RemyVN`)

---

## Features

- **Synchronized 2D, 3D & Split Views:** Switch freely between SVG 2D, Three.js 3D (OrbitControls + follow-vessel camera), and split-screen without resetting vessel positions or simulation time.
- **Direct Vessel Manipulation:** Click and drag vessels directly in 2D or 3D within water bounds (`x ∈ [-62, 62]`, `y ∈ [-7, 7]`), adjust speed/heading/draft, add vessel types from ports A/B, or load quick scenarios (head-on, overtaking, collision, shoaling).
- **SAT Hull Collision Detection:** Uses Separating Axis Theorem (SAT) on 5-vertex convex hull polygons (shared across 2D/3D) with 20 ms motion steps and ≤ 0.25-unit drag substepping. Distinguishes channel-conflict warnings (yellow) from actual hull contact (red).
- **Grounding Risk Modeling:** Evaluates minimum water depth across the entire hull footprint against vessel draft (`under-keel clearance = depth + water level offset − draft`), flagging risk (≤ 0.6 units) and grounding (≤ 0 units) with adjustable water level and 3D close-up cameras.
- **Virtual ESP32 Sensor Telemetry:**

| Sensor Group | Simulation Model |
| --- | --- |
| `A1 / A2 / B2 / B1` | Binary beam-break station sensors with rising/falling edge tracking |
| `US_A / US_B` | Fixed cross-channel raycast distance sensors at `x = ±30` (range 22 units; `null` when out of range) |
| `D_A / D_B` | Virtual depth probes at shoal zones combining bathymetry and user water-level offset |

Exportable JSON packets (`source: "simulation"`, `deviceId`, `bootId`, `timestamp`, station states, distances, depth readings, and the 16 most recent edge events) are available via **View ESP32 Signal Packet**.

---

## Directory Structure

```text
port-traffic-simulator/
├── src/
│   ├── App.tsx                 # Main simulation viewport and controls
│   ├── stores/                 # Shared simulation engine, selection & view state
│   ├── simulation/             # Motion physics, virtual sensors & scenarios
│   ├── visualization/2d/       # SVG renderer, matrix coordinate transforms & 2D dragging
│   ├── visualization/3d/       # Three.js geometry, water-plane raycasting, 3D dragging & camera
│   └── algorithms/             # Internal sensor signal processing
└── ...
```

---

## Getting Started

Requires **Node.js 22.12+** and **npm**.

```bash
git clone https://github.com/remyvnkhiemtruong/port-traffic-simulator.git
cd port-traffic-simulator
npm ci
npm run dev
```

Build and preview production bundle:

```bash
npm run build
npm run preview
```

---

## Testing & Deployment

```bash
npm test                          # Vitest unit tests (geometry, collisions, grounding, sensors)
npx playwright install chromium
npm run test:e2e                  # E2E tests against production build on port 4180
```

Deployed automatically to GitHub Pages via GitHub Actions on pushes to `main`, after unit tests and Chromium end-to-end tests pass against the production Pages base path. To reproduce that base locally on macOS/Linux: `VITE_BASE_PATH=/port-traffic-simulator/ npm run test:e2e`.

> **Note:** Update `VITE_BASE_PATH=/port-traffic-simulator/` in the GitHub Pages workflow to match the repository name. This is an educational simulation tool and is not intended for real maritime navigation or traffic control.

---

## License

Educational simulation project by Truong Minh Khiem (`RemyVN`).
