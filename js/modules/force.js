import {colors,scaleBar} from '../engine/svg.js';
export const force={
 id:'force',title:'Newton’s second law · Force',short:'Force and acceleration',intro:'Change the force or mass and watch a cart accelerate.',formula:'F = ma',
 parameters:[{id:'force',label:'Applied force',min:0,max:30,step:1,default:12,unit:'N'},{id:'mass',label:'Cart mass',min:1,max:10,step:0.5,default:3,unit:'kg'}],
 duration:()=>4,
 sample(p,t){const a=p.force/p.mass;return{x:.5*a*t*t,v:a*t,a};},
 metrics:s=>[['Distance',s.x,'m'],['Speed',s.v,'m/s'],['Acceleration',s.a,'m/s²']],
 explain:p=>`A force of ${p.force} N on a mass of ${p.mass} kg produces ${(p.force/p.mass).toFixed(2)} m/s² of acceleration. More force means more acceleration; more mass means less acceleration for the same force.`,
 assumptions:'Starts at rest; constant horizontal net force; friction and air resistance ignored.',
 render(s,p,state){const scale=520/Math.max(40,this.sample(p,this.duration(p)).x);const x=85+state.x*scale;s.track();s.line(85,250,85,271,{class:'track'});s.text(85,291,'Start',{'text-anchor':'middle',class:'tiny'});s.cart(x,250,colors.blue,`${p.mass} kg`);if(p.force)s.arrow(x,115,Math.min(80,18+p.force*2),0,colors.coral,`${p.force} N`);if(state.v>0.001)s.arrow(x,160,Math.min(80,18+state.v*3),0,colors.blue,'Velocity');s.text(45,40,p.force?'Constant applied force':'No applied force');scaleBar(s,scale,540,305);}
};
