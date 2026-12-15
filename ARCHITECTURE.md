# Simulator architecture

The simulator is a static ES-module application with no runtime dependencies. Its layers are:

- `index.html`, `styles.css`, `js/theme.js`: shell, responsive layout and persistent light/dark theme.
- `js/app.js`: generic host. Builds experiment selectors, sliders, optional preset buttons, measurements, transport and timeline from the module definition. Owns the selected parameters and calls the module at the current simulated time.
- `js/engine/clock.js`: domain-independent time, playback rate, seek, reset and defaults. Animation is driven by requestAnimationFrame; hidden tabs pause. The host limits very large frame deltas rather than jumping through the simulation.
- `js/engine/svg.js`: optional reusable SVG drawing utilities. Modules can draw any SVG scene, not just physics diagrams.
- `js/modules/`: individual model definitions; `index.js` registers available experiments.
- `tests/`: numerical checks independent of the DOM.

## Module contract

Each module exports an object with:

| Field | Purpose |
| --- | --- |
| `id`, `title`, `short`, `intro`, `formula` | Unique identifier and concise UI copy. |
| `parameters` | Array of `{id,label,min,max,step,default,unit,presets?}` numeric settings. Presets are `{label,value}`. |
| `duration(params)` | Positive finite simulation duration in seconds. |
| `sample(params,time)` | Deterministically return the model state at time `t` between zero and duration. Do not mutate parameters or depend on wall-clock time. |
| `metrics(state)` | Stable ordered array of `[label, number, unit]` tuples. |
| `render(scene,params,state,time)` | Draw the state using the provided SVG scene (720 × 350 viewBox). |
| `explain(params)` | Short plain-language explanation. |
| `assumptions` | Short description of model simplifications. |

To add a module, create a file in `js/modules/`, implement the contract, import and register it in `js/modules/index.js`, and add numerical tests. No change to the host is needed for modules using these controls. For a new domain, replace the registry and customize the shell copy; the clock, controls and drawing helpers can be retained.

## Determinism and extensibility

The initial modules use closed-form equations, not frame-dependent integration. A time seek yields the same answer as playing from the start; playback speed changes only the passage of simulation time. For future models requiring numerical integration, use a fixed-step solver and cached trajectory or deterministic recomputation, then implement `sample` using that result. For non-time-based models, a future host extension could introduce a different progress variable or event-based transport. More complex input types, multi-series charts and nonnumeric metrics would likewise need host extensions. The current contract intentionally stays small.

Changing a parameter resets the experiment and pauses it. The viewport is scaled using each model's expected extent; the scale bar identifies world distance. Cartoon carts and arrows are not drawn to real physical size or magnitude. Models have deliberately bounded parameter ranges to keep exploration understandable.
