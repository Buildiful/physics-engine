import test from 'node:test';
import assert from 'node:assert/strict';
// A small DOM test double exercises the real host and SVG render code without a browser.
class El {
 constructor(tag='div'){this.tag=tag;this.children=[];this.attrs={};this.listeners={};this.value='';this.textContent='';}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='value')this.value=String(v);}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=nodes;}
 addEventListener(k,fn){this.listeners[k]=fn;}
 emit(k){this.listeners[k]?.({target:this});}
}
const ids=['experiment','parameters','scene','timeline','play','metrics','time-output','step','reset','defaults','speed','explanation','experiment-title','intro','formula','assumptions'];
const nodes=Object.fromEntries(ids.map(id=>[id,new El()]));
const doc=new El();doc.getElementById=id=>nodes[id];doc.createElement=tag=>new El(tag);doc.createElementNS=(_,tag)=>new El(tag);globalThis.document=doc;
const analytics=[];globalThis.window={BuildifulAnalytics:{track:n=>analytics.push(n)}};
let cb=null;globalThis.requestAnimationFrame=fn=>{cb=fn;return 1;};globalThis.cancelAnimationFrame=()=>{cb=null;};
const fire=(id,event,value)=>{if(value!==undefined)nodes[id].value=value;nodes[id].emit(event);};
const find=(root,id)=>root.attrs.id===id?root:root.children.map(c=>find(c,id)).find(Boolean);
test('host renders all modules and responds to transport, sliders, and presets',async()=>{
 await import('../js/app.js');assert.equal(nodes.experiment.children.length,4);assert.equal(nodes.metrics.children.length,3);assert.ok(nodes.scene.children.length>10);
 fire('step','click');assert.match(nodes['time-output'].textContent,/0.10/);
 fire('play','click');assert.match(nodes.play.textContent,/Pause/);cb(1000);cb(1100);assert.match(nodes['time-output'].textContent,/0.20/);fire('play','click');assert.match(nodes.play.textContent,/Resume/);
 fire('reset','click');assert.match(nodes['time-output'].textContent,/0.00/);
 for(const id of ['force','reaction','projectile','inertia']){fire('experiment','change',id);assert.ok(nodes.scene.children.length>10);fire('timeline','input',String(nodes.timeline.max));assert.match(nodes.play.textContent,/Replay/);fire('reset','click');assert.match(nodes.play.textContent,/Start/);}
 fire('experiment','change','projectile');const g=find(nodes.parameters,'param-gravity');assert.equal(g.value,'9.81');const moon=nodes.parameters.children[2].children[3].children[0];moon.emit('click');assert.equal(g.value,1.62);assert.match(nodes['time-output'].textContent,/13.09/);fire('defaults','click');assert.equal(find(nodes.parameters,'param-gravity').value,'9.81');const angle=find(nodes.parameters,'param-angle');angle.value='90';angle.emit('input');assert.match(nodes['time-output'].textContent,/3.06/);assert.ok(analytics.every(x=>['simulation_start','module_select'].includes(x)));
});
