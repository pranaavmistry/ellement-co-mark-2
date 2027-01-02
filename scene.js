/* The product page's stage: one full-screen picture at a time. The shade's name is painted on the set, behind the bottle, and a wave of polish carries one picture into the next. */
import {s2l,tone,world,lightness,hom,drawPrint} from './photo.js';
const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}';
const U=i=>`uniform sampler2D T${i},M${i},N${i},W${i};uniform vec4 crop${i},fx${i};uniform vec3 C${i},B${i},I${i},Q${i},off${i};uniform mat3 H${i};`;
const SHOT=i=>`vec3 shot${i}(vec2 v){vec2 u=crop${i}.xy+v*crop${i}.zw;vec3 c=lin(texture2D(T${i},u).rgb);float o=smoothstep(.08,.92,texture2D(M${i},u).r);
float w=max(0.,(c.r-max(c.g,c.b)*1.02)/.60);vec3 rest=max(c-w*vec3(.62,.012,.02),0.),P=C${i};rest=max(rest-.022*smoothstep(.10,.32,w),0.);rest+=o*pow(max(rest.g,0.),1.6)*.9;
if(fx${i}.y>0.){vec2 g=floor(u*vec2(900.,700.));float n=h2(g+fx${i}.z),n2=h2(floor(g*.5)+fx${i}.z+7.);if(fx${i}.y<1.5)P*=.84+.34*n;else P=mix(P*(.70+.45*n2),P*1.6+.28,step(.80,n));}
float nm=texture2D(W${i},v+off${i}.xy).r*off${i}.z*(1.-o)*(1.-clamp(w*2.,0.,1.));vec3 S=mix(B${i},Q${i},nm);
vec3 t=mix(S/.50,mix(vec3(1.),B${i}/.50,.28),o),q=rest*t+P*w*fx${i}.w*1.1;
vec3 k=H${i}*vec3(u,1.);vec2 l=k.xy/k.z;if(fx${i}.x>0.&&l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)q=mix(q,I${i}*(.35+w),texture2D(N${i},l).r*.93);return q;}`;
const FS=`precision highp float;varying vec2 v;${U(0)}${U(1)}uniform float r,asp,time;uniform vec2 from;
vec3 lin(vec3 c){return pow((c+.055)/1.055,vec3(2.4));}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 grade(vec3 c){/* more contrast and colour, same hue: brightness is curved, then every channel follows it */float l=max(dot(c,vec3(.30,.59,.11)),.004),k=clamp((l-.050)/.90,0.,1.);k=mix(k,k*k*(3.-2.*k),.30);c*=mix(k/l,1.,smoothstep(.30,.06,l)*smoothstep(.06,.22,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))*.75);l=dot(c,vec3(.30,.59,.11));return clamp(mix(vec3(l),c,1.16),0.,1.);}
${SHOT(0)}${SHOT(1)}
void main(){vec3 q;if(r<=0.)q=shot0(v);else if(r>=1.)q=shot1(v);else{vec2 d=(v-from)*vec2(asp,1.);float a=atan(d.y,d.x),far=length(vec2(max(from.x,1.-from.x)*asp,max(from.y,1.-from.y)))+.25;
float wob=.055*sin(a*3.+1.3+r*2.)+.035*sin(a*5.-2.1)+.018*sin(a*9.+.7+r*5.);float R=r*far,e=R*(1.+wob*min(1.,2.2*(1.-r)+.3))-length(d),wd=.030+.055*r*(1.-r)*4.;
if(e>wd)q=shot1(v);else if(e>0.){float s=e/wd*2.-1.,h=sqrt(max(0.,1.-s*s));vec2 n2=normalize(d+1e-5)*-s;vec3 n=normalize(vec3(n2*.95,h+.12));float L=max(0.,dot(n,normalize(vec3(-.45,-.65,.62)))),sp=pow(max(0.,dot(reflect(vec3(0.,0.,-1.),n),normalize(vec3(-.5,-.7,.5)))),26.);q=C1*(.42+.95*L)+vec3(.85)*sp+.035*(1.-h);}
else{q=shot0(v);q*=1.-.38*exp(e*26.);}}
q=max(q,0.);q=mix(q,1.-exp(-q*1.25),smoothstep(.55,1.2,max(q.r,max(q.g,q.b))));gl_FragColor=vec4(grade(mix(12.92*q,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q))),1.);}`;

export default async(cv,meta)=>{
 const gl=cv.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});if(!gl)throw'no webgl';
 const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(pr,o)}
 gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer(),at=gl.getAttribLocation(pr,'a');gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
 const L=new Proxy({},{get:(o,k)=>o[k]??=gl.getUniformLocation(pr,k)});[0,1].forEach(i=>['T','M','N','W'].forEach((k,j)=>gl.uniform1i(L[k+i],i*4+j)));
 const mk=mip=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 const put=(t,src,mip)=>{gl.activeTexture(gl.TEXTURE8);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(mip)gl.generateMipmap(gl.TEXTURE_2D)};
 const pics={},bmp=async u=>createImageBitmap(await(await fetch(u)).blob()),load=n=>pics[n]??=(async()=>{const[a,m]=await Promise.all([bmp(`new/${n}.webp`),bmp(`new/${n}_m.webp`)]),t=mk(1),k=mk(0);put(t,a,1);put(k,m);return pics[n]={t,k,w:a.width,h:a.height,ok:1}})();
 const file=n=>{const r=cv.width/cv.height;return r>1.12&&meta[n+'f']?n+'f':r>.82&&meta[n+'w']?n+'w':n};
 /* names and prints are drawn once per shade and size */
 const memo=new Map(),keep=(k,f)=>{if(!memo.has(k)){if(memo.size>24){const[o,t]=memo.entries().next().value;gl.deleteTexture(t);memo.delete(o)}memo.set(k,f())}return memo.get(k)};
 const lc=document.createElement('canvas'),nc=document.createElement('canvas'),blank=mk(0);put(blank,new ImageData(1,1));
 const print=(s,gel)=>keep('p'+s.n+gel,()=>{drawPrint(lc,s,gel);const t=mk(1);put(t,lc,1);return t});
 const name=s=>{const tall=cv.width/cv.height<=1.12;return keep('n'+s.n+cv.width+'x'+cv.height,()=>{const k=Math.min(1,1500/Math.max(cv.width,cv.height)),W=nc.width=Math.round(cv.width*k),H=nc.height=Math.round(cv.height*k),g=nc.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';
  if(!tall){/* wide screens: the name opens around the bottle, so no letter is lost behind it */const br=cv.width/cv.height,ca=Math.min(1,br/1.9)/1.035,at=x=>(x-(.5-ca/2))/ca,t=s.n,L0=W*.035,L1=W*(at(.425)-.002),R0=W*(at(.562)+.012),R1=W*.905;g.font='400 100px "Red Rose",Figtree,sans-serif';if('letterSpacing'in g)g.letterSpacing='-2px';const m=x=>g.measureText(x).width,sp=[...t].map((c,i)=>c===' '?i:-1).filter(i=>i>0),cut=(sp.length?sp:[...t].map((_,i)=>i).slice(1)).map(i=>{const a=t.slice(0,i).trim(),b=t.slice(i).trim();return{a,b,f:Math.min((L1-L0)/m(a),(R1-R0)/m(b))*100}}).sort((a,b)=>b.f-a.f)[0];
   const f=Math.min(cut.f,H*.50);g.font=`400 ${f}px "Red Rose",Figtree,sans-serif`;if('letterSpacing'in g)g.letterSpacing=-f*.02+'px';const y=H*.42+f*.35;g.textAlign='right';g.fillText(cut.a,L1,y);g.textAlign='left';g.fillText(cut.b,R0,y);const x=mk(0);put(x,nc);return x}
  /* phones: the name runs down the set the way it runs down the bottle */
  const wd=s.n.split(' '),BW=tall?H*.66:W*.95,BH=tall?W*.38:H*.66;let best=null;for(let n=1;n<=Math.min(3,wd.length);n++){const ln=[];let i=0;for(let r=n;r>0;r--){const c=Math.ceil((wd.length-i)/r);ln.push(wd.slice(i,i+c).join(' '));i+=c}g.font='400 100px "Red Rose",Figtree,sans-serif';const w=Math.max(...ln.map(t=>g.measureText(t).width)),f=Math.min(BW/w*100,BH/(n*.92));if(!best||f>best.f*1.08)best={f,ln}}
  g.save();if(tall){g.translate(W*.765,H*.46);g.rotate(Math.PI/2)}else g.translate(W/2,H*.46);g.font=`400 ${best.f}px "Red Rose",Figtree,sans-serif`;if('letterSpacing'in g)g.letterSpacing=-best.f*.025+'px';best.ln.forEach((t,i)=>g.fillText(t,0,(i-(best.ln.length-1)/2)*best.f*.92+best.f*.34));g.restore();const t=mk(0);put(t,nc);return t})};
 const ink=s=>{const l=lightness(s.x);return s2l(l<.60?s.x:tone(s.x,.56,.17))};
 const bind=(u,t)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t)};
 const layer=(i,{scene,s,zoom=1,pan=[0,0],named=0,shift=[0,0]})=>{const n=file(scene),p=pics[n],m=meta[n],gel=scene[0]==='g',C=s2l(s.x),ar=p.w/p.h,br=cv.width/cv.height;let cw=1,ch=1;if(br>ar)ch=ar/br;else cw=br/ar;cw/=zoom;ch/=zoom;const cx=Math.min(1-cw,Math.max(0,.5-cw/2+pan[0]*(1-cw))),cy=Math.min(1-ch,Math.max(0,.5-ch/2+pan[1]*(1-ch)));
  bind(i*4,p.t);bind(i*4+1,p.k);bind(i*4+2,m.label?print(s,gel):blank);bind(i*4+3,named?name(s):blank);gl.uniform4f(L['crop'+i],cx,cy,cw,ch);gl.uniform3fv(L['C'+i],C);gl.uniform3fv(L['B'+i],s2l(world(s.x).set));gl.uniform3fv(L['I'+i],lightness(s.x)<.36?[.62,.58,.56]:[.012,.010,.012]);gl.uniform3fv(L['Q'+i],ink(s));gl.uniform3f(L['off'+i],shift[0],shift[1],named);if(m.label)gl.uniformMatrix3fv(L['H'+i],false,hom(m.label));gl.uniform4f(L['fx'+i],m.label?1:0,s.f==='glitter'?2:s.f?1:0,(s.n.length*7)%13,m.gain)};
 return{need:(scenes)=>Promise.all(scenes.map(n=>load(file(n)))),has:n=>!!pics[file(n)]?.ok,
  size(){const d=Math.min(devicePixelRatio||1,innerWidth<701?2:1.5),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(w&&h&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;return true}return false},
  draw({a,b,r=0,from=[.6,.85]}){if(!pics[file(a.scene)]?.ok)return false;if(b&&!pics[file(b.scene)]?.ok){b=null;r=0}gl.viewport(0,0,cv.width,cv.height);layer(0,a);layer(1,b||a);gl.uniform1f(L.r,b?r:0);gl.uniform1f(L.asp,cv.width/cv.height);gl.uniform2f(L.from,...from);gl.drawArrays(gl.TRIANGLES,0,3);return true},
  /* the wall and floor colours at the picture's edge, so the page can carry on from them */
  edge(){const q=new Uint8Array(4),at=(x,y)=>{gl.readPixels(Math.round(cv.width*x),Math.round(cv.height*y),1,1,gl.RGBA,gl.UNSIGNED_BYTE,q);return`rgb(${q[0]},${q[1]},${q[2]})`};return[at(.03,.97),at(.05,.03)]}}};
