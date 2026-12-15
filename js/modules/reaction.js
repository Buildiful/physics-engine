import {colors,scaleBar} from '../engine/svg.js';
export const reaction={
 id:'reaction',title:'Newton’s third law · Action and reaction',short:'Action and reaction',intro:'Two carts push away from each other. Try different masses.',formula:'F₁₂ = −F₂₁',
 parameters:[{id:'left',label:'Left cart mass',min:1,max:10,step:0.5,default:2,unit:'kg'},{id:'right',label:'Right cart mass',min:1,max:10,step:0.5,default:4,unit:'kg'},{id:'force',label:'Push force',min:0,max:20,step:1,default:8,unit:'N'}],
 duration:()=>5,
 sample(p,t){const push=Math.min(t,1), drift=Math.max(0,t-1), a=p.force/p.left,b=p.force/p.right, distance=.5*push**2+push*drift;return {x1:-a*distance,x2:b*distance,v1:-a*push,v2:b*push,f:t<1?p.force:0,momentum:p.left*(-a*push)+p.right*(b*push)};},
 metrics:s=>[['Left velocity',s.v1,'m/s'],['Right velocity',s.v2,'m/s'],['Total momentum',s.momentum,'kg·m/s'],['Push per cart',s.f,'N']],
 explain:()=> 'The carts exert equal and opposite forces on each other. A lighter cart accelerates more, but the total momentum stays zero. After the push, both carts coast.',
 assumptions:'Ideal internal push lasts 1 second; no external horizontal force. Carts and push mechanism are simplified.',
 render(s,p,state){const end=this.sample(p,this.duration(p));const scale=255/Math.max(20,Math.abs(end.x1),end.x2);const l=325+state.x1*scale,r=395+state.x2*scale;s.track();s.cart(l,250,colors.blue,`${p.left} kg`);s.cart(r,250,colors.green,`${p.right} kg`);if(state.f){s.line(l+25,225,r-25,225,{stroke:colors.gold,'stroke-width':4,'stroke-dasharray':'4 3'});const length=22+p.force*2;s.arrow(l,145,-length,0,colors.coral,`${state.f} N`);s.arrow(r,145,length,0,colors.coral,`${state.f} N`);}if(Math.abs(state.v1)>.001)s.arrow(l,188,-Math.min(45,12+Math.abs(state.v1)*2),0,colors.blue);if(state.v2>.001)s.arrow(r,188,Math.min(45,12+state.v2*2),0,colors.green);s.text(360,40,state.f?'Equal and opposite push':p.force?'No push · carts coast':'No push · carts at rest',{'text-anchor':'middle'});scaleBar(s,scale,45,305);}
};
