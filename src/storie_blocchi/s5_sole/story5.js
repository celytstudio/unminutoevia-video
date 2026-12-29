// ===== Story 5: Nella mia città il sole lo accende il sindaco =====
const SEG=[[0,0.92,"Nella mia città,"],[1.28,3.03,"il sole lo accende il sindaco,"],[3.39,5.22,"con un grande interruttore in Comune."],[5.57,6.22,"Il problema"],
[6.45,9.08,"è che il sindaco si sveglia sempre tardi."],[9.43,9.79,"Quindi"],[9.99,11.02,"alle 8 di mattina"],[11.24,12.60,"è ancora notte fonda."],
[12.95,15.55,"Il fornaio sforna il pane con la torcia in testa."],[15.89,17.87,"I bambini vanno a scuola con le lanterne."],
[18.20,21.51,"E il signor Bruno ha sbattuto contro lo stesso lampione 6 volte."],[21.85,24.11,"Un giorno il sindaco è andato in vacanza."],
[24.45,26.40,"E per una settimana è stata notte."],[26.75,28.40,"I gufi erano felicissimi."],[28.76,31.96,"Mio padre invece ha cercato le chiavi della macchina per 3 giorni."],
[32.32,32.57,"Così"],[32.76,34.63,"sono entrato di nascosto in Comune,"],[35.00,36.24,"e ho premuto l'interruttore."],[36.61,38.02,"Il sole si è acceso!"],
[38.36,39.41,"Tutti mi hanno applaudito."],[39.77,41.64,"Solo che ho premuto anche quello accanto."],[42.00,42.93,"Quello con scritto:"],[43.28,43.70,"LUNA."],
[44.05,44.63,"E adesso,"],[44.99,46.05,"il sole e la luna"],[46.36,47.39,"sono accesi insieme."],[47.69,49.37,"Segui CeL per la seconda parte!"]];
const TOTAL=50.5,END_T=47.69,TITLE=['CHI ACCENDE','IL SOLE?',3.39];
const WORDS=[];for(const [a,b,s] of SEG){const ws=s.split(' ');const tot=ws.reduce((q,w)=>q+w.length+1.5,0);let t=a;for(const w of ws){const d=(b-a)*(w.length+1.5)/tot;WORDS.push([t,t+d,w]);t+=d;}}
const KEY=new Set(['sole','sindaco','interruttore','tardi','8','notte','fornaio','torcia','lanterne','Bruno','lampione','6','vacanza','settimana','gufi','felicissimi','chiavi','3','nascosto','acceso!','applaudito','accanto','LUNA','luna','insieme','CeL']);
const NIGHT=0.6;const NSKY=['#0b1030','#26305e'];
function lampGlows(){for(let i=-6;i<=6;i+=2)glow(i*10+5,4.3,-5.0,1.4);}
function comune(){B(0,-0.05,0,30,0.1,30,'#b9a27a',{pat:2});B(0,3,-3,16,6,0.3,'#e8dcc0');B(-6,3,0,0.3,6,12,'#ddd0b0');B(6,3,0,0.3,6,12,'#ddd0b0');
 const ft=canvasTex('flagI',128,96,(c)=>{c.fillStyle='#1f9a4a';c.fillRect(0,0,43,96);c.fillStyle='#fff';c.fillRect(43,0,42,96);c.fillStyle='#d22';c.fillRect(85,0,43,96);});B(-4.5,4.2,-2.8,1.4,1.0,0.06,'#ffffff',{tex:ft});B(-4.5,2.6,-2.8,0.08,3.4,0.08,'#8a6a3a');
 B(0,2.4,-2.8,4.6,2.6,0.2,'#7a7f88');}
function sw(x,label,on,col){const lt=canvasTex('sw_'+label,256,96,(c,w,h)=>{c.fillStyle='#f5f0e0';c.fillRect(0,0,w,h);c.fillStyle=col;c.font='64px "Archivo Black"';c.textAlign='center';c.fillText(label,w/2,72);});
 B(x,3.25,-2.62,1.5,0.56,0.06,'#f5f0e0',{tex:lt});B(x,2.2,-2.66,0.9,1.3,0.12,'#d9d9d9');B(x,2.2+(on?0.25:-0.25),-2.5,0.3,0.5,0.3,on?'#3ad04a':'#d23a2a',{rx:on?-0.4:0.4});}
function panel(sole,luna){sw(-1.1,'SOLE',sole,'#e0a000');sw(1.1,'LUNA',luna,'#4a5ad0');}
function bed(x,z){B(x,0.35,z,2.0,0.7,3.0,'#8a5a32');B(x,0.75,z,1.9,0.2,2.9,'#ffffff');B(x,0.86,z+0.4,1.95,0.14,2.0,'#4a6fd0');B(x,0.95,z-1.15,1.2,0.2,0.5,'#ffffff');B(x,1.0,z-1.55,2.0,2.0,0.15,'#8a5a32');}
function owl(x,y,z,t,i){const ot=canvasTex('owl',256,256,(c)=>{c.fillStyle='#e8d0a0';c.beginPath();c.arc(80,110,58,0,7);c.arc(176,110,58,0,7);c.fill();c.fillStyle='#ffcc22';c.beginPath();c.arc(80,110,38,0,7);c.arc(176,110,38,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(80,110,18,0,7);c.arc(176,110,18,0,7);c.fill();
  c.fillStyle='#e08a20';c.beginPath();c.moveTo(112,160);c.lineTo(144,160);c.lineTo(128,200);c.fill();});
 const b=Math.abs(Math.sin(t*6+i))*0.12;B(x,y+0.45+b,z,0.7,0.9,0.6,'#7a5a3a');B(x,y+1.05+b,z,0.66,0.5,0.56,'#8a6a4a',{tex:ot});B(x-0.22,y+1.36+b,z,0.12,0.18,0.12,'#7a5a3a');B(x+0.22,y+1.36+b,z,0.12,0.18,0.12,'#7a5a3a');
 B(x-0.4,y+0.5+b,z,0.12,0.6,0.5,'#6a4a2a',{rz:0.3+Math.sin(t*12+i)*0.5});B(x+0.4,y+0.5+b,z,0.12,0.6,0.5,'#6a4a2a',{rz:-0.3-Math.sin(t*12+i)*0.5});}
function sunMoon(){B(-13,30,-60,18,18,1,'#ffd52a',{em:1,ns:true});B(-13,30,-60.5,22,22,0.5,'#fff2a0',{em:1,ns:true});B(14,27,-60,14,14,1,'#e8ecf4',{em:1,ns:true});B(11,30,-59.4,2.6,2.6,0.2,'#c8ccd8',{em:1,ns:true});B(17,24,-59.4,2.0,2.0,0.2,'#c8ccd8',{em:1,ns:true});}
const BAKER={hair:'#6a3a1a',hairStyle:'mop',shirt:'#ffffff',sleeve:'#ffffff',pants:'#9a9a9a',faceBase:{stache:'#4a2a10'},eye:'#6b3e1f',extra:(R,Hc)=>{box(M4.mul(Hc,M4.T(0,0.62,0)),0.66,0.5,0.62,'#ffffff');box(M4.mul(Hc,M4.T(0,0.18,0.33)),0.2,0.12,0.06,'#fff27a',{em:1});}};
const applaud=t=>({la:-1.4,ra:-1.4,lz:-0.5+Math.sin(t*14)*0.25,rz:-0.5+Math.sin(t*14)*0.25,bob:Math.abs(Math.sin(t*8))*0.05});
const NT=(r,a=NIGHT)=>{r.night=a;r.sky=NSKY;return r;};

const SHOTS=[
 [0,3.39,t=>{comune();panel(t>2.2,false);character(C(MAYOR,{x:-0.9,z:-1.6,ry:Math.PI*0.9,pose:t=>t<2.2?Object.assign(idle(t),{ra:-1.6}):Object.assign(idle(t),{ra:-1.9+Math.sin(t*3)*0.1}),face:()=>({e:'happy',m:'grin'})}),t);
   return cam(t,0,3.39,[1.8,2.4,3.2],[1.4,2.3,2.4],[-0.6,2.1,-2.4],[-0.6,2.2,-2.4],0.85);}],
 [3.39,5.57,t=>{comune();panel(true,false);return cam(t,3.39,5.57,[0,2.7,1.6],[0,2.7,0.8],[0,2.6,-2.6],[0,2.6,-2.6],0.8);}],
 [5.57,9.43,t=>{kitchen();bed(0,0);character(C(MAYOR,{x:0,y:0.95,z:1.0,ry:0,rx:-Math.PI/2,pose:()=>({}),face:()=>({e:'happy',m:'o'})}),t);zzz(0,1.6,-0.7,5.6,t);
   return NT(cam(t,5.57,9.43,[2.6,3.4,4.4],[2.2,3.2,3.8],[0,1.0,0],[0,1.0,0],0.85),0.45);}],
 [9.43,12.95,t=>{street();lampGlows();character(C(NEIGH,{x:-1.2,z:-4.4,ry:0.3,pose:t=>idle(t),face:()=>({e:'sus',m:'flat'})}),t);character(C(TEACH,{x:1.2,z:-4.2,ry:-0.3,pose:t=>idle(t,1),face:()=>({e:'sad',m:'flat'})}),t);
   return NT(cam(t,9.43,12.95,[1.5,2.4,3.4],[1.0,2.3,2.6],[0,1.8,-4.4],[0,1.8,-4.4],0.85));}],
 [12.95,15.89,t=>{street();lampGlows();glow(0,2.2,-4.1,1.0,'255,250,180');character(C(BAKER,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-1.3,rz:0.1,la:-1.3,lz:0.1}),face:()=>({e:'happy',m:'grin'})}),t);B(0,1.45,-3.8,1.0,0.22,0.4,'#c88a3a');B(0,1.58,-3.8,0.8,0.1,0.3,'#e0a050');
   return NT(cam(t,12.95,15.89,[0.5,2.2,-1.4],[0.3,2.1,-2.0],[0,1.9,-4.5],[0,1.9,-4.5],0.85));}],
 [15.89,18.20,t=>{street();lampGlows();[[KID,-2,0],[SISTER,-0.5,1],[C(KID,{hair:'#1c1c1c',hairStyle:'mop',shirt:'#e94b4b',stripe:null}),1,2]].forEach(([b,x0,i])=>{const x=x0+(t-15.89)*0.8;character(C(b,{x,z:-4.4+i*0.3,ry:Math.PI/2,pose:t=>Object.assign(walkP(t+i,6),{ra:-1.2,rz:0}),face:()=>({e:'neutral',m:'smile'})}),t);B(x+0.35,0.75,-4.0+i*0.3,0.25,0.35,0.25,'#ffd24a',{em:1});glow(x+0.35,0.75,-4.0+i*0.3,0.8);});
   return NT(cam(t,15.89,18.20,[-0.4,1.4,1.0],[0.6,1.4,0.8],[-0.4,0.9,-4.2],[0.6,0.9,-4.2],0.85));}],
 [18.20,21.85,t=>{street();lampGlows();const k=((t-18.2)%1.2)/1.2;const zz=k<0.6?-3.2-k*1.6:-4.16+(k-0.6)*1.6;const hit=k>0.6&&k<0.75;
   character(C(BRUNO,{x:5,z:zz,ry:Math.PI,rx:hit?-0.25:0,pose:t=>hit?{la:-0.6,ra:-0.6}:walkP(t,6),face:()=>hit?{e:'shock',m:'o'}:{e:'sus',m:'flat'}}),t);if(hit)puff(5,3.0,-5.0,18.2+Math.floor((t-18.2)/1.2)*1.2+0.72,t,0.4);
   return NT(cam(t,18.20,21.85,[7.6,2.4,-8.6],[7.3,2.3,-8.4],[5,2.0,-4.4],[5,2.0,-4.4],0.85));}],
 [21.85,24.45,t=>{street();lampGlows();const x=-1+(t-21.85)*1.0;character(C(MAYOR,{x,z:-4.4,ry:Math.PI/2,pose:t=>Object.assign(walkP(t,6),{ra:-0.2}),face:()=>({e:'happy',m:'grin'}),extra:(R)=>{box(M4.mul(R,M4.T(0.75,0.45,0)),0.4,0.6,0.9,'#d0582a');}}),t);
   return NT(cam(t,21.85,24.45,[x,1.8,-0.4],[x+0.5,1.8,-0.8],[x,1.6,-4.4],[x+0.5,1.6,-4.4],0.85));}],
 [24.45,26.75,t=>{street();lampGlows();return NT(cam(t,24.45,26.75,[-6,8,10],[-2,7,9],[0,2,-8],[2,2.5,-8],0.9),0.7);}],
 [26.75,28.76,t=>{street();lampGlows();tree(5,-9);owl(4.6,3.75,-8.1,t,0);owl(5.4,3.75,-8.1,t,1.5);
   return NT(cam(t,26.75,28.76,[5.2,4.7,-5.0],[5.0,4.7,-5.5],[5,4.6,-8.1],[5,4.6,-8.1],0.85),0.3);}],
 [28.76,32.32,t=>{street();lampGlows();const sx=Math.sin(t*1.5)*0.6;glow(sx,0.2,-3.6,1.0,'255,255,210');character(C(DAD,{x:0,z:-4.5,ry:0,rx:0.55,pose:()=>({ra:-1.1,rz:0.0,la:-0.4,hx:0.3}),face:()=>({e:'sus',m:'flat',look:Math.sin(t*1.5)*8})}),t);
   return NT(cam(t,28.76,32.32,[1.2,2.6,0.8],[1.0,2.5,0.2],[0,1.0,-4.0],[0,1.0,-4.0],0.85));}],
 [32.32,36.61,t=>{comune();panel(t>35.6,false);const x=Math.min(-3+(t-32.32)*1.1,-1.1);character(C(KID,{x,z:-1.6,ry:t<34.3?Math.PI/2:Math.PI,pose:t=>t<34.3?walkP(t,4):{ra:-1.9,rz:0.05},face:()=>({e:'smug',m:'smirk'})}),t);
   const r=cam(t,32.32,36.61,[2.0,2.0,3.4],[1.4,1.9,2.6],[-1.4,1.4,-2.2],[-1.0,1.8,-2.4],0.85);r.night=t<35.6?0.5:0.5*(1-ease((t-35.6)/0.3));r.sky=NSKY;return r;}],
 [36.61,39.77,t=>{street();const nn=NIGHT*(1-ease((t-36.7)/0.5));if(nn>0.05)lampGlows();
   [[NEIGH,-2.4,0],[BAKER,-0.8,1],[TEACH,0.8,2],[BRUNO,2.4,3]].forEach(([b,x,i])=>character(C(b,{x,z:-4.5+(i%2)*0.4,ry:0,pose:t=>t>38.3?applaud(t+i):Object.assign(idle(t,i),{la:-2.6,ra:-2.6,lz:0.3,rz:0.3}),face:()=>({e:'happy',m:'grin'})}),t));
   const r=cam(t,36.61,39.77,[0.2,2.4,3.6],[0.1,2.3,2.8],[0,1.8,-4.5],[0,1.8,-4.5],0.85);r.night=nn;r.sky=nn>0.3?NSKY:null;return r;}],
 [39.77,44.05,t=>{comune();panel(true,t>40.6);character(C(KID,{x:1.1,z:-1.6,ry:Math.PI,pose:t=>t<40.6?{ra:-1.9,rz:0.05}:idle(t),face:()=>({e:'happy',m:'grin'})}),t);
   return t<41.8?cam(t,39.77,41.8,[2.0,2.0,3.0],[1.6,1.9,2.4],[0.6,1.6,-2.4],[0.8,1.8,-2.4],0.85):cam(t,41.8,44.05,[1.1,3.25,-0.8],[1.1,3.25,-1.3],[1.1,3.25,-2.6],[1.1,3.25,-2.6],0.8);}],
 [44.05,47.69,t=>{street();sunMoon();character(C(KID,{x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{hx:-0.5}),face:()=>({e:'shock',m:'o'})}),t);
   const r=t<45.6?cam(t,44.05,45.6,[0.3,1.5,-1.6],[0.3,1.4,-1.9],[0,2.3,-4.5],[0,2.4,-4.5],0.85):cam(t,45.6,47.69,[0,9,8],[0,10,10],[0,25,-60],[0,28,-60],1.1);r.sky=['#5a4ab0','#f0b070'];return r;}],
 [47.69,TOTAL,t=>{street();character(C(KID,{sc:1,x:0,z:-4.5,ry:0,pose:t=>Object.assign(idle(t),{ra:-2.7+Math.sin(t*8)*0.35,rz:0.35}),face:()=>({e:'happy',m:'grin'})}),t);
   const r=cam(t,47.69,TOTAL,[0.3,2.0,0.2],[0.2,2.0,-0.6],[0,1.9,-4.5],[0,1.9,-4.5],0.85);r.sky=['#5a4ab0','#f0b070'];return r;}],
];
