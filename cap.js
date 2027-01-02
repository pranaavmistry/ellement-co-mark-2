/* Add to cart: the cap comes off the bottle button, its brush paints the cart in the product's colour, the product lands on the paint, the cap goes back on. */
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t,back=t=>1+2.2*(t-1)**3+1.2*(t-1)**2;
const shift=(h,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16);return Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')}).join('');
const rnd=s=>{const x=Math.sin(s*127.1+3.7)*43758.5;return x-Math.floor(x)};
/* a brush mark: each row is a bundle of bristles with its own colour and ragged ends. p runs 0 to 1 over all rows */
const swash=(cv,cols,p,m)=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 const g=cv.getContext('2d'),R=cols.length,rh=h/(R+.06),N=Math.max(14,Math.round(rh/1.7));g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.lineCap='round';
 for(let r=0;r<R;r++){const q=cl(p*R-r);if(q<=0)break;const rev=r%2,bw=rh*1.1/N;for(let i=0;i<N;i++){const s=r*99+i,e=Math.abs(i/(N-1)-.5)*2,y=(r+.02)*rh+bw+(i/(N-1))*(rh*1.04-bw*2),a=m*(.2+.8*rnd(s))*(.45+.55*e),b=w-m*(.2+.8*rnd(s+50))*(.45+.55*e),f=rev?b:a,t=rev?a:b,k=rnd(s+20);
  g.lineWidth=bw+1.5;g.strokeStyle=shift(cols[r],k>.9?.10:k<.12?-.035:(k-.5)*.03);g.beginPath();g.moveTo(f,y);g.lineTo(mix(f,t,cl(q*1.04-rnd(s+70)*.04)),y);g.stroke()}
  /* wet shine along the top of the mark */
  const a=m*1.5,z=w-a,f=rev?z:a,t=rev?a:z;if(q>.06){g.strokeStyle='rgba(255,255,255,.34)';g.lineWidth=rh*.07;g.beginPath();g.moveTo(mix(f,t,.03),(r+.25)*rh);g.lineTo(mix(f,t,Math.max(.03,q*.97-.03)),(r+.25)*rh);g.stroke();g.strokeStyle='rgba(255,255,255,.13)';g.lineWidth=rh*.2;g.beginPath();g.moveTo(mix(f,t,.05),(r+.34)*rh);g.lineTo(mix(f,t,Math.max(.05,q*.9-.04)),(r+.34)*rh);g.stroke()}}};
/* two looser marks, drawn along a path: 1 = loops, 2 = scribble */
const route=(k,w,h,p)=>k===1?{x:46+p*(w-92)-Math.sin(p*Math.PI*10)*26,y:h/2-Math.cos(p*Math.PI*10)*(h/2-22)}:{x:24+p*(w-48),y:h/2-Math.sin((p*9+.5)*Math.PI)*(h/2-19)*(1-.12*rnd(Math.floor(p*9)))};
const scrawl=(cv,c,p,k)=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w)return;if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.lineJoin=g.lineCap='round';
 const n=Math.max(2,Math.round(p*230)),W=k===1?30:38,P=[];for(let i=0;i<=n;i++)P.push(route(k,w,h,p*i/n));const line=(o,lw,col)=>{g.lineWidth=lw;g.strokeStyle=col;g.beginPath();P.forEach((q,i)=>g.lineTo(q.x+o*.55,q.y+o*.83));g.stroke()};
 line(0,W*.86,c);for(let i=0;i<9;i++)line((i/8-.5)*W,4.5,shift(c,rnd(i+5)>.7?.08:-.03*rnd(i)));line(-W*.2,2.6,'rgba(255,255,255,.36)')};
/* paint drops that fly, fall and are gone */
const vivid=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),l=.213*c[0]+.715*c[1]+.072*c[2];return'#'+c.map(v=>Math.round(cl((l+(v-l)*1.4)*1.04,0,255)).toString(16).padStart(2,'0')).join('')};
const drops=(()=>{let cv,g,L=[],on=false,last=0;const step=n=>{const dt=Math.min(.034,(n-last)/1000);last=n;g.clearRect(0,0,innerWidth,innerHeight);L=L.filter(d=>(d.t+=dt)<d.life&&d.y<innerHeight+30);for(const d of L){d.vy+=1500*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const v=Math.hypot(d.vx,d.vy),z=1+Math.min(.9,v/900),r=d.r*Math.min(1,(d.life-d.t)*5);g.save();g.translate(d.x,d.y);g.rotate(Math.atan2(d.vy,d.vx));g.fillStyle=d.c;g.beginPath();g.ellipse(0,0,r*z,r/Math.sqrt(z),0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(r*.25,-r*.3,r*.2,0,7);g.fill();g.restore()}
  if(L.length)requestAnimationFrame(step);else{on=false;cv.remove()}};
 return(x,y,c,n,{v=420,a=-Math.PI/2,w=Math.PI,r=6}={})=>{cv??=document.createElement('canvas');if(!on){cv.className='drops';const d=Math.min(1.5,devicePixelRatio||1);cv.width=innerWidth*d;cv.height=innerHeight*d;g=cv.getContext('2d');g.scale(d,d);document.body.append(cv);on=true;last=performance.now();requestAnimationFrame(step)}
  for(let i=0;i<n&&L.length<140;i++){const q=a+(Math.random()-.5)*w,s=v*(.35+.8*Math.random());L.push({x,y,vx:Math.cos(q)*s,vy:Math.sin(q)*s,r:r*(.35+Math.random()),c:vivid(c),t:0,life:.5+Math.random()*.7})}}})();
const spring='cubic-bezier(.3,1.6,.5,1)';let turnNo=0;
export default({calm,on,open})=>{
 const mk=(c,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;return e},bagb=document.getElementById('bagb'),lab=document.createElement('canvas'),card=mk('cc','<canvas></canvas><div class="cp"></div><p role="status"></p>'),cv=card.firstChild,pics=card.children[1],say=card.children[2];
 lab.className='cl';bagb.prepend(lab);card.hidden=true;document.body.append(card);card.onclick=()=>{end();open()};
 let run=null,raf=0,tm=0,colour=null;
 const label=(c,anim)=>{colour=c;bagb.style.color=c?on(c):'';if(!c){lab.hidden=true;return}lab.hidden=false;if(!anim||calm)return swash(lab,[c],1,9);const t0=performance.now();const f=n=>{const t=cl((n-t0)/380);if(colour!==c)return;swash(lab,[c],ease(t),9);if(t<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 const splat=c=>{const b=bagb.getBoundingClientRect();drops(b.left+b.width/2,b.top+b.height/2,c,26,{v:430,w:6.3});bagb.animate([{transform:'scale(1)'},{transform:'scale(1.32,.72)'},{transform:'scale(.86,1.2)'},{transform:'scale(1.08,.94)'},{transform:'none'}],{duration:620,easing:'ease-out'});
  [[.16,17,0],[.62,26,120],[.84,11,60]].forEach(([x,h,w])=>{const d=mk('drip');d.style.cssText=`left:${x*100}%;background:${vivid(c)}`;bagb.prepend(d);d.animate([{height:'0px'},{height:h+'px',offset:.45},{height:h+'px',offset:.7},{height:'0px'}],{duration:1500,delay:200+w,easing:'ease-in-out',fill:'both'}).onfinish=()=>d.remove()})};
 const end=()=>{cancelAnimationFrame(raf);clearTimeout(tm);card.getAnimations().forEach(a=>a.cancel());card.hidden=true;card.style.rotate='';if(run){run.wand?.remove();run.btn?.classList.remove('uncap');const r=run;run=null;r.land();label(r.cols.at(-1))}};
 const fold=()=>{const a=card.getBoundingClientRect(),b=bagb.getBoundingClientRect(),c=run.cols.at(-1),done=()=>{card.hidden=true;run=null;label(c,true)};if(calm)return done();
  const x=b.left+b.width/2-a.left-a.width/2,y=b.top+b.height/2-a.top-a.height/2,k=a.height/a.width,bg=vivid(c);
  card.animate([{transform:'none',borderRadius:'9px',background:'#fff'},{transform:'scale(1.07,.9)',offset:.2},{transform:`translate(0,18px) scale(${.62*k},.62) rotate(-25deg)`,borderRadius:'50%',background:bg,offset:.5},{transform:`translate(${x}px,${y}px) scale(${.2*k},.2) rotate(300deg)`,borderRadius:'50%',background:bg}],{duration:620,easing:'ease-in'}).onfinish=()=>{done();splat(c)};card.classList.add('ball')};
 /* btn: what was tapped. cols: one colour per product. fill: puts the pictures in. text: the line under the paint. landed: updates the count */
 const go=({btn,cols,fill,text,landed})=>{end();const rows=cols.length>1?cols:[cols[0],cols[0],cols[0]];let hit=false;const land=()=>{if(!hit){hit=true;landed()}};
  const kind=cols.length>1?0:turnNo++%3,ink=p=>kind?scrawl(cv,cols[0],p,kind):swash(cv,rows,p,12);run={btn,cols,land};const me=run;card.hidden=false;card.className='cc n'+cols.length;say.textContent='';pics.innerHTML='';
  const show=()=>{fill(pics);say.textContent=text;land();if(!calm)document.getElementById('n').animate([{transform:'none'},{transform:'translateY(-9px) scale(1.5)'},{transform:'none'}],{duration:420,easing:spring})};
  if(calm||!btn){ink(1);show();tm=setTimeout(fold,2600);return}
  scrawl(cv,cols[0],0,2);cv.getContext('2d').clearRect(0,0,999,999);const bb=btn.classList.contains('bb');card.animate([{transform:'translateY(-14px)',opacity:0},{transform:'none',opacity:1}],{duration:260,delay:bb?480:200,fill:'backwards',easing:'ease-out'});
  const cap=bb?btn.querySelector('b'):null,cw=cap?cap.offsetWidth:69,L=cw+62,wand=mk('wand',`<b style="width:${cw}px"><i>${cap?cap.innerHTML:''}</i></b>`);wand.style.cssText=`width:${L}px;--c:${rows[0]}`;document.body.append(wand);run.wand=wand;const num=wand.querySelector('i');
  if(bb){btn.style.setProperty('--cw',cw+'px');btn.classList.add('uncap')}
  /* tip of the brush: x, y, angle, size, how far it is out of the bottle */
  const put=(x,y,a,s,out,o=1)=>{wand.style.transform=`translate(${x-L}px,${y-23}px) rotate(${a}deg) scale(${s})`;wand.style.clipPath=out<L-cw?`inset(-2px ${L-cw-out}px -2px -2px)`:'none';wand.style.opacity=o;num.style.opacity=cl(1-out/46)};
  const home=()=>{const r=btn.getBoundingClientRect();return{x:r.width?r.left+(bb?L:r.width/2):-1,y:r.top+r.height/2}},PULL=68;let last=home();
  const T={a:bb?420:60,b:bb?1060:640};T.c=T.b+(cols.length>1?1200:1050);T.d=T.c+640;T.e=T.d+(bb?300:60);
  const tip=p=>{if(kind){const r=cv.getBoundingClientRect(),q=route(kind,cv.clientWidth,cv.clientHeight,p);return{x:r.left+q.x,y:r.top+q.y,a:-56+Math.sin(p*Math.PI*(kind===1?10:9))*16}}const r=cv.getBoundingClientRect(),n=3,k=Math.min(n-1,Math.floor(p*n)),q=cl(p*n-k),x=k%2?1-q:q,h=r.height/(n+.06),turn=q>.9&&k<n-1?(q-.9)*5:q<.1&&k?-(.1-q)*5:0;return{x:r.left+12+x*(r.width-24),y:r.top+(k+.54+turn)*h,a:mix(-68,-44,x)}};
  const t0=performance.now(),f=now=>{if(run!==me)return;const t=now-t0;let h=home();if(h.x<0)h=null;else last=h;const H=last;
   if(t<T.a){const k=ease(t/T.a),u=t/T.a,o=u<.45?-5*Math.sin(u/.45*Math.PI*.5)+Math.sin(t/16)*1.5:mix(-5,PULL,back(cl((u-.45)/.55)));if(bb&&u>.45&&!me.pop){me.pop=1;drops(H.x-62,H.y,rows[0],16,{v:480,w:2.2})}bb?put(H.x-o,H.y,0,1,o):put(H.x,H.y,-50,.3+.3*k,999,k)}
   else if(t<T.b){const k=ease((t-T.a)/(T.b-T.a)),a=tip(0),x0=bb?H.x-PULL:H.x,cx=(x0+a.x)/2,cy=Math.min(H.y,a.y)+Math.abs(H.y-a.y)*.25,u=1-k;put(u*u*x0+2*u*k*cx+k*k*a.x,u*u*H.y+2*u*k*cy+k*k*a.y,mix(bb?0:-50,a.a+360,k),mix(bb?1:.6,1.35,k)+Math.sin(k*Math.PI)*.35,999);if(Math.random()<.45)drops(u*u*x0+2*u*k*cx+k*k*a.x,u*u*H.y+2*u*k*cy+k*k*a.y,rows[0],1,{v:90,r:5})}
   else if(t<T.c){const p=(t-T.b)/(T.c-T.b),a=tip(p);ink(p);wand.style.setProperty('--c',rows[Math.min(2,Math.floor(p*3))]);put(a.x,a.y,a.a,1.35+Math.sin(p*Math.PI*6)*.06,999);card.style.rotate=(Math.sin(p*Math.PI*3)*2.6).toFixed(2)+'deg';const z=Math.floor(p*(kind?9:3)+.08);if(z!==me.z){me.z=z;if(p>.05)drops(a.x,a.y,rows[Math.min(2,Math.floor(p*3))],kind?5:11,{v:380,w:3.6,r:5})}}
   else{if(!me.shown){me.shown=true;ink(1);card.style.rotate='';show();rows.slice(0,cols.length).forEach((c,i)=>setTimeout(()=>{if(run!==me)return;const q=pics.children[i]?.getBoundingClientRect();if(q)drops(q.left+q.width/2,q.bottom-12,c,18,{v:520,w:2.9});card.animate([{transform:'none'},{transform:'translateY(9px) scale(1.03,.95)'},{transform:'translateY(-4px)'},{transform:'none'}],{duration:380})},250+i*130))}
    if(t<T.d){const k=ease((t-T.c)/(T.d-T.c)),a=tip(1);if(!h)put(a.x,a.y+60*k,a.a,1.35,999,1-k);else put(mix(a.x,bb?H.x-PULL:H.x,k),mix(a.y,H.y,k)+Math.sin(k*Math.PI)*-70,mix(a.a,bb?-360:-50,k),mix(1.35,bb?1:.4,k),999,bb?1:1-k*.7)}
    else if(t<T.e&&h&&bb){const k=back((t-T.d)/(T.e-T.d));put(H.x-PULL*(1-k),H.y,0,1,Math.max(0,PULL*(1-k)))}
    else{wand.remove();btn.classList.remove('uncap');if(h)btn.animate([{transform:'none'},{transform:'scale(1.06,.88)'},{transform:'scale(.97,1.07) rotate(-1.5deg)'},{transform:'rotate(1deg)'},{transform:'none'}],{duration:420,easing:'ease-out'});tm=setTimeout(()=>run===me&&fold(),1300);return}}
   raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
 addEventListener('resize',()=>{if(colour&&!run)swash(lab,[colour],1,9)});
 return{go,label:c=>{if(!run)label(c)},end}};
