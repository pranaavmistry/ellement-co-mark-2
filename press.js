/* Press-ons in two real photos sent by the owner. Each design was wrapped round the curve of the real nail and keeps the real reflections, so here we only lay the finished fingertips back into the photo. */
const SW=1920,SH=1080,I=4,Q=2; /* I: stay clear of the neighbour in the strip. Q: fingertips are kept at twice the photo's size */
/* where each fingertip sits in each photo: index, middle, ring, little finger, thumb */
const B={"b":[[1431,231,1546,392],[1276,138,1377,298],[1156,214,1258,371],[991,388,1086,526],[1641,659,1808,844]],"c":[[1575,376,1722,529],[1497,226,1645,392],[1372,240,1513,394],[1174,300,1277,434],[1547,781,1705,931]]};
const pics={},pic=u=>pics[u]??=(async()=>{const i=new Image;i.src=u;await i.decode();return i})();
const tips=(id,v)=>pic(`press/${id}-${v}.webp`);export const load=id=>tips(id,'b');
export default async cv=>{const g=cv.getContext('2d');await pic('press/photo-b.webp');let view='b',cur=null,old=null,t0=0,v0=-1e5,was=null,run=0;const got={};
 const scene=(v,al,now)=>{const p=got['press/photo-'+v],a=cur&&got[cur+v],o=old&&got[old+v];if(!p||!a)return true;g.globalAlpha=al;g.drawImage(p,0,0,SW,SH);let x=0,on=false;B[v].forEach(([x0,y0,x1,y1],k)=>{const w=x1-x0,h=y1-y0,t=Math.min(1,Math.max(0,(now-t0-[1,2,3,4,0][k]*90)/380)),e=t*t*(3-2*t);if(t<1)on=true;if(o&&t<1){g.globalAlpha=al;g.drawImage(o,Q*(x+I),Q*I,Q*(w-2*I),Q*(h-2*I),x0+I,y0+I,w-2*I,h-2*I)}if(!o||t>0){g.globalAlpha=al*(o?e:1);g.drawImage(a,Q*(x+I),Q*I,Q*(w-2*I),Q*(h-2*I),x0+I,y0+I,w-2*I,h-2*I)}x+=w});g.globalAlpha=1;return on&&!!o};
 const draw=now=>{run=0;const b=cv.clientWidth,e=cv.clientHeight;if(!b||!e||!cur)return;const d=Math.min(devicePixelRatio||1,2,2400/b),w=Math.round(b*d),h=Math.round(e*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.imageSmoothingQuality='high';
  /* wide: the whole scene, hand on the right. Narrow: close in on the hand */
  const wide=b/e>1.25,hand=view==='c'?1400:1380,s=wide?Math.max(w/SW,h/SH):Math.max(h/SH,w/1000),ox=wide?w-SW*s:Math.min(0,Math.max(w-SW*s,w/2-hand*s)),oy=(h-SH*s)*(wide?.5:.35);
  g.setTransform(s,0,0,s,ox,oy);const f=Math.max(0,Math.min(1,(now-v0)/420));let on=f<1;if(was&&f<1)scene(was,1,now);on=scene(view,was?f:1,now)||on;if(on&&(f<1||now-t0<900))ask()},ask=()=>{run||(run=requestAnimationFrame(draw))};
 const need=async(id,v)=>{got['press/photo-'+v]??=await pic(`press/photo-${v}.webp`);if(id)got[id+v]??=await tips(id,v)};
 new ResizeObserver(ask).observe(cv);
 return{async wear(id,calm){await need(id,view);if(this.want!==undefined&&this.want!==id)return;if(id===cur)return;old=calm?null:cur;cur=id;t0=performance.now();ask()},async turn(v,calm){await need(cur,v);if(v===view)return;was=calm?null:view;view=v;old=null;v0=calm?-1e5:performance.now();ask()},get view(){return view},want:undefined}};
