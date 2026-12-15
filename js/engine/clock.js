// A domain-neutral, deterministic simulation clock. A module owns its model.
export class SimulationClock {
  constructor(duration=1) { this.reset(duration); this.rate=1; }
  reset(duration=this.duration) { this.duration=Math.max(0,duration); this.time=0; this.running=false; }
  seek(t) { this.time=Math.max(0,Math.min(this.duration,t)); if(this.time>=this.duration) this.running=false; return this.time; }
  start() { if(this.time>=this.duration) this.time=0; this.running=this.duration>0; }
  pause() { this.running=false; }
  tick(seconds) { if(this.running) this.seek(this.time+Math.max(0,seconds)*this.rate); return this.time; }
}
export const defaultsFor = mod => Object.fromEntries(mod.parameters.map(p=>[p.id,p.default]));
