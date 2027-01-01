// ===== Blocky 3D engine (WebGL2) =====
const W=1080,H=1920;
const glc=document.createElement('canvas'); glc.width=W; glc.height=H;
const gl=glc.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true});
const out=document.getElementById('c'); out.width=W; out.height=H; const ctx=out.getContext('2d');

// ---- math (column-major) ----
const M4={
 I(){return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];},
 mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;},
 T(x,y,z){return [1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1];},
 S(x,y,z){return [x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1];},
 Rx(a){const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1];},
 Ry(a){const c=Math.cos(a),s=Math.sin(a);return [c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1];},
 Rz(a){const c=Math.cos(a),s=Math.sin(a);return [c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1];},
 persp(f,a,n,fa){const t=1/Math.tan(f/2);return [t/a,0,0,0, 0,t,0,0, 0,0,(fa+n)/(n-fa),-1, 0,0,2*fa*n/(n-fa),0];},
 ortho(l,r,b,t,n,f){return [2/(r-l),0,0,0, 0,2/(t-b),0,0, 0,0,-2/(f-n),0, -(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1];},
 look(e,c,u){let z=norm(sub(e,c)),x=norm(cross(u,z)),y=cross(z,x);return [x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,e),-dot(y,e),-dot(z,e),1];}
};
function sub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function norm(a){const l=Math.hypot(...a);return [a[0]/l,a[1]/l,a[2]/l];}
function mix(a,b,t){return a+(b-a)*t;}
function mixv(a,b,t){return a.map((v,i)=>v+(b[i]-v)*t);}
function cl(x,a=0,b=1){return Math.max(a,Math.min(b,x));}
function ease(t){t=cl(t);return t*t*(3-2*t);}
function hex(h){const n=parseInt(h.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];}

// ---- cube mesh ----
const P=[],N=[],U=[];
const faces=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]];
for(const n of faces){const a=n[0]?[0,1,0]:[1,0,0]; let b=cross(n,a); let ax=n[1]?[1,0,0]:(n[0]?[0,0,-n[0]]:[n[2],0,0]); let ay=n[1]?[0,0,-n[1]]:[0,1,0];
 const cs=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
 for(const [u,v] of cs){P.push(n[0]*.5+ax[0]*u*.5+ay[0]*v*.5, n[1]*.5+ax[1]*u*.5+ay[1]*v*.5, n[2]*.5+ax[2]*u*.5+ay[2]*v*.5); N.push(...n); U.push((u+1)/2,1-(v+1)/2);} }
// ---- rounded box mesh (personaggi tondi) ----
const RC0=P.length/3;{const gs=[-1,-0.88,-0.7,-0.45,0,0.45,0.7,0.88,1];const r=0.26;
 for(const n of faces){let ax=n[1]?[1,0,0]:(n[0]?[0,0,-n[0]]:[n[2],0,0]); let ay=n[1]?[0,0,-n[1]]:[0,1,0];
  const V=(u,v)=>{const q=[0,1,2].map(i=>n[i]*.5+ax[i]*u*.5+ay[i]*v*.5);const c=q.map(x=>Math.max(-(0.5-r),Math.min(0.5-r,x)));let d=q.map((x,i)=>x-c[i]);let L=Math.hypot(...d);const nn=L>1e-6?d.map(x=>x/L):n;return [c.map((x,i)=>x+nn[i]*r),nn,[(u+1)/2,1-(v+1)/2]];};
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const u0=gs[i],u1=gs[i+1],v0=gs[j],v1=gs[j+1];for(const [u,v] of [[u0,v0],[u1,v0],[u1,v1],[u0,v0],[u1,v1],[u0,v1]]){const [pp,nn,uv]=V(u,v);P.push(...pp);N.push(...nn);U.push(...uv);}}}}
const RCN=P.length/3-RC0;let RND=0,SO=0;
function buf(data,loc,sz){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,sz,gl.FLOAT,false,0,0);}
const vao=gl.createVertexArray();gl.bindVertexArray(vao);buf(P,0,3);buf(N,1,3);buf(U,2,2);

function prog(vs,fs){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(sh);gl.attachShader(p,sh);}
 gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.bindAttribLocation(p,2,'aU');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);
 const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const nm=gl.getActiveUniform(p,i).name;u[nm]=gl.getUniformLocation(p,nm);}return {p,u};}
const VS=`#version 300 es
in vec3 aP;in vec3 aN;in vec2 aU;uniform mat4 uM,uVP,uL;uniform vec3 uS;
out vec3 vW,vN,vLN,vLP;out vec2 vU;out vec4 vSh;
void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=normalize(mat3(uM)*(aN/uS));vLN=aN;vLP=aP;vU=aU;vSh=uL*w;gl_Position=uVP*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vW,vN,vLN,vLP;in vec2 vU;in vec4 vSh;uniform vec3 uC,uS,uSun,uC2;uniform int uTexOn,uPat,uRd;uniform sampler2D uTex;uniform sampler2DShadow uSM;uniform float uEm,uEdge,uAmb,uSunI,uGr,uDs;uniform vec3 uSunC;uniform mat4 uM;
out vec4 o;
void main(){vec3 c=uC;
 if(uPat==1){vec2 g=floor(vW.xz/uC2.x);if(mod(g.x+g.y,2.)>.5)c=vec3(uC2.y,uC2.z,1.)*0.+c*0.78+vec3(.0,.05,.12);}
 if(uPat==2){float s=fract(vW.x/0.55);float k=floor(vW.x/0.55);c*=0.9+0.1*fract(sin(k*12.9)*437.5);if(s<.04)c*=.8;}
 if(uPat==3){float s=fract(vW.y/0.42);if(s<.12)c*=.86;}
 if(uPat==4){vec2 g=fract(vW.xy/vec2(0.6));if(g.x<.05||g.y<.05)c*=.88;}
 if(uPat==5){vec2 g=vW.xz/vec2(0.55,0.4);float ro=floor(g.y);g.x+=ro*0.5;vec2 id=floor(g),f=fract(g);c*=0.8+0.25*fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);if(f.x<.07||f.y<.09)c*=.55;}
 if(uPat==6){vec2 g=vec2(vW.x+vW.z,vW.y)/vec2(0.5,0.22);float ro=floor(g.y);g.x+=ro*0.5;vec2 id=floor(g),f=fract(g);c*=0.86+0.16*fract(sin(dot(id,vec2(12.9,78.2)))*43758.5);if(f.x<.05||f.y<.1)c*=.7;}
 if(uTexOn==1&&vLN.z>.5){vec4 t=texture(uTex,vU);c=mix(c,t.rgb,t.a);}
 vec3 a=abs(vLN);vec2 q;vec2 sz;if(a.z>.5){q=vLP.xy;sz=uS.xy;}else if(a.x>.5){q=vLP.zy;sz=uS.zy;}else{q=vLP.xz;sz=uS.xz;}
 vec2 d=(0.5-abs(q))*sz;float e=min(d.x,d.y);float edge=smoothstep(0.,uEdge,e);
 vec3 ax,ay;if(a.z>.5){ax=vec3(1,0,0);ay=vec3(0,1,0);}else if(a.x>.5){ax=vec3(0,0,1);ay=vec3(0,1,0);}else{ax=vec3(1,0,0);ay=vec3(0,0,1);}
 float R=min(0.11,0.28*min(sz.x,sz.y));vec3 ln=vLN;if(d.x<R)ln+=ax*sign(q.x)*pow(1.-d.x/R,1.5)*1.2;if(d.y<R)ln+=ay*sign(q.y)*pow(1.-d.y/R,1.5)*1.2;
 vec3 n=normalize(mat3(uM)*(normalize(ln)/uS));if(uRd==1){n=normalize(vN);edge=1.;}vec3 sp=vSh.xyz/vSh.w*.5+.5;float sh=1.;
 if(sp.x>0.&&sp.x<1.&&sp.y>0.&&sp.y<1.){sh=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)sh+=texture(uSM,vec3(sp.xy+vec2(i,j)*1.6/2048.,sp.z-0.0012));sh/=9.;}
 vec3 cl=pow(c,vec3(2.2));float nd=max(dot(n,uSun),0.);
 vec3 skyA=vec3(0.34,0.42,0.58),gndA=vec3(0.30,0.25,0.20);vec3 amb=mix(gndA,skyA,n.y*.5+.5)*uAmb;
 float ao=abs(n.y)<0.5?mix(0.45,1.,smoothstep(0.,1.4,vW.y)):1.;ao*=(0.78+0.22*edge);
 vec3 sunC=uSunC*uSunI;
 vec3 col=cl*(amb*ao+sunC*nd*sh)+vec3(0.02,0.03,0.05)*pow(1.-max(dot(n,normalize(vec3(0.,0.3,1.))),0.),3.);
 col=(col*(2.51*col+0.03))/(col*(2.43*col+0.59)+0.14);col=pow(clamp(col,0.,1.),vec3(1./2.2));
 float L=dot(col,vec3(.2126,.7152,.0722));col+=(vec3(-0.03,0.01,0.045)*(1.-L)*(1.-L)+vec3(0.05,0.015,-0.04)*L*L)*uGr;
 col=mix(col,col*col*(3.-2.*col),0.25*uGr);col=mix(vec3(L),col,0.9-uDs);
 col=mix(col,c,uEm);o=vec4(col,1.);}`;
const SVS=`#version 300 es
in vec3 aP;uniform mat4 uM,uL;void main(){gl_Position=uL*uM*vec4(aP,1.);}`;
const SFS=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1);}`;
const SKVS=`#version 300 es
in vec3 aP;out float y;void main(){y=aP.y+.5;gl_Position=vec4(aP.xy*2.,0.999,1.);}`;
const SKFS=`#version 300 es
precision mediump float;in float y;uniform vec3 uA,uB;out vec4 o;void main(){o=vec4(mix(uB,uA,pow(y,0.8)),1.);}`;
const PR=prog(VS,FS),PS=prog(SVS,SFS),PK=prog(SKVS,SKFS);
// shadow map
const SMS=2048;const smT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,smT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT32F,SMS,SMS);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const smF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,smT,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);

// textures
const texCache={};
function canvasTex(key,w,h,fn){if(texCache[key])return texCache[key];const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);texCache[key]=t;return t;}

// ---- draw list ----
let DL=[];
function box(M,sx,sy,sz,col,o={}){DL.push({M:M4.mul(M,M4.S(sx,sy,sz)),S:[sx,sy,sz],C:typeof col==='string'?hex(col):col,tex:o.tex||null,pat:o.pat||0,C2:o.C2||[1,0,0],em:o.em||0,edge:o.edge??0.05,ns:o.ns,rd:o.rd??RND,so:o.so??SO});}
// box at position (center) with optional rotation
function B(x,y,z,sx,sy,sz,col,o={}){let M=M4.T(x,y,z);if(o.ry)M=M4.mul(M,M4.Ry(o.ry));if(o.rz)M=M4.mul(M,M4.Rz(o.rz));if(o.rx)M=M4.mul(M,M4.Rx(o.rx));box(o.P?M4.mul(o.P,M):M,sx,sy,sz,col,o);}

function render(cam,sky,sunTarget){
 const asp=W/H;window.lastCam=cam;const V=M4.look(cam.p,cam.l,[0,1,0]);const Pm=M4.persp(cam.fov||0.9,asp,0.05,400);const VP=M4.mul(Pm,V);window.lastVP=VP;
 const sun=norm(cam.sun||[-0.62,0.62,0.48]);const st=sunTarget||cam.l;const R=cam.sr||22;
 const LV=M4.look([st[0]+sun[0]*60,st[1]+sun[1]*60,st[2]+sun[2]*60],st,[0,1,0]);const L=M4.mul(M4.ortho(-R,R,-R,R,1,140),LV);
 gl.bindVertexArray(vao);gl.enable(gl.DEPTH_TEST);
 // shadow pass
 gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,SMS,SMS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PS.p);gl.uniformMatrix4fv(PS.u.uL,false,L);
 gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);
 for(const d of DL){if(d.ns)continue;gl.uniformMatrix4fv(PS.u.uM,false,d.M);if(d.rd)gl.drawArrays(gl.TRIANGLES,RC0,RCN);else gl.drawArrays(gl.TRIANGLES,0,36);}
 gl.disable(gl.POLYGON_OFFSET_FILL);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);gl.useProgram(PK.p);gl.uniform3fv(PK.u.uA,hex(sky?sky[0]:'#4d7bb0'));gl.uniform3fv(PK.u.uB,hex(sky?sky[1]:'#e9c9a0'));gl.drawArrays(gl.TRIANGLES,0,6);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(PR.p);gl.uniformMatrix4fv(PR.u.uVP,false,VP);gl.uniformMatrix4fv(PR.u.uL,false,L);gl.uniform3fv(PR.u.uSun,sun);gl.uniform1f(PR.u.uAmb,cam.amb??1.0);gl.uniform1f(PR.u.uSunI,cam.sunI??1.25);gl.uniform1f(PR.u.uGr,cam.grade??1.0);gl.uniform1f(PR.u.uDs,cam.desat??0);gl.uniform3fv(PR.u.uSunC,cam.sunC||[1.0,0.84,0.66]);
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,smT);gl.uniform1i(PR.u.uSM,1);gl.uniform1i(PR.u.uTex,0);gl.activeTexture(gl.TEXTURE0);if(!window.DUMMYT){window.DUMMYT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,DUMMYT);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));}gl.bindTexture(gl.TEXTURE_2D,DUMMYT);
 for(const d of DL){if(d.so)continue;gl.uniformMatrix4fv(PR.u.uM,false,d.M);gl.uniform3fv(PR.u.uS,d.S);gl.uniform3fv(PR.u.uC,d.C);gl.uniform3fv(PR.u.uC2,d.C2);gl.uniform1i(PR.u.uPat,d.pat);gl.uniform1f(PR.u.uEm,d.em);gl.uniform1f(PR.u.uEdge,d.edge);
  if(d.tex){gl.bindTexture(gl.TEXTURE_2D,d.tex);gl.uniform1i(PR.u.uTexOn,1);}else{gl.bindTexture(gl.TEXTURE_2D,DUMMYT);gl.uniform1i(PR.u.uTexOn,0);}
  gl.uniform1i(PR.u.uRd,d.rd?1:0);if(d.rd)gl.drawArrays(gl.TRIANGLES,RC0,RCN);else gl.drawArrays(gl.TRIANGLES,0,36);}
}

// ---- faces ----
function faceTex(f){const key=JSON.stringify(f);return canvasTex(key,256,256,(c,w,h)=>{
 const e=f.e||'neutral',m=f.m||'smile',eye=f.eye||'#3a8ee8';c.lineCap='round';c.lineJoin='round';
 // blush
 if(f.blush!==false){c.fillStyle='rgba(255,120,130,0.45)';for(const x of [62,194]){c.beginPath();c.ellipse(x,160,22,12,0,0,7);c.fill();}}
 if(f.freck){c.fillStyle='rgba(170,90,50,.6)';for(const [x,y] of [[52,150],[62,142],[70,152],[186,150],[196,142],[204,152]]){c.beginPath();c.arc(x,y,2.5,0,7);c.fill();}}
 const ex=[86,170],ey=110;
 c.strokeStyle='#2a1a12';c.fillStyle='#2a1a12';
 if(e==='happy'){c.lineWidth=9;for(const x of ex){c.beginPath();c.arc(x,ey+10,22,Math.PI*1.1,Math.PI*1.9);c.stroke();}}
 else{const op={neutral:1,shock:1.25,smug:0.5,sus:0.38,sad:0.9,awk:1}[e]||1;
  for(const x of ex){c.fillStyle='#fff';c.beginPath();c.ellipse(x,ey,26,30*op,0,0,7);c.fill();c.lineWidth=5;c.strokeStyle='#2a1a12';c.stroke();
   c.save();c.beginPath();c.ellipse(x,ey,24,28*op,0,0,7);c.clip();const ir=e==='shock'?14:18;c.fillStyle=eye;c.beginPath();c.arc(x+(f.look||0),ey+3,ir,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x+(f.look||0),ey+3,ir*0.5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+(f.look||0)-6,ey-4,5,0,7);c.fill();
   if(e==='smug'||e==='sus'){c.fillStyle=f.skin||'#f3d3b0';c.fillRect(x-30,ey-40,60,40*(e==='sus'?1.05:1)-4);c.lineWidth=6;c.beginPath();c.moveTo(x-26,ey-2);c.lineTo(x+26,ey-2);c.stroke();}
   c.restore();}
  c.lineWidth=7;c.strokeStyle='#3a2414';
  if(e==='sus'){c.beginPath();c.moveTo(60,72);c.lineTo(110,86);c.moveTo(196,72);c.lineTo(146,86);c.stroke();}
  if(e==='shock'){c.beginPath();c.arc(86,64,20,Math.PI*1.15,Math.PI*1.85);c.moveTo(150,58);c.arc(170,64,20,Math.PI*1.15,Math.PI*1.85);c.stroke();}
  if(e==='sad'){c.beginPath();c.moveTo(64,80);c.lineTo(104,70);c.moveTo(192,80);c.lineTo(152,70);c.stroke();}
 }
 if(f.glasses){c.strokeStyle='#222';c.lineWidth=6;for(const x of ex){c.beginPath();c.arc(x,ey,34,0,7);c.stroke();}c.beginPath();c.moveTo(120,ey);c.lineTo(136,ey);c.stroke();}
 if(f.stache){c.fillStyle=f.stache;c.beginPath();c.ellipse(108,178,30,12,0.2,0,7);c.ellipse(148,178,30,12,-0.2,0,7);c.fill();}
 // mouth
 c.strokeStyle='#3a1a10';c.lineWidth=7;const my=f.stache?200:188;
 if(m==='smile'){c.beginPath();c.arc(128,my-24,34,0.25*Math.PI,0.75*Math.PI);c.stroke();}
 else if(m==='grin'){c.fillStyle='#5a1a1a';c.beginPath();c.moveTo(84,my-10);c.quadraticCurveTo(128,my+50,172,my-10);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(100,my-8,56,12);if(f.gap){c.fillStyle='#5a1a1a';c.fillRect(124,my-8,8,12);}}
 else if(m==='open'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my,22,18,0,0,7);c.fill();c.stroke();c.fillStyle='#e46';c.beginPath();c.ellipse(128,my+9,12,6,0,0,7);c.fill();}
 else if(m==='yawn'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my-6,30,40,0,0,7);c.fill();c.stroke();c.fillStyle='#e46';c.beginPath();c.ellipse(128,my+18,16,10,0,0,7);c.fill();}
 else if(m==='o'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my,12,16,0,0,7);c.fill();c.stroke();}
 else if(m==='flat'){c.beginPath();c.moveTo(104,my);c.lineTo(152,my);c.stroke();}
 else if(m==='smirk'){c.beginPath();c.moveTo(100,my+2);c.quadraticCurveTo(140,my+10,160,my-12);c.stroke();}
 else if(m==='teeth'){c.fillStyle='#fff';c.beginPath();c.roundRect(88,my-16,80,32,10);c.fill();c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(88,my);c.lineTo(168,my);for(let x=104;x<168;x+=16){c.moveTo(x,my-16);c.lineTo(x,my+16);}c.stroke();}
 else if(m==='sad'){c.beginPath();c.arc(128,my+26,30,1.2*Math.PI,1.8*Math.PI);c.stroke();}
 if(f.sweat){c.fillStyle='#7cc8ff';c.beginPath();c.moveTo(218,40);c.quadraticCurveTo(236,78,218,86);c.quadraticCurveTo(200,78,218,40);c.fill();}
});}

// ---- character ----
// c:{x,y,z,ry,sc,skin,shirt,pants,shoes,hair,hairStyle,eye,face(t)->{e,m},pose(t)->{la,ra,ll,rl,lz,rz,hy,hx,bob},extra}
function character(c,t){const _r=RND;RND=1;character0(c,t);RND=_r;}
function character0(c,t){
 const po=c.pose?c.pose(t):{};const sc=c.sc||1;
 let R=M4.mul(M4.T(c.x,(c.y||0)+(po.bob||0)*sc,c.z),M4.mul(M4.Ry(c.ry||0),M4.mul(M4.Rx(c.rx||0),M4.S(sc,sc,sc))));
 const skin=c.skin||'#f3d3b0';
 // legs
 for(const [sx,a] of [[-1,po.ll||0],[1,po.rl||0]]){const L=M4.mul(R,M4.mul(M4.T(0.21*sx,0.9,0),M4.Rx(a)));
  box(M4.mul(L,M4.T(0,-0.38,0)),0.41,0.76,0.46,c.pants||'#2c4a8a');box(M4.mul(L,M4.T(0,-0.83,0.02)),0.42,0.14,0.5,c.shoes||'#f4f4f4');}
 // torso
 const Tm=M4.mul(R,M4.T(0,1.32,0));box(Tm,0.86,0.86,0.46,c.shirt||'#d33');
 if(c.stripe)box(M4.mul(Tm,M4.T(0,-0.05,0)),0.87,0.14,0.47,c.stripe);
 if(c.tie)box(M4.mul(Tm,M4.T(0,0.05,0.235)),0.12,0.62,0.02,c.tie);
 if(c.collar)box(M4.mul(Tm,M4.T(0,0.38,0.235)),0.36,0.12,0.02,c.collar);
 if(c.sash)box(M4.mul(Tm,M4.mul(M4.T(0,0,0)," ".length?M4.Rz(0.75):M4.I())),1.2,0.16,0.5,c.sash);
 if(c.apron)box(M4.mul(Tm,M4.T(0,-0.2,0.235)),0.5,0.46,0.02,c.apron);
 // arms
 for(const [sx,a,z] of [[-1,po.la||0,po.lz||0],[1,po.ra||0,po.rz||0]]){const A=M4.mul(R,M4.mul(M4.T(0.64*sx,1.7,0),M4.mul(M4.Rz(z*sx),M4.Rx(a))));
  box(M4.mul(A,M4.T(0,-0.3,0)),0.4,0.62,0.44,c.sleeve||c.shirt||'#d33');box(M4.mul(A,M4.T(0,-0.73,0)),0.38,0.26,0.42,skin);}
 // head
 const Hm=M4.mul(R,M4.mul(M4.T(0,1.76,0),M4.mul(M4.Ry(po.hy||0),M4.mul(M4.Rx(po.hx||0),M4.Rz(po.hz||0)))));
 const hs=c.headS||1.38;const Hc=M4.mul(Hm,M4.mul(M4.T(0,0.32*hs,0),M4.S(hs,hs,hs)));
 const f=Object.assign({skin},c.faceBase||{},c.face?c.face(t):{});f.eye=f.eye||c.eye;
 box(Hc,0.64,0.62,0.6,skin,{tex:faceTex(f),edge:0.07});
 hair(c,Hc,t);
 if(c.extra)c.extra(R,Hc,t);
}
function hair(c,Hc,t){const h=c.hair||'#222';const s=c.hairStyle||'mop';const hb=(x,y,z,a,b,d,o={})=>{let M=M4.mul(Hc,M4.T(x,y,z));if(o.rz)M=M4.mul(M,M4.Rz(o.rz));if(o.rx)M=M4.mul(M,M4.Rx(o.rx));box(M,a,b,d,o.col||h,{edge:0.05});};
 if(s==='mop'){hb(0,0.3,-0.02,0.72,0.2,0.68);hb(0,0.05,-0.3,0.72,0.62,0.12);hb(-0.34,0.08,0,0.1,0.5,0.62);hb(0.34,0.08,0,0.1,0.5,0.62);
  for(let i=0;i<5;i++)hb(-0.28+i*0.14,0.25-(i%2)*0.03,0.31,0.16,0.1+(i%2)*0.05,0.08);}
 else if(s==='spiky'){hb(0,0.3,-0.02,0.7,0.16,0.66);hb(0,0.08,-0.3,0.7,0.5,0.1);hb(-0.34,0.12,-0.05,0.08,0.38,0.5);hb(0.34,0.12,-0.05,0.08,0.38,0.5);
  for(let i=0;i<6;i++)hb(-0.3+i*0.12,0.4,-0.2+(i%3)*0.18,0.12,0.22,0.12,{rz:(i-2.5)*0.15});for(let i=0;i<4;i++)hb(-0.24+i*0.16,0.27,0.31,0.14,0.1+(i%2)*0.04,0.08,{rz:0.3});}
 else if(s==='mohawk'){hb(-0.33,0.1,-0.02,0.03,0.4,0.62,{col:'#5a3a2a'});hb(0.33,0.1,-0.02,0.03,0.4,0.62,{col:'#5a3a2a'});hb(0,0.55,-0.02,0.2,0.55,0.66);hb(0,0.82,0.18,0.16,0.3,0.16,{rx:0.5});
  hb(0,0.35,0.28,0.2,0.12,0.12);}
 else if(s==='bun'){hb(0,0.3,-0.02,0.7,0.18,0.66);hb(0,0.05,-0.3,0.7,0.6,0.1);hb(-0.34,0.06,-0.05,0.08,0.46,0.52);hb(0.34,0.06,-0.05,0.08,0.46,0.52);hb(0,0.52,-0.12,0.34,0.3,0.32);hb(0,0.26,0.31,0.66,0.07,0.06);}
 else if(s==='bob'){hb(0,0.3,-0.02,0.72,0.2,0.68);hb(0,-0.05,-0.3,0.74,0.76,0.12);hb(-0.36,-0.05,0,0.1,0.76,0.62);hb(0.36,-0.05,0,0.1,0.76,0.62);hb(0,0.26,0.31,0.7,0.08,0.07);}
 else if(s==='pig'){hb(0,0.3,-0.02,0.72,0.2,0.68);hb(0,0.05,-0.3,0.72,0.62,0.12);hb(-0.36,0.1,0,0.1,0.45,0.62);hb(0.36,0.1,0,0.1,0.45,0.62);hb(0,0.26,0.31,0.7,0.08,0.07);hb(-0.5,0.0,-0.1,0.22,0.5,0.22);hb(0.5,0.0,-0.1,0.22,0.5,0.22);hb(-0.45,0.22,-0.1,0.12,0.1,0.12,{col:'#ff5aa0'});hb(0.45,0.22,-0.1,0.12,0.1,0.12,{col:'#ff5aa0'});}
 else if(s==='bald'){hb(-0.34,-0.02,-0.08,0.06,0.24,0.46);hb(0.34,-0.02,-0.08,0.06,0.24,0.46);hb(0,-0.02,-0.31,0.7,0.24,0.06);}
}
// puff particles
function puff(x,y,z,t0,t,sz=1){const k=(t-t0);if(k<0||k>0.7)return;const e=k/0.7;for(let i=0;i<14;i++){const a=i*2.399,b=(i%5)*0.6-1.2;const r=(0.4+1.4*Math.sqrt(e))*sz;const s=(0.5*(1-e)+0.05)*sz;
 B(x+Math.cos(a)*r*Math.cos(b*0.6),y+Math.sin(b*0.8)*r*0.6+e*0.4*sz,z+Math.sin(a)*r*Math.cos(b*0.6),s,s,s,'#ffffff',{em:0.6,ns:true,ry:a,rx:a*1.3});}}

function proj(p){const m=window.lastVP;const x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(w<=0.1)return null;return [(x/w*0.5+0.5)*W,(1-(y/w*0.5+0.5))*H,w];}
let ZZ=[];function zzz(x,y,z,t0,t){if(t<t0)return;ZZ.push([x,y,z,t-t0]);}
function drawZZ(){for(const [x,y,z,k] of ZZ){for(let i=0;i<3;i++){const ph=((k*0.6+i/3)%1);const q=proj([x+ph*0.6+Math.sin(ph*6+i)*0.15,y+ph*1.4,z]);if(!q)continue;const fs=Math.max(20,Math.min(150,(40+70*ph)*6/q[2]));
 ctx.globalAlpha=Math.min(1,(1-ph)*2.5)*Math.min(1,ph*6);ctx.font=fs+'px "Archivo Black"';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=fs*0.18;ctx.strokeStyle='#1a2a6a';ctx.strokeText('Z',q[0],q[1]);ctx.fillStyle='#bfe3ff';ctx.fillText('Z',q[0],q[1]);}}ctx.globalAlpha=1;}

// ===== Faccia stile cartoon v3 (occhioni, sopracciglia spesse, naso, lentiggini) =====
function faceTex(f){const key='v3'+JSON.stringify(f);return canvasTex(key,512,512,(c,w,h)=>{c.scale(2,2);
 const e=f.e||'neutral',m=f.m||'smile',eye=f.eye||'#7a4a1a',skin=f.skin||'#f3d3b0';c.lineCap='round';c.lineJoin='round';
 const shade='rgba(150,80,50,0.18)';
 // guance
 if(f.blush!==false){c.fillStyle='rgba(255,110,110,0.38)';for(const x of [52,204]){c.beginPath();c.ellipse(x,168,20,11,0,0,7);c.fill();}}
 c.fillStyle='rgba(170,90,50,.55)';for(const [x,y] of [[44,160],[54,152],[60,164],[196,160],[206,152],[212,164]]){c.beginPath();c.arc(x,y,2.6,0,7);c.fill();}
 const ex=[84,172],ey=112,lk=f.look||0;
 // sopracciglia
 c.strokeStyle='#3a2414';c.lineWidth=11;
 const brow=(x,dir)=>{c.beginPath();if(e==='sus'){c.moveTo(x-28*dir,58);c.lineTo(x+22*dir,74);}else if(e==='shock'){c.moveTo(x-24,52);c.quadraticCurveTo(x,36,x+24,52);}else if(e==='sad'){c.moveTo(x-24*dir,66);c.lineTo(x+22*dir,56);}else if(e==='smug'){c.moveTo(x-24,60);c.quadraticCurveTo(x,50,x+24,62);}else{c.moveTo(x-24,62);c.quadraticCurveTo(x,50,x+24,62);}c.stroke();};
 brow(ex[0],1);brow(ex[1],-1);
 if(e==='happy'){c.lineWidth=10;for(const x of ex){c.beginPath();c.arc(x,ey+14,24,Math.PI*1.12,Math.PI*1.88);c.stroke();}}
 else{const op={neutral:1,shock:1.18,smug:0.55,sus:0.45,sad:0.92,awk:1}[e]||1;
  for(const x of ex){c.save();c.fillStyle='#fff';c.beginPath();c.ellipse(x,ey,31,38*op,0,0,7);c.fill();c.lineWidth=5;c.strokeStyle='#2a1a12';c.stroke();
   c.beginPath();c.ellipse(x,ey,29,36*op,0,0,7);c.clip();const ir=e==='shock'?17:22;const ix=x+lk,iy=ey+4;
   const g=c.createRadialGradient(ix,iy-4,2,ix,iy,ir);g.addColorStop(0,'#ffffff');g.addColorStop(0.15,eye);g.addColorStop(1,'#2a1608');c.fillStyle=g;c.beginPath();c.arc(ix,iy,ir,0,7);c.fill();
   c.fillStyle='#120804';c.beginPath();c.arc(ix,iy,ir*0.48,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ix-7,iy-8,6.5,0,7);c.fill();c.beginPath();c.arc(ix+7,iy+7,3,0,7);c.fill();
   if(e==='smug'||e==='sus'){c.fillStyle=skin;c.fillRect(x-34,ey-44,68,40);c.strokeStyle='#2a1a12';c.lineWidth=6;c.beginPath();c.moveTo(x-30,ey-4);c.lineTo(x+30,ey-4);c.stroke();}
   c.restore();}
  if(e==='sad'){c.fillStyle='#7cc8ff';c.beginPath();c.ellipse(ex[0]-4,ey+46,6,10,0,0,7);c.fill();}
 }
 if(f.glasses){c.strokeStyle='#8a2a2a';c.lineWidth=6;for(const x of ex){c.beginPath();c.ellipse(x,ey,38,40,0,0,7);c.stroke();}c.beginPath();c.moveTo(122,ey-4);c.lineTo(134,ey-4);c.stroke();}
 // naso
 c.fillStyle=shade;c.beginPath();c.ellipse(128,160,12,9,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,0.35)';c.beginPath();c.arc(124,156,3.5,0,7);c.fill();
 if(f.stache){c.fillStyle=f.stache;c.beginPath();c.ellipse(108,184,30,12,0.2,0,7);c.ellipse(148,184,30,12,-0.2,0,7);c.fill();}
 // bocca
 c.strokeStyle='#3a1a10';c.lineWidth=7;const my=f.stache?206:196;
 if(m==='smile'){c.beginPath();c.arc(128,my-26,32,0.22*Math.PI,0.78*Math.PI);c.stroke();}
 else if(m==='grin'){c.fillStyle='#5a1a1a';c.beginPath();c.moveTo(86,my-12);c.quadraticCurveTo(128,my+44,170,my-12);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(98,my-10,60,11);c.fillStyle='#ff6f8a';c.beginPath();c.ellipse(128,my+14,18,8,0,0,7);c.fill();}
 else if(m==='open'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my,22,18,0,0,7);c.fill();c.stroke();c.fillStyle='#ff6f8a';c.beginPath();c.ellipse(128,my+9,12,6,0,0,7);c.fill();}
 else if(m==='o'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my,12,15,0,0,7);c.fill();c.stroke();}
 else if(m==='flat'){c.beginPath();c.moveTo(106,my);c.quadraticCurveTo(128,my+3,150,my);c.stroke();}
 else if(m==='smirk'){c.beginPath();c.moveTo(102,my+2);c.quadraticCurveTo(140,my+10,160,my-12);c.stroke();}
 else if(m==='teeth'){c.fillStyle='#fff';c.beginPath();c.roundRect(90,my-16,76,30,12);c.fill();c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(90,my-1);c.lineTo(166,my-1);c.stroke();}
 else if(m==='sad'){c.beginPath();c.arc(128,my+24,28,1.22*Math.PI,1.78*Math.PI);c.stroke();}
 else if(m==='yawn'){c.fillStyle='#5a1a1a';c.beginPath();c.ellipse(128,my-4,26,34,0,0,7);c.fill();c.stroke();}
 if(f.sweat){c.fillStyle='#7cc8ff';c.beginPath();c.moveTo(220,36);c.quadraticCurveTo(238,74,220,82);c.quadraticCurveTo(202,74,220,36);c.fill();}
});}
