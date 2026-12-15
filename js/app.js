import {SimulationClock,defaultsFor} from './engine/clock.js';
import {Scene} from './engine/svg.js';
import {modules} from './modules/index.js';
const $=id=>document.getElementById(id);
const picker=$('experiment'), params=$('parameters'), svg=$('scene'), timeline=$('timeline'), play=$('play');
const clock=new SimulationClock();
let mod, values, metricNodes=[], lastFrame=null, frameId=null;
const fmt=(n,d=2)=>new Intl.NumberFormat('en',{maximumFractionDigits:d,minimumFractionDigits:d}).format(Math.abs(n)<.5*10**(-d)?0:n);
const valueText=(n,unit)=>`${Number(n.toFixed(3))}${unit==='°'?'°':unit?' '+unit:''}`;
function track(name){window.BuildifulAnalytics?.track(name);}
function element(tag,attrs={},content){const e=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')e.className=v;else e.setAttribute(k,v);}if(content!==undefined)e.textContent=content;return e;}
function buildControls(){
 params.replaceChildren();
 for(const p of mod.parameters){
  const wrap=element('div',{class:'param'}),id=`param-${p.id}`;
  const label=element('label',{for:id},p.label), output=element('output',{for:id},valueText(values[p.id],p.unit));label.append(output);
  const input=element('input',{id,type:'range',min:p.min,max:p.max,step:p.step,value:values[p.id]});
  const bounds=element('div',{class:'bounds'});bounds.append(element('span',{},valueText(p.min,p.unit)),element('span',{},valueText(p.max,p.unit)));
  function update(value){values[p.id]=Number(value);input.value=values[p.id];output.textContent=valueText(values[p.id],p.unit);input.setAttribute('aria-valuetext',output.textContent);reset();}
  input.setAttribute('aria-valuetext',output.textContent);input.addEventListener('input',()=>update(input.value));wrap.append(label,input,bounds);
  if(p.presets){const group=element('div',{class:'presets','aria-label':`${p.label} presets`});for(const preset of p.presets){const b=element('button',{type:'button',class:'secondary'},preset.label);b.addEventListener('click',()=>update(preset.value));group.append(b);}wrap.append(group);}
  params.append(wrap);
 }
}
function buildMetrics(){metricNodes=[];$('metrics').replaceChildren();for(const [label] of mod.metrics(mod.sample(values,0))){const box=element('div',{class:'metric'}),number=element('strong');box.append(element('span',{},label),number);$('metrics').append(box);metricNodes.push(number);}}
function render(){
 const state=mod.sample(values,clock.time);const scene=new Scene(svg,`${mod.short}: ${mod.metrics(state).map(([label,n,u])=>`${label} ${fmt(n)} ${u}`).join(', ')}`);mod.render(scene,values,state,clock.time);
 mod.metrics(state).forEach(([,n,unit],i)=>{metricNodes[i].textContent=`${fmt(n)} ${unit}`;});
 timeline.value=clock.time;$('time-output').textContent=`${fmt(clock.time)} / ${fmt(clock.duration)} s`;timeline.setAttribute('aria-valuetext',`${fmt(clock.time)} seconds of ${fmt(clock.duration)} seconds`);
 play.textContent=clock.running?'❚❚ Pause':clock.time>=clock.duration?'▶ Replay':clock.time>0?'▶ Resume':'▶ Start';$('step').disabled=clock.running||clock.time>=clock.duration;
}
function halt(){clock.pause();if(frameId!==null)cancelAnimationFrame(frameId);frameId=null;lastFrame=null;}
function reset(){halt();clock.reset(mod.duration(values));timeline.max=clock.duration;timeline.step='any';$('explanation').textContent=mod.explain(values);render();}
function choose(id){halt();mod=modules.find(m=>m.id===id)||modules[0];picker.value=mod.id;values=defaultsFor(mod);$('experiment-title').textContent=mod.title;$('intro').textContent=mod.intro;$('formula').textContent=mod.formula;$('assumptions').textContent=mod.assumptions;buildControls();buildMetrics();reset();}
function frame(now){frameId=null;if(!clock.running)return;if(lastFrame!==null)clock.tick(Math.min(.1,(now-lastFrame)/1000));lastFrame=now;render();if(clock.running)frameId=requestAnimationFrame(frame);else lastFrame=null;}
play.addEventListener('click',()=>{if(clock.running){halt();render();return;}const starting=clock.time===0||clock.time>=clock.duration;clock.start();lastFrame=null;render();if(starting)track('simulation_start');frameId=requestAnimationFrame(frame);});
$('step').addEventListener('click',()=>{halt();if(clock.time===0)track('simulation_start');clock.seek(clock.time+.1);render();});
$('reset').addEventListener('click',reset);
$('defaults').addEventListener('click',()=>{values=defaultsFor(mod);buildControls();reset();});
timeline.addEventListener('input',()=>{halt();clock.seek(Number(timeline.value));render();});
$('speed').addEventListener('change',e=>{clock.rate=Number(e.target.value);});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&clock.running){halt();render();}});
for(const m of modules)picker.append(element('option',{value:m.id},m.title));
picker.addEventListener('change',()=>{choose(picker.value);track('module_select');});choose(modules[0].id);
