# Physics Engine by Buildiful®

Explore forces, motion and gravity through interactive browser-based experiments. Adjust the settings, start or pause a simulation, step through time, or drag the timeline to investigate a moment.

## Experiments

- **Inertia:** constant motion and the effect of kinetic friction.
- **Force and acceleration:** the relationship between net force, mass and acceleration.
- **Action and reaction:** two carts receive equal and opposite internal forces, then coast.
- **Projectile motion:** ideal flight with adjustable speed, launch angle and gravity, including Moon, Earth and Mars presets.

The experiments use SI units and idealized Newtonian models. Diagrams are automatically scaled to fit each experiment; use the scale bar and numeric readouts for quantitative comparison. Arrow lengths are illustrative, not calibrated across experiments. Projectile results at landing describe the instant immediately before impact. These are educational models, not engineering or real-world safety simulations.

## Quick start

Run `python3 -m http.server 8000` in the repository root, then open `http://localhost:8000/`. Native JavaScript modules require an HTTP(S) server rather than directly opening `index.html` from disk. No install, build step, package downloads or API keys are needed. For GitHub Pages, publish the repository root, including `.nojekyll`.

## Extending the simulator

The host is independent of the physics equations. The clock, parameter controls, timeline, transport, measurements and theme are reusable for other educational simulators. See [ARCHITECTURE.md](ARCHITECTURE.md) for the module contract and extension steps.

Run numerical tests with `node --test tests/*.test.mjs` (Node.js 22+). The application itself runs in the browser without Node.js.

## Privacy and analytics

All models run locally in the browser. Only the appearance setting persists; experiment parameters and results are cleared on reload. Buildiful Analytics v2.1.0 is included unchanged from the supplied shell. It runs only on the official hostname, subject to regional rules, consent and browser privacy signals. The only custom events are `simulation_start` and `module_select`, without experiment identifiers, parameters or results. See [Privacy](privacy.html) and [ANALYTICS.md](ANALYTICS.md). Maintainers should independently verify GA4 property settings, provider terms and the regional policy before release.

## Licensing

Application source is available under the MIT License. Buildiful® names, logos and other official brand assets are excluded; see [TRADEMARKS.md](TRADEMARKS.md).
