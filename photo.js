/* New product pictures. Six studio scenes, recoloured live for any shade, on a set in that shade's own tone. */
export const s2l=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
const l2s=c=>'#'+c.map(v=>{v=Math.min(1,Math.max(0,v));v=v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055;return Math.round(v*255).toString(16).padStart(2,'0')}).join('');
const toLab=([r,g,b])=>{const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);return[.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s]};
const toRgb=([L,a,b])=>{const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]};
export const lightness=h=>toLab(s2l(h))[0];
/* a shade's world: the same hue, as a set, a page and a deep tone */
export const tone=(hex,L,C)=>{const[,a,b]=toLab(s2l(hex)),c=Math.hypot(a,b)||1e-6,k=Math.min(c*.85,C)/c;return l2s(toRgb([L,a*k,b*k]))};
export const world=hex=>{const L=toLab(s2l(hex))[0];return{set:tone(hex,L>.86?.865:.83,.105),page:tone(hex,.965,.016),deep:tone(hex,Math.min(L,.42),.13)}};

const VS='attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D T,M,N;uniform vec4 crop;uniform vec3 C,B,I;uniform mat3 H;uniform float la,fin,seed,gain;
vec3 lin(vec3 c){return pow((c+.055)/1.055,vec3(2.4));}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 grade(vec3 c){/* more contrast and colour, same hue: brightness is curved, then every channel follows it */float l=max(dot(c,vec3(.30,.59,.11)),.004),k=clamp((l-.050)/.90,0.,1.);k=mix(k,k*k*(3.-2.*k),.30);c*=mix(k/l,1.,smoothstep(.30,.06,l)*smoothstep(.06,.22,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)))*.75);l=dot(c,vec3(.30,.59,.11));return clamp(mix(vec3(l),c,1.16),0.,1.);}
void main(){vec2 u=vec2(crop.x+v.x*crop.z,crop.y+(1.-v.y)*crop.w);vec3 c=lin(texture2D(T,u).rgb);float o=texture2D(M,u).r;
float w=max(0.,(c.r-max(c.g,c.b)*1.02)/.60);vec3 rest=max(c-w*vec3(.62,.012,.02),0.);rest=max(rest-.022*smoothstep(.10,.32,w),0.);rest+=o*pow(max(rest.g,0.),1.6)*.9;
vec3 P=C;if(fin>0.){vec2 g=floor(u*vec2(520.,650.));float n=h2(g+seed),n2=h2(floor(g*.5)+seed+7.);if(fin<1.5)P*=.84+.34*n;else{P=mix(P*(.70+.45*n2),P*1.6+.28,step(.80,n));}}
vec3 t=mix(B/.50,vec3(1.)*mix(vec3(1.),B/.50,.28),o);
vec3 q=rest*t+P*w*gain;
vec3 k=H*vec3(u,1.);vec2 l=k.xy/k.z;if(la>0.&&l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.){float a=texture2D(N,l).r;q=mix(q,I*(.35+w),a*.93*la);}
q=max(q,0.);q=mix(q,1.-exp(-q*1.25),smoothstep(.55,1.2,max(q.r,max(q.g,q.b))));gl_FragColor=vec4(grade(mix(12.92*q,1.055*pow(q,vec3(1./2.4))-.055,step(.0031308,q))),1.);}`;
export const hom=q=>{const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=q,a=x1-x2,b=x3-x2,c=x0-x1+x2-x3,d=y1-y2,e=y3-y2,f=y0-y1+y2-y3,D=a*e-b*d,g=(c*e-b*f)/D,h=(a*f-c*d)/D,m=[x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1],[A,B,E,F,G,H,I,J,K]=m,det=A*(G*K-H*J)-B*(F*K-H*I)+E*(F*J-G*I);return new Float32Array([G*K-H*J,-(F*K-H*I),F*J-G*I,-(B*K-E*J),A*K-E*I,-(A*J-B*I),B*H-E*G,-(A*H-E*F),A*G-B*F].map(v=>v/det))};

/* the print: E mark and name down the vegan bottle, name down the sticker on the gel cap */
const em=new Image;em.src='img/e.png';
export const drawPrint=(lc,s,gel)=>{lc.width=512;lc.height=1075;const g=lc.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,512,1075);g.save();g.translate(256,gel?70:60);g.rotate(Math.PI/2);let x0=0;
  if(!gel){const o=document.createElement('canvas');o.width=em.naturalWidth||1;o.height=em.naturalHeight||1;const q=o.getContext('2d');q.drawImage(em,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,o.width,o.height);const w=150,h=w*o.height/o.width;g.drawImage(o,0,-h/2,w,h)}
  g.fillStyle='#fff';g.textBaseline='middle';const W=s.n.toUpperCase().split(' '),ln=s.n.length>(gel?11:14)&&W.length>1?[W.slice(0,Math.ceil(W.length/2)).join(' '),W.slice(Math.ceil(W.length/2)).join(' ')]:[W.join(' ')];let f=gel?190:96;const len=()=>Math.max(...ln.map(x=>g.measureText(x).width)),mx=gel?930:700;do g.font=`400 ${--f}px "Josefin Sans",Figtree,sans-serif`;while(len()>mx);ln.forEach((x,i)=>g.fillText(x,gel?0:960-len(),(i-(ln.length-1)/2)*f*1.1+6));g.restore();};

export default async()=>{
 const meta=await(await fetch('new/scenes.json')).json(),cv=document.createElement('canvas');let gl,L,tex,pr;
 const mk=(n,f)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[['MIN_FILTER',f?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],['MAG_FILTER',gl.LINEAR],['WRAP_S',gl.CLAMP_TO_EDGE],['WRAP_T',gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],v);return t};
 const boot=()=>{gl=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});if(!gl)throw'no webgl';tex={};pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);gl.attachShader(pr,o)}gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);L={};for(const k of['T','M','N','crop','C','B','I','H','la','fin','seed','gain'])L[k]=gl.getUniformLocation(pr,k);gl.uniform1i(L.T,0);gl.uniform1i(L.M,1);gl.uniform1i(L.N,2);lab=mk(2,1);last=''};
 let lab,last='';cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{pics={};boot()});
 boot();
 await em.decode().catch(()=>{});await document.fonts?.load('400 60px "Josefin Sans"').catch(()=>{});
 let pics={};const bmp=async u=>createImageBitmap(await(await fetch(u)).blob());
 const load=n=>pics[n]??=(async()=>{const[a,m]=await Promise.all([bmp(`new/${n}.webp`),bmp(`new/${n}_m.webp`)]),t=mk(0,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,a);gl.generateMipmap(gl.TEXTURE_2D);const k=mk(1,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);return{t,k,w:a.width,h:a.height}})();
 const lc=document.createElement('canvas');const print=(s,gel)=>{const k=s.n+gel;if(k===last)return;last=k;drawPrint(lc,s,gel);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,lab);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,lc);gl.generateMipmap(gl.TEXTURE_2D)};
 let line=Promise.resolve();
 const api={world,scenes:meta,
  /* draw one picture into a canvas on the page. focus: [x,y] to keep in view, zoom: 1 = fit to cover */
  paint(to,scene,s,{focus=[.5,.5],zoom=1,set,foot,min=0}={}){return line=line.then(async()=>{const r=to.getBoundingClientRect(),w=to.clientWidth||r.width,h=to.clientHeight||r.height;if(!w||!h)return false;if(w>h*.98&&meta[scene+'w'])scene+='w';const p=await load(scene);const d=Math.min(devicePixelRatio||1,2),W=Math.min(1600,Math.round(w*d)),H=Math.round(W*h/w);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
   const ar=p.w/p.h,br=W/H;let cw=1,ch=1;if(br>ar)ch=ar/br;else cw=br/ar;cw/=zoom;ch/=zoom;if(foot&&br<ar){/* keep the whole width and let the floor run on below */cw=1;ch=ar/br}if(ch<min){cw*=min/ch;ch=min}const cx=cw>1?(1-cw)*focus[0]:Math.min(1-cw,Math.max(0,focus[0]-cw/2)),cy=ch>1?0:Math.min(1-ch,Math.max(0,focus[1]-ch/2)),gel=scene[0]==='g',m=meta[scene],Cl=s2l(s.x),dark=toLab(Cl)[0]<.36;
   if(m.label)print(s,gel);gl.viewport(0,0,W,H);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,p.k);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,lab);
   gl.uniform4f(L.crop,cx,cy,cw,ch);gl.uniform3fv(L.C,Cl);gl.uniform3fv(L.B,s2l(set||world(s.x).set));gl.uniform3fv(L.I,dark?[.62,.58,.56]:[.012,.010,.012]);gl.uniform1f(L.la,m.label?1:0);if(m.label)gl.uniformMatrix3fv(L.H,false,hom(m.label));gl.uniform1f(L.fin,s.f==='glitter'?2:s.f?1:0);gl.uniform1f(L.gain,m.gain);gl.uniform1f(L.seed,(s.n.length*7)%13);gl.drawArrays(gl.TRIANGLES,0,3);
   if(to.width!==W||to.height!==H){to.width=W;to.height=H}to.getContext('2d').drawImage(cv,0,0);return true}).catch(e=>{console.warn('picture failed',scene,e);return false})}};
 return api};
