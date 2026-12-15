import {colors,scaleBar} from '../engine/svg.js';
export const inertia={
 id:'inertia',title:'Newton’s first law · Inertia',short:'Inertia',intro:'Give a cart a push. See what happens with and without friction.',formula:'ΣF = 0 → constant v',
 parameters:[{id:'speed',label:'Initial speed',min:0,max:12,step:0.5,default:5,unit:'m/s'},{id:'friction',label:'Surface friction',min:0,max:0.5,step:0.05,default:0,unit:''}],
 duration:()=>6,
 sample(p,t){const dec=p.friction*9.81; const elapsed=dec?Math.min(t,p.speed/dec):t;const v=Math.max(0,p.speed-dec*elapsed);return {x:p.speed*elapsed-.5*dec*elapsed**2,v,a:v>1e-9?-dec:0};},
 metrics:s=>[['Distance',s.x,'m'],['Speed',s.v,'m/s'],['Acceleration',s.a,'m/s²']],
 explain:p=>p.friction===0?'Without a net force, an object at rest stays at rest and a moving object keeps the same speed and direction.':'Friction acts opposite to motion, slowing the cart until it stops. The greater the friction, the sooner it stops.',
 assumptions:'Ideal flat surface; constant kinetic friction while moving; no air resistance. Earth gravity: 9.81 m/s².',
 render(s,p,state){const scale=520/Math.max(30,p.speed*this.duration(p));const x=85+state.x*scale; s.track();s.line(85,250,85,271,{class:'track'});s.text(85,291,'Start',{'text-anchor':'middle',class:'tiny'});s.cart(x,250,colors.blue);if(state.v>0.001)s.arrow(x,155,Math.min(80,15+state.v*5),0,colors.blue,'Velocity');if(p.friction>0&&state.v>0.001)s.arrow(x,110,-Math.min(65,22+p.friction*85),0,colors.coral,'Friction');s.text(45,40,p.friction===0||state.v<.001?'No net force':'Friction opposes motion');scaleBar(s,scale,540,305);}
};
