// Small, reusable SVG drawing primitives; all coordinates use a 720 × 350 scene.
const NS='http://www.w3.org/2000/svg';
export const colors={blue:'var(--blue)',coral:'var(--coral)',green:'var(--green)',gold:'var(--gold)',ink:'var(--ink)'};
export class Scene {
  constructor(svg,title) { this.svg=svg; svg.replaceChildren(); this.el('title',{id:'scene-title'},title); }
  el(tag,attrs={},text) { const e=document.createElementNS(NS,tag); for(const [k,v] of Object.entries(attrs)) e.setAttribute(k,String(v)); if(text!==undefined)e.textContent=text; this.svg.append(e); return e; }
  line(x1,y1,x2,y2,attrs={}){return this.el('line',{x1,y1,x2,y2,...attrs});}
  text(x,y,text,attrs={}){return this.el('text',{x,y,...attrs},text);}
  circle(cx,cy,r,attrs={}){return this.el('circle',{cx,cy,r,...attrs});}
  rect(x,y,width,height,attrs={}){return this.el('rect',{x,y,width,height,...attrs});}
  path(d,attrs={}){return this.el('path',{d,...attrs});}
  arrow(x,y,dx,dy,color,label, labelOffset=-12){const len=Math.hypot(dx,dy); if(len<.5)return; const ux=dx/len,uy=dy/len,ex=x+dx,ey=y+dy,head=Math.min(12,len*.45);this.line(x,y,ex,ey,{stroke:color,'stroke-width':3,'stroke-linecap':'round'});this.el('polygon',{points:`${ex},${ey} ${ex-ux*head-uy*head*.55},${ey-uy*head+ux*head*.55} ${ex-ux*head+uy*head*.55},${ey-uy*head-ux*head*.55}`,fill:color});if(label)this.text((x+ex)/2,(y+ey)/2+labelOffset,label,{'text-anchor':'middle',class:'vector-label',style:`fill:${color}`});}
  cart(x,y,color,label){this.rect(x-25,y-38,50,29,{rx:6,fill:color,class:'cart'});this.circle(x-15,y-5,6,{class:'wheel'});this.circle(x+15,y-5,6,{class:'wheel'});if(label)this.text(x,y-48,label,{'text-anchor':'middle',class:'tiny'});}
  track(y=250){this.line(35,y,685,y,{class:'ground'});for(let i=45;i<686;i+=20)this.line(i,y+5,i-7,y+13,{class:'gridline'});}
  scale(x,y,px,meters){this.line(x,y,x+px,y,{stroke:'var(--muted)','stroke-width':2});this.line(x,y-5,x,y+5,{stroke:'var(--muted)','stroke-width':2});this.line(x+px,y-5,x+px,y+5,{stroke:'var(--muted)','stroke-width':2});this.text(x+px/2,y+24,`${meters} m`,{'text-anchor':'middle',class:'tiny'});}
}
export function niceScale(pxPerM){ const target=90/pxPerM;const pow=10**Math.floor(Math.log10(target));return [1,2,5,10].map(v=>v*pow).reduce((a,b)=>Math.abs(b-target)<Math.abs(a-target)?b:a); }
export function scaleBar(s,pxPerM,x=45,y=305){const m=niceScale(pxPerM);s.scale(x,y,m*pxPerM,Number(m.toPrecision(4)));}
