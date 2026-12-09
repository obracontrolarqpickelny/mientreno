/* Mi Salud — animaciones de cada ejercicio: muñeco articulado + aparatos, en bucle de ~6,6 s.
   Coordenadas en un lienzo de 200 × 140 (viewBox 0 -6 200 140). Piso en y=126.
   Ángulos en grados: 0 = arriba, 90 = derecha (adelante en vista lateral), 180 = abajo, -90 = izquierda.
   Vistas: 's' lateral (mira a la derecha) · 'f' frente o espalda · 't' cenital (desde arriba) o de punta.        */
(function(){
'use strict';
const R=Math.PI/180,GY=123,PISO=126.5,L={hd:7,nk:4,tor:33,ua:18,fa:16,th:24,sh:23};
const dir=a=>[Math.sin(a*R),-Math.cos(a*R)];
const ad=(p,v,k=1)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const len=v=>Math.hypot(v[0],v[1]);
const uni=v=>{const k=len(v)||1;return [v[0]/k,v[1]/k]};
const f1=n=>Math.round(n*10)/10;
const C={F:'var(--fig)',B:'var(--figf)',M:'var(--mup)',EQ:'var(--eq)',PAD:'var(--pad)',PL:'var(--plate)',FL:'var(--fl)'};

/* ---------- primitivas ---------- */
const ln=(a,b,w,c)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ci=(p,r,c,o)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}"${o?' stroke="var(--figo)" stroke-width=".7"':''}/>`;
const pg=(ps,c,w)=>`<polygon points="${ps.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="${c}" stroke="${c}" stroke-width="${w||0}" stroke-linejoin="round"/>`;
const el=(p,rx,ry,c,rot)=>`<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${rx}" ry="${ry}" fill="${c}"${rot?` transform="rotate(${f1(rot)} ${f1(p[0])} ${f1(p[1])})"`:''}/>`;
const rc=(x,y,w,h,c,r)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r??2}" fill="${c}"/>`;

/* aparatos */
const E={
 pad:(a,b,w)=>ln(a,b,w||7,C.PAD),
 fr:(a,b,w)=>ln(a,b,w||3,C.EQ),
 pata:(p,w)=>ln(p,[p[0],PISO],w||3,C.EQ),
 disco:(p,r)=>ci(p,r||10,C.PL)+ci(p,2.2,C.FL),
 manc:(p,ang)=>{if(ang==null)return ci(p,5.5,C.PL)+ci(p,1.5,C.FL);const v=dir(ang);return ln(ad(p,v,-6),ad(p,v,6),2.2,C.EQ)+ci(ad(p,v,-6.5),3.6,C.PL)+ci(ad(p,v,6.5),3.6,C.PL)},
 barraF:(a,b,ex)=>{const v=uni(sub(b,a)),q=[-v[1],v[0]],e1=ad(a,v,-(ex??26)),e2=ad(b,v,ex??26),p1=ad(a,v,-(ex??26)+5),p2=ad(b,v,(ex??26)-5);
  return ln(e1,e2,2.4,C.EQ)+ln(ad(p1,q,-11),ad(p1,q,11),6,C.PL)+ln(ad(p2,q,-11),ad(p2,q,11),6,C.PL)},
 manija:(a,b)=>ln(a,b,3,C.EQ),
 polea:p=>ci(p,4.5,C.EQ)+ci(p,1.7,C.FL),
 cable:(a,b)=>ln(a,b,1.3,C.EQ),
 torre:(x,y)=>ln([x,y],[x,PISO],4,C.EQ)+ln([x-7,PISO],[x+7,PISO],3,C.EQ),
 pila:(x,y,n)=>{let s='';for(let i=0;i<(n||5);i++)s+=rc(x-7,y+i*4,14,3,C.PL,1);return s},
 palanca:(pv,p,w)=>ln(pv,p,w||3.5,C.EQ)+ci(pv,3,C.EQ),
 rodillo:(p,r)=>ci(p,r||5,C.PAD),
 caja:(x,y,w,h)=>rc(x,y,w,h,C.PAD,2),
 barraFija:(x1,x2,y)=>ln([x1,y],[x2,y],3,C.EQ)+ln([x1+4,y],[x1+4,PISO],3,C.EQ)+ln([x2-4,y],[x2-4,PISO],3,C.EQ),
 colch:(x1,x2)=>ln([x1,PISO-1.5],[x2,PISO-1.5],3,C.PAD)
};

/* ---------- esqueleto ---------- */
function ik(b,t,l1,l2,s){const dx=t[0]-b[0],dy=t[1]-b[1];const d=Math.hypot(dx,dy)||.001,ph=Math.atan2(dy,dx);let a=0;
 if(d<l1+l2){const dd=Math.max(d,Math.abs(l1-l2)+.01);a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+dd*dd-l2*l2)/(2*l1*dd))))}
 const j=[b[0]+l1*Math.cos(ph+s*a),b[1]+l1*Math.sin(ph+s*a)];const v=sub(t,j),k=len(v)||.001;return [j,ad(j,v,l2/k)]}
function solve(P){const v=P.v||'s',J={v};const t=P.t||0,d=dir(t),n=[-d[1],d[0]];J.d=d;J.n=n;J.hp=P.h;
 J.sh=ad(P.h,d,L.tor*(P.ktor??1));
 const ua=L.ua*(P.kua??1),fa=L.fa*(P.kfa??1),th=L.th*(P.kth??1),sh=L.sh*(P.ksh??1);
 J.hd=dir(t+(P.hd||0));J.hdc=ad(J.sh,J.hd,(L.nk+L.hd)*(P.khd??1));
 const rel=r=>ad(ad(J.sh,d,r[0]),n,r[1]);
 const mn=P.mr?rel(P.mr):P.mn,mf=P.mfr?rel(P.mfr):P.mf;
 if(v==='s'){const sa=P.sa??1,sl=P.sl??-1;
  [J.en,J.hn]=ik(J.sh,mn,ua,fa,sa);[J.ef,J.hf]=ik(J.sh,mf||mn,ua,fa,P.saf??sa);
  if(P.pn){[J.kn,J.ann]=ik(J.hp,P.pn,th,sh,sl);[J.kf,J.anf]=ik(J.hp,P.pf||P.pn,th,sh,P.slf??sl)}
 }else{const sa=P.sa??1,sl=P.sl??1,w=P.sw??12;
  const c=ad(J.sh,d,P.se||0);J.shR=ad(c,n,w);J.shL=ad(c,n,-w);J.hpR=ad(J.hp,n,6);J.hpL=ad(J.hp,n,-6);
  if(v==='t'){J.shR=ad(J.hp,n,14);J.shL=ad(J.hp,n,-14)}
  const mir=p=>{const q=sub(p,J.hp),a=q[0]*d[0]+q[1]*d[1],b=q[0]*n[0]+q[1]*n[1];return ad(ad(J.hp,d,a),n,-b)};
  if(P.codo){J.en=P.codo;J.hn=mn;J.ef=mir(P.codo);J.hf=mir(mn)}else{[J.en,J.hn]=ik(J.shR,mn,ua,fa,sa);[J.ef,J.hf]=ik(J.shL,mf||mir(mn),ua,fa,-sa)}
  const mx=p=>[2*J.hp[0]-p[0],p[1]];
  if(P.rod){J.kn=P.rod;J.ann=P.pn;J.kf=P.rodf||mx(P.rod);J.anf=P.pf||mx(P.pn)}
  else if(P.pn){[J.kn,J.ann]=ik(J.hpR,P.pn,th,sh,sl);[J.kf,J.anf]=ik(J.hpL,P.pf||mx(P.pn),th,sh,-sl)}}
 J.mano=(p,e)=>ad(p,uni(sub(p,e)),2.5);
 return J}

/* ---------- cuerpo ---------- */
function pieS(k,a,ex,c){let s=uni(sub(a,k));let f=[s[1],-s[0]];if(ex){const r=ex*R;f=[f[0]*Math.cos(r)-f[1]*Math.sin(r),f[0]*Math.sin(r)+f[1]*Math.cos(r)]}return ln(ad(a,f,-2),ad(a,f,8),5,c)}
function torsoPart(J,a,b,off,w,c){return ln(ad(ad(J.hp,J.d,L.tor*a),J.n,off),ad(ad(J.hp,J.d,L.tor*b),J.n,off),w,c)}
/* segmento con forma: más ancho en el origen, extremos redondeados; c2 = contorno */
function sg(a,b,w1,w2,c,o){const v=uni(sub(b,a)),q=[-v[1],v[0]],r1=w1/2,r2=w2/2;const P=(p,k)=>f1(p[0]+q[0]*k)+','+f1(p[1]+q[1]*k);
 return `<path d="M${P(a,r1)} L${P(b,r2)} A${f1(r2)},${f1(r2)} 0 0 0 ${P(b,-r2)} L${P(a,-r1)} A${f1(r1)},${f1(r1)} 0 0 0 ${P(a,r1)} Z" fill="${c}"${o?' stroke="var(--figo)" stroke-width=".7" stroke-linejoin="round"':''}/>`}
/* zona exacta que trabaja (de musculos.js): principales del ejercicio que se está dibujando */
let ZN=new Set();
const zn=(...k)=>k.some(x=>ZN.has(x));
/* franja sobre un hueso, corrida hacia un costado (lado: +1 hacia donde dobla la articulación) */
function franja(a,b,hacia,lado,w,c){const v=uni(sub(b,a)),q=[-v[1],v[0]];const t=sub(hacia,a);const sg0=(t[0]*q[0]+t[1]*q[1])>=0?1:-1;const k=sg0*lado*1.6;
 return ln(ad(ad(a,v,2.5),q,k),ad(ad(b,v,-2),q,k),w,c)}
function torsoS(J,c){const T=L.tor*1;const pt=(f,o)=>ad(ad(J.hp,J.d,T*f),J.n,o);
 const fr=[[0,6.6],[.3,5.6],[.55,6.6],[.75,8.4],[.92,6.6],[1.02,4.5]],bk=[[1.02,-5],[.9,-7],[.7,-7.4],[.45,-6.2],[.25,-6],[0,-7.4]];
 const ps=[...fr.map(([f,o])=>pt(f,o)),...bk.map(([f,o])=>pt(f,o))];
 return `<polygon points="${ps.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="${c}" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`}
function cuerpoS(J,g,P){const{F,B,M}=C;let s='';const z=ZN.size>0;
 if(J.kf)s+=sg(J.hp,J.kf,11,8.4,B)+sg(J.kf,J.anf,8.2,5.6,B)+pieS(J.kf,J.anf,P.paf||P.pa||0,B);
 s+=sg(J.sh,J.ef,7.6,6,B)+sg(J.ef,J.hf,6.2,4.6,B)+ci(J.mano(J.hf,J.ef),3.2,B);
 s+=torsoS(J,F)+ci(J.hp,7.2,F);
 const k=(P.ktor??1);
 if(z){
  if(zn('pec_sup'))s+=torsoPart(J,.74*k,.95*k,4.6,6.5,M);
  if(zn('pec_med'))s+=torsoPart(J,.6*k,.86*k,5.2,7.5,M);
  if(zn('pec_inf'))s+=torsoPart(J,.5*k,.7*k,4.8,6.5,M);
  if(zn('dorsal'))s+=torsoPart(J,.4*k,.82*k,-4.2,7.5,M);
  if(zn('trap_med','romboides'))s+=torsoPart(J,.78*k,.98*k,-4.4,6,M);
  if(zn('trap_sup'))s+=ln(ad(J.sh,J.d,-1),ad(J.sh,J.hd,4.5),5,M);
  if(zn('lumbar'))s+=torsoPart(J,.08*k,.42*k,-4.4,5.5,M);
  if(zn('abs_sup'))s+=torsoPart(J,.34*k,.58*k,4,6,M);
  if(zn('abs_inf'))s+=torsoPart(J,.1*k,.36*k,3.6,6,M);
  if(zn('oblicuos'))s+=torsoPart(J,.14*k,.55*k,.5,6,M);
  if(zn('serrato'))s+=torsoPart(J,.55*k,.72*k,1.5,4,M);
  if(zn('glut_may'))s+=ci(ad(ad(J.hp,J.n,-3.8),J.d,-.5),6.6,M);
  if(zn('glut_med','tfl'))s+=ci(ad(ad(J.hp,J.n,-1.5),J.d,4),4.2,M);
 }else{
  if(g==='pecho')s+=torsoPart(J,.55*k,.9*k,3.5,8,M);
  if(g==='espalda')s+=torsoPart(J,.35*k,.9*k,-3.5,8,M);
  if(g==='abdomen')s+=torsoPart(J,.12*k,.55*k,3.5,7,M);
  if(g==='gluteos')s+=ci(ad(J.hp,J.n,-3.5),6.5,M);
 }
 s+=sg(J.sh,J.hdc,6,5.4,F)+ci(J.hdc,L.hd,F,1)+ci(ad(ad(J.hdc,J.n,3.6),J.hd,1.2),1.3,C.FL);
 if(J.kn){
  const quad=z?zn('recto_fem','vasto_ext','vasto_int'):g==='piernas',isq=z&&zn('bicfem','semitend'),adu=z&&zn('aductores'),gem=z?zn('gastro_int','gastro_ext','soleo'):g==='pantorrillas',tib=z&&zn('tibial');
  s+=sg(J.hp,J.kn,11,8.4,adu?M:F,1)+sg(J.kn,J.ann,8.2,5.6,F,1)+pieS(J.kn,J.ann,P.pa||0,F);
  const atras=ad(J.ann,J.n,-4);if(quad)s+=franja(J.hp,J.kn,atras,-1,6.2,M);
  if(isq)s+=franja(J.hp,J.kn,atras,1,6.2,M);
  if(gem)s+=(()=>{const f=uni(sub(J.ann,J.kn));const pie=[f[1],-f[0]];return ln(ad(ad(J.kn,f,3),pie,-1.6),ad(ad(J.ann,f,-6),pie,-1.4),5.2,M)})();
  if(tib){const f=uni(sub(J.ann,J.kn));const pie=[f[1],-f[0]];s+=ln(ad(ad(J.kn,f,3),pie,1.8),ad(ad(J.ann,f,-4),pie,1.5),3.4,M)}
  if(!z&&g==='gluteos')s+=ci(ad(J.hp,J.n,-3.5),6.5,M);
  if(z&&zn('glut_may'))s+=ci(ad(ad(J.hp,J.n,-3.8),J.d,-.5),6.6,M)}
 const bi=z?zn('bic_largo','bic_corto','braquial'):g==='biceps',tri=z?zn('tri_largo','tri_lat','tri_med'):g==='triceps',ant=z?zn('flexores','extensores','braqrad'):g==='antebrazos';
 s+=sg(J.sh,J.en,7.6,6,F,1)+sg(J.en,J.hn,6.2,4.6,F,1)+ci(J.mano(J.hn,J.en),3.2,F,1);
 const hm=ad(J.hn,J.n,3);if(bi)s+=franja(J.sh,J.en,hm,1,4.6,M);
 if(tri)s+=franja(J.sh,J.en,hm,-1,4.6,M);
 if(ant)s+=ln(ad(J.en,uni(sub(J.hn,J.en)),2),ad(J.hn,uni(sub(J.en,J.hn)),2),4.4,M);
 if(z){if(zn('delt_lat'))s+=ci(J.sh,4.8,M);if(zn('delt_ant'))s+=ci(ad(J.sh,J.n,2.4),4.2,M);if(zn('delt_post'))s+=ci(ad(J.sh,J.n,-2.4),4.2,M);if(zn('infraesp'))s+=torsoPart(J,.8*k,.95*k,-3,4,M)}
 else if(g==='hombros')s+=ci(J.sh,5.5,M);
 return s}
function cuerpoF(J,g,P){const{F,M}=C;let s='';const z=ZN.size>0;const mc=(k,...m)=>(z?zn(...m):g===k)?M:F;
 const pie=(k,a,sg0)=>ln(a,ad(a,J.n,sg0*3.5),5,F);
 const pq=mc('piernas','recto_fem','vasto_ext','vasto_int','aductores','bicfem','semitend'),pp=mc('pantorrillas','gastro_int','gastro_ext','soleo','tibial');
 if(J.kn){s+=sg(J.hpR,J.kn,11,8.4,pq,1)+sg(J.kn,J.ann,8.2,5.6,pp,1)+pie(J.kn,J.ann,1)+sg(J.hpL,J.kf,11,8.4,pq,1)+sg(J.kf,J.anf,8.2,5.6,pp,1)+pie(J.kf,J.anf,-1)}
 const w=[ad(ad(J.hp,J.d,L.tor*.42*(P.ktor??1)),J.n,8.4),ad(ad(J.hp,J.d,L.tor*.42*(P.ktor??1)),J.n,-8.4)];
 const tr=[J.shR,w[0],ad(J.hpR,J.n,1.4),ad(J.hpL,J.n,-1.4),w[1],J.shL];s+=pg(tr,F,6);
 if(z?zn('glut_may','glut_med','tfl'):g==='gluteos')s+=ci(ad(J.hpR,J.n,-1),6,M)+ci(ad(J.hpL,J.n,1),6,M);
 const pc=(o,w2)=>ln(ad(ad(J.sh,J.d,o),J.n,2.5),ad(ad(J.sh,J.d,o),J.n,8),w2,M)+ln(ad(ad(J.sh,J.d,o),J.n,-2.5),ad(ad(J.sh,J.d,o),J.n,-8),w2,M);
 if(z){if(zn('pec_sup'))s+=pc(-5,5);if(zn('pec_med'))s+=pc(-8,6);if(zn('pec_inf'))s+=pc(-11,5);
  if(zn('dorsal'))s+=pg([ad(J.shR,J.d,-4),ad(J.shL,J.d,-4),ad(J.hp,J.d,9)],M,3);
  if(zn('trap_sup','trap_med','romboides'))s+=pg([ad(J.shR,J.d,-.5),ad(J.shL,J.d,-.5),ad(J.sh,J.d,-10)],M,3)+ln(J.sh,ad(J.sh,J.hd,4),5,M);
  if(zn('lumbar'))s+=ln(ad(J.hp,J.d,3),ad(J.hp,J.d,12),6,M);
  if(zn('abs_sup','abs_inf'))s+=ln(ad(J.hp,J.d,zn('abs_inf')?5:11),ad(J.hp,J.d,L.tor*(P.ktor??1)-(zn('abs_sup')?14:20)),8,M);
  if(zn('oblicuos'))s+=ln(ad(ad(J.hp,J.d,6),J.n,6.5),ad(ad(J.hp,J.d,15),J.n,7),4,M)+ln(ad(ad(J.hp,J.d,6),J.n,-6.5),ad(ad(J.hp,J.d,15),J.n,-7),4,M)}
 else{if(g==='pecho')s+=pc(-7,8);if(g==='espalda')s+=pg([ad(J.shR,J.d,-2),ad(J.shL,J.d,-2),ad(J.hp,J.d,8)],M,3);if(g==='abdomen')s+=ln(ad(J.hp,J.d,6),ad(J.hp,J.d,L.tor*(P.ktor??1)-14),10,M)}
 s+=sg(J.sh,J.hdc,6,5.4,F)+ci(J.hdc,L.hd,F,1);
 const ba=mc('biceps','bic_largo','bic_corto','braquial','tri_largo','tri_lat','tri_med')===M||(!z&&g==='triceps')?M:F,an=mc('antebrazos','flexores','extensores','braqrad');
 const brazo=(a,e,h)=>sg(a,e,7.6,6,ba,1)+sg(e,h,6.2,4.6,an,1)+ci(J.mano(h,e),3.2,F,1);
 s+=brazo(J.shL,J.ef,J.hf)+brazo(J.shR,J.en,J.hn);
 if(z?zn('delt_ant','delt_lat','delt_post'):g==='hombros')s+=ci(J.shR,5.5,M)+ci(J.shL,5.5,M);
 return s}
function cuerpoT(J,g,P){const{F,M}=C;let s='';const ang=Math.atan2(J.n[1],J.n[0])/R;
 if(P.cab==='atras')s+=ci(ad(J.hp,J.d,11),L.hd,F);
 if(P.piern==='sent')s+=ln(J.hpR,ad(J.hpR,J.d,22),10,F)+ln(J.hpL,ad(J.hpL,J.d,22),10,F);
 if(P.piern==='banco')s+=ln(ad(J.hp,J.n,11),[J.hp[0]+15,PISO],8,F)+ln(ad(J.hp,J.n,-11),[J.hp[0]-15,PISO],8,F)+ci(ad(ad(J.hp,J.n,12),J.d,-4),5.5,F)+ci(ad(ad(J.hp,J.n,-12),J.d,-4),5.5,F);
 const br=(a,e,h)=>ln(a,e,7,F)+ln(e,h,6,F)+ci(J.mano(h,e),3.2,F);
 s+=br(J.shL,J.ef,J.hf)+br(J.shR,J.en,J.hn);
 s+=el(J.hp,17,8.5,F,ang);
 if(g==='pecho')s+=el(ad(ad(J.hp,J.n,6.5),J.d,P.cab==='atras'?-1:2),5.5,4,M,ang)+el(ad(ad(J.hp,J.n,-6.5),J.d,P.cab==='atras'?-1:2),5.5,4,M,ang);
 if(g==='hombros')s+=ci(J.shR,5,M)+ci(J.shL,5,M);
 if(P.cab!=='atras')s+=ci(J.hp,L.hd,F)+ci(ad(J.hp,J.d,6.5),2,F);
 return s}

/* ---------- posturas base ---------- */
const X=(...o)=>Object.assign({},...o);
const PIE={h:[100,75.5],t:0,pn:[104,123],pf:[97,123]};                 // de pie, mirando a la derecha
const PIEF={v:'f',h:[100,75.5],t:0,pn:[109,123]};                        // de pie, de frente
const BANCO={h:[112,92],t:-90,pn:[127,123],pf:[123,123]};               // acostado boca arriba en banco plano
const eBanco=()=>E.pad([54,100],[128,100],6)+E.pata([62,100])+E.pata([120,100]);
const SENT={h:[98,96],t:-4,pn:[126,123],pf:[121,123]};                   // sentado en banco o máquina
const eAsiento=(x1,x2,y,resp)=>E.pad([x1,y],[x2,y],6)+E.pata([(x1+x2)/2,y])+(resp?E.pad([x1-1,y-3],[x1-5,resp],6):'');
const INCL={h:[110,93],t:-60,pn:[129,123],pf:[125,123]};
const eIncl=J=>{const n=J.n,d=J.d;return E.pad(ad(ad(J.hp,n,-9),d,-3),ad(ad(J.hp,n,-9),d,40),6)+E.pad([100,101],[124,101],6)+E.pata([112,101])+E.pata([84,92])};
const SUELO={h:[96,117],t:-90,pn:[124,123],pf:[120,123],hd:0};
const AGACH={h:[80,74],t:60,pn:[100,123],pf:[94,123]};                  // inclinado hacia adelante
const torre=(x,yp,lado)=>E.torre(x,yp-6)+E.polea([x+(lado||-1)*4,yp])+E.pila(x,PISO-26,6);

/* ---------- ejercicios ---------- */
const EJ={
/* PECHO */
'Press banca plano':{a:X(BANCO,{mn:[92,84]}),b:{mn:[81,57]},e:J=>[eBanco(),E.disco(J.hn)],p:['Empujá la barra hacia arriba','Bajá lento hasta el pecho'],tip:'Escápulas juntas y pies firmes en el piso.'},
'Press banca inclinado':{a:X(INCL,{mn:[93,67]}),b:{mn:[85,41]},e:J=>[eIncl(J),E.disco(J.hn)],p:['Empujá hacia arriba','Bajá a la parte alta del pecho'],tip:'Banco a 30–45°. Codos un poco por debajo de los hombros.'},
'Press banca declinado':{a:X(BANCO,{h:[112,88],t:-104,pn:[138,106],pf:[134,106],mn:[95,88]}),b:{mn:[86,62]},e:J=>[E.pad([52,108],[128,88],6)+E.pata([64,105])+E.pata([118,91])+E.rodillo([142,102])+E.fr([142,102],[142,PISO]),E.disco(J.hn)],p:['Empujá hacia arriba','Bajá a la parte baja del pecho'],tip:'Piernas trabadas en el rodillo. Bajá controlando.'},
'Press con mancuernas':{a:X(BANCO,{mn:[94,86]}),b:{mn:[82,57]},e:J=>[eBanco(),E.manc(J.hn)],p:['Empujá y juntá arriba','Bajá abriendo los codos'],tip:'Las mancuernas bajan hasta la altura del pecho.'},
'Press inclinado con mancuernas':{a:X(INCL,{mn:[95,69]}),b:{mn:[85,41]},e:J=>[eIncl(J),E.manc(J.hn)],p:['Empujá hacia arriba','Bajá controlando'],tip:'Banco a 30–45°. Muñecas firmes sobre los codos.'},
'Aperturas con mancuernas':{v:'t',a:{h:[100,88],t:0,cab:'atras',piern:'banco',mn:[142,96]},b:{mn:[104,54]},e:J=>[E.caja(90,96,20,30)+E.pad([84,97],[116,97],5),E.manc(J.hn)+E.manc(J.hf)],p:['Cerrá como abrazando un árbol','Abrí lento, codos apenas flexionados'],tip:'Vista desde los pies del banco. No bajes más allá de la línea de los hombros.'},
'Peck deck (mariposa)':{v:'f',a:{h:[100,94],t:0,kth:.3,pn:[110,123],codo:[131,61],mn:[131,44]},b:{codo:[104,62],mn:[104,45]},e:J=>[E.pad([84,100],[116,100],7)+E.pata([100,100])+E.caja(87,52,26,42),E.pad(ad(J.hn,[0,-4]),ad(J.hn,[0,12]),6)+E.pad(ad(J.hf,[0,-4]),ad(J.hf,[0,12]),6)],p:['Juntá los brazos adelante','Abrí lento hasta sentir el estiramiento'],tip:'Espalda pegada al respaldo. Codos a la altura de los hombros.'},
'Cruce de poleas':{v:'f',a:X(PIEF,{pn:[114,123],mn:[144,44]}),b:{mn:[106,84]},e:J=>[torre(186,10,-1)+torre(14,10,1),E.cable([182,10],J.hn)+E.cable([18,10],J.hf)],p:['Bajá y cruzá las manos adelante','Volvé lento, brazos semiflexionados'],tip:'Un pie adelante, torso apenas inclinado.'},
'Press convergente':{a:X(SENT,{h:[94,95],t:-6,mn:[106,66],kua:.6}),b:{mn:[134,64],kua:1},e:J=>[eAsiento(84,112,101,56)+E.torre(70,20),E.palanca([84,26],J.hn)+E.manija(ad(J.hn,[0,-5]),ad(J.hn,[0,5]))],p:['Empujá hacia adelante','Volvé lento hasta el pecho'],tip:'Espalda pegada al respaldo. Manijas a la altura del pecho.'},
'Fondos en paralelas':{a:{h:[90,55],t:14,pn:[72,96],pf:[70,94],mn:[102,56]},b:{h:[87,72],pn:[70,113],pf:[68,111]},e:J=>[E.fr([92,58],[122,58],4)+E.pata([118,58]),''],p:['Empujá hasta estirar los brazos','Bajá con el torso inclinado'],tip:'Inclinate hacia adelante para trabajar pecho.'},
'Flexiones de brazos':{a:{h:[93,103],t:68,pn:[50,121],pf:[50,121],mn:[122,122],sl:1},b:{h:[97,115],t:83},p:['Empujá el piso','Bajá con el cuerpo recto'],tip:'Cuerpo como una tabla: sin hundir la cadera.',e:()=>['','']},
/* ESPALDA */
'Dominadas':{v:'f',a:X(PIEF,{h:[100,77],kth:.85,ksh:.85,pn:[106,117],mn:[128,10]}),b:{h:[100,56],pn:[106,96]},e:()=>[E.barraFija(40,160,8),''],p:['Subí hasta pasar el mentón','Bajá lento hasta estirar'],tip:'Vista de espalda. Llevá los codos hacia abajo y atrás.'},
'Jalón al pecho':{v:'f',a:{h:[100,94],t:0,kth:.3,pn:[110,123],mn:[130,22]},b:{mn:[124,58]},e:J=>[E.pad([84,100],[116,100],7)+E.pata([100,100])+E.fr([100,-4],[100,4])+E.polea([100,-2]),E.cable([100,-2],[(J.hn[0]+J.hf[0])/2,J.hn[1]])+E.barraF(J.hf,J.hn,10)+E.pad([84,86],[90,86],7)+E.pad([110,86],[116,86],7)],p:['Tirá la barra al pecho','Subí lento sin soltar la tensión'],tip:'Vista de espalda. Pecho arriba, codos hacia abajo.'},
'Jalón tras nuca':{v:'f',a:{h:[100,94],t:0,kth:.3,pn:[110,123],mn:[130,22]},b:{mn:[126,44]},e:J=>[E.pad([84,100],[116,100],7)+E.pata([100,100])+E.fr([100,-4],[100,4])+E.polea([100,-2]),E.cable([100,-2],[(J.hn[0]+J.hf[0])/2,J.hn[1]])+E.barraF(J.hf,J.hn,10)],p:['Bajá la barra detrás de la nuca','Subí lento'],tip:'Solo con buena movilidad de hombros; si molesta, hacelo al pecho.'},
'Remo con barra':{a:X(AGACH,{t:58,mn:[115,96]}),b:{mn:[100,76]},e:J=>['',E.disco(J.hn)],p:['Tirá la barra al ombligo','Bajá con la espalda recta'],tip:'Rodillas flexionadas y torso inclinado unos 45°.'},
'Remo con mancuerna':{a:{h:[80,80],t:82,pn:[92,123],pf:[58,92],slf:-1,mn:[114,108],mf:[114,96],saf:1},b:{mn:[100,84]},e:J=>[E.pad([50,99],[118,99],6)+E.pata([58,99])+E.pata([112,99]),E.manc(J.hn,90)],p:['Tirá la mancuerna a la cadera','Bajá estirando el brazo'],tip:'Una rodilla y una mano en el banco. Espalda plana.'},
'Remo en polea baja':{a:{h:[88,106],t:22,pn:[134,104],pf:[132,104],mn:[146,94]},b:{t:-6,mn:[112,92]},e:J=>[E.pad([66,112],[104,112],6)+E.fr([60,118],[160,118],2)+E.fr([140,92],[140,118],4)+E.torre(176,96)+E.polea([172,100]),E.cable([172,100],J.hn)+E.manija(ad(J.hn,[0,-4]),ad(J.hn,[0,4]))],p:['Tirá al abdomen, pecho afuera','Estirá adelante sin curvar la espalda'],tip:'Rodillas apenas flexionadas. El torso casi no se mueve.'},
'Remo en máquina':{a:X(SENT,{h:[90,96],t:8,mn:[138,68]}),b:{mn:[110,72]},e:J=>[eAsiento(80,104,102)+E.pad([114,58],[114,82],7)+E.pata([114,82]),E.palanca([150,24],J.hn)+E.manija(ad(J.hn,[0,-5]),ad(J.hn,[0,5]))],p:['Tirá los codos hacia atrás','Estirá lento adelante'],tip:'Pecho apoyado en el respaldo. Juntá las escápulas.'},
'Pull-over en polea':{a:X(PIE,{h:[96,75],t:20,mn:[140,30]}),b:{mn:[114,77]},e:J=>[torre(176,14,-1),E.cable([172,14],J.hn)+E.manija(ad(J.hn,[-4,0]),ad(J.hn,[4,0]))],p:['Bajá la barra con brazos estirados','Volvé arriba lento'],tip:'Brazos casi rectos todo el recorrido.'},
'Peso muerto':{a:{h:[83,95],t:56,pn:[104,123],pf:[99,123],mn:[110,113]},b:X(PIE,{mn:[102,77]}),e:J=>['',E.disco(J.hn)],p:['Empujá el piso y pará el cuerpo','Bajá con la barra pegada a las piernas'],tip:'Espalda recta siempre. La barra cerca del cuerpo.'},
'Hiperextensiones':{a:{h:[100,78],t:160,pn:[68,110],pf:[66,110],mr:[-6,9]},b:{t:46},e:()=>[E.fr([60,124],[110,86],4)+E.pad([100,82],[110,94],8)+E.rodillo([64,116]),''],p:['Subí hasta alinear con las piernas','Bajá lento'],tip:'No pases de la línea del cuerpo arriba.'},
/* HOMBROS */
'Press militar':{a:X(PIE,{mn:[108,42]}),b:{mn:[101,9]},e:J=>['',E.disco(J.hn)],p:['Empujá por encima de la cabeza','Bajá a la altura del mentón'],tip:'Abdomen firme, sin arquear la espalda.'},
'Press con mancuernas sentado':{a:X(SENT,{h:[96,96],t:0,mn:[106,62]}),b:{mn:[99,29]},e:J=>[eAsiento(84,112,102,52),E.manc(J.hn)],p:['Empujá hacia arriba','Bajá a la altura de las orejas'],tip:'Espalda apoyada en el respaldo.'},
'Press Arnold':{v:'f',a:{h:[100,96],t:0,kth:.3,pn:[110,123],mn:[106,52]},b:{mn:[118,28]},e:J=>[E.pad([86,101],[114,101],7),E.manc(J.hn,90)+E.manc(J.hf,90)],p:['Subí girando las palmas hacia adelante','Bajá girando hasta mirarte'],tip:'Empezá con las palmas mirándote y terminá mirando adelante.'},
'Vuelos laterales':{v:'f',a:X(PIEF,{mn:[116,78]}),m:{mn:[136,62]},b:{mn:[144,44]},e:J=>['',E.manc(J.hn)+E.manc(J.hf)],p:['Subí los brazos a los costados','Bajá lento'],tip:'Hasta la altura de los hombros, codos apenas flexionados.'},
'Vuelos frontales':{a:X(PIE,{mn:[104,77]}),m:{mn:[126,68]},b:{mn:[134,40]},e:J=>['',E.manc(J.hn)],p:['Subí el brazo adelante','Bajá controlando'],tip:'Hasta la altura de los hombros. Sin balancear.'},
'Pájaros (posterior)':{v:'f',a:{h:[100,78],t:0,ktor:.36,khd:.1,pn:[114,123],mn:[107,100]},b:{mn:[146,76]},e:J=>['',E.manc(J.hn)+E.manc(J.hf)],p:['Abrí los brazos hacia los costados','Bajá lento'],tip:'Torso inclinado casi paralelo al piso. Codos apenas flexionados.'},
'Face pull':{a:X(PIE,{mn:[134,40]}),b:{mn:[110,31]},e:J=>[torre(176,34,-1),E.cable([172,34],J.hn)+ln(J.hn,ad(J.hn,[-1,6]),2,C.EQ)],sa:-1,p:['Tirá la soga hacia la cara','Estirá lento'],tip:'Codos altos y abiertos. Juntá las escápulas.'},
'Remo al mentón':{v:'f',a:X(PIEF,{mn:[108,76]}),b:{mn:[106,38]},e:J=>['',E.barraF(J.hf,J.hn,20)],p:['Subí la barra hasta el pecho','Bajá lento'],tip:'Codos por encima de las manos, sin pasar los hombros.'},
'Encogimientos (trapecio)':{v:'f',a:X(PIEF,{mr:[-34,13]}),b:{se:6},e:J=>['',E.manc(J.hn)+E.manc(J.hf)],p:['Subí los hombros a las orejas','Bajá lento'],tip:'Sin girar los hombros, solo arriba y abajo.'},
/* BÍCEPS */
'Curl con barra':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>['',E.disco(J.hn)],p:['Subí la barra doblando los codos','Bajá lento hasta estirar'],tip:'Codos quietos pegados al cuerpo.'},
'Curl con barra Z':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>['',E.disco(J.hn,8)],p:['Subí doblando los codos','Bajá lento'],tip:'La barra Z cuida las muñecas. Codos quietos.'},
'Curl con mancuernas':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>['',E.manc(J.hn)],p:['Subí girando la palma hacia arriba','Bajá lento'],tip:'Alterná brazos o los dos juntos. Sin balancear.'},
'Curl martillo':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>{const v=sub(J.hn,J.en);return ['',E.manc(J.hn,Math.atan2(v[0],-v[1])/R+90)]},p:['Subí con la palma mirando adentro','Bajá lento'],tip:'Agarre neutro, como sosteniendo un martillo.'},
'Curl concentrado':{a:{h:[88,98],t:38,pn:[122,123],pf:[116,123],mn:[113,116]},m:{mn:[128,98]},b:{mn:[118,76]},e:J=>[eAsiento(64,96,104),E.manc(J.hn)],p:['Subí la mancuerna al hombro','Bajá estirando del todo'],tip:'Codo apoyado en la cara interna del muslo.'},
'Curl en banco Scott':{a:X(SENT,{h:[90,97],t:14,mn:[124,92]}),m:{mn:[130,74]},b:{mn:[110,61]},e:J=>[eAsiento(76,100,103)+E.pad([102,68],[120,82],8)+E.fr([112,78],[112,PISO]),E.disco(J.hn,8)],p:['Subí doblando los codos','Bajá lento sin estirar de golpe'],tip:'Brazos bien apoyados en el atril.'},
'Curl en polea':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>[E.torre(160,112)+E.polea([156,118]),E.cable([156,118],J.hn)+E.manija(ad(J.hn,[-4,0]),ad(J.hn,[4,0]))],p:['Subí doblando los codos','Bajá lento'],tip:'Codos quietos. Tensión constante del cable.'},
/* TRÍCEPS */
'Press francés':{a:X(BANCO,{mn:[64,74]}),m:{mn:[62,56]},b:{mn:[76,49]},e:J=>[eBanco(),E.disco(J.hn,8)],p:['Estirá los brazos hacia arriba','Bajá la barra hacia la frente'],tip:'Solo se mueven los antebrazos; codos quietos.'},
'Extensión en polea con soga':{a:X(PIE,{t:8,mn:[113,50]}),m:{mn:[119,64]},b:{mn:[106,79]},e:J=>[torre(150,4,-1),E.cable([146,4],J.hn)+ln(J.hn,ad(J.hn,[-2,6]),2.5,C.EQ)+ln(J.hn,ad(J.hn,[2,6]),2.5,C.EQ)],p:['Empujá la soga hacia abajo','Subí lento hasta el pecho'],tip:'Codos pegados al cuerpo. Abrí la soga abajo.'},
'Extensión en polea con barra':{a:X(PIE,{t:8,mn:[113,50]}),m:{mn:[119,64]},b:{mn:[106,79]},e:J=>[torre(150,4,-1),E.cable([146,4],J.hn)+E.manija(ad(J.hn,[-5,0]),ad(J.hn,[5,0]))],p:['Empujá la barra hacia abajo','Subí lento'],tip:'Codos quietos a los costados.'},
'Extensión por encima de la cabeza':{a:X(PIE,{mn:[89,38]}),m:{mn:[82,24]},b:{mn:[97,9]},e:J=>['',E.manc(J.hn,0)],p:['Estirá los brazos arriba','Bajá la mancuerna detrás de la cabeza'],tip:'Codos apuntando al techo, cerca de la cabeza.'},
'Patada de tríceps':{a:{h:[80,80],t:82,pn:[92,123],pf:[58,92],slf:-1,mn:[96,92],mf:[114,96]},m:{mn:[84,89]},b:{mn:[79,79]},e:J=>[E.pad([50,99],[118,99],6)+E.pata([58,99])+E.pata([112,99]),E.manc(J.hn)],p:['Estirá el brazo hacia atrás','Volvé lento a 90°'],tip:'El codo queda fijo, alto y pegado al cuerpo.'},
'Fondos entre bancos':{a:{h:[86,92],t:2,pn:[142,121],pf:[138,121],mn:[80,92]},b:{h:[88,108]},e:()=>[E.pad([46,96],[84,96],6)+E.pata([52,96])+E.pata([80,96]),''],p:['Empujá hasta estirar los brazos','Bajá doblando los codos'],tip:'Espalda cerca del banco. Codos hacia atrás.'},
'Press cerrado':{a:X(BANCO,{mn:[92,84]}),b:{mn:[81,57]},e:J=>[eBanco(),E.disco(J.hn)],p:['Empujá hacia arriba','Bajá con los codos pegados'],tip:'Manos al ancho de los hombros.'},
/* PIERNAS */
'Sentadilla':{a:X(PIE,{t:5,mr:[0,-7]}),b:{h:[80,100],t:40},e:J=>['',E.disco(ad(J.sh,J.n,-6))],sa:1,p:['Empujá el piso y subí','Bajá con la cola atrás'],tip:'Rodillas en línea con los pies. Espalda recta.'},
'Prensa':{a:{h:[84,106],t:-50,pn:[103,86],pf:[100,84],mn:[90,104]},b:{pn:[117,72],pf:[114,70]},e:J=>[E.pad([52,72],[80,108],7)+E.pad([80,110],[96,110],6)+E.fr([96,116],[170,40],2)+E.pata([88,110]),ln(ad(J.ann,[-9,-9]),ad(J.ann,[9,9]),5,C.EQ)],p:['Empujá la plataforma','Bajá hasta 90° de rodilla'],tip:'No trabes las rodillas arriba. Cola apoyada.'},
'Sillón de cuádriceps':{a:{h:[92,92],t:-8,pn:[116,115],mn:[96,98]},m:{pn:[133,108]},b:{pn:[139,93]},e:J=>[eAsiento(78,112,99,56),E.palanca([116,94],ad(J.ann,[1,4]))+E.rodillo(ad(J.ann,[1,4]),4.5)],p:['Estirá las piernas','Bajá lento'],tip:'Rodillas alineadas con el eje de la máquina.'},
'Camilla de isquiotibiales':{a:{h:[90,85],t:90,pn:[43,86],pf:[43,86],mn:[128,100],hd:-25},m:{pn:[55,66]},b:{pn:[76,63]},e:J=>[E.pad([36,94],[134,94],6)+E.pata([44,94])+E.pata([126,94]),E.palanca([66,96],ad(J.ann,[0,-4]))+E.rodillo(ad(J.ann,[0,-4]),4.5)],p:['Llevá los talones a la cola','Estirá lento'],tip:'Cadera pegada al banco.'},
'Estocadas':{a:X(PIE,{mr:[-34,1]}),b:{h:[98,98],pn:[126,123],pf:[66,121]},e:J=>['',E.manc(J.hn,0)],p:['Bajá con un paso largo','Empujá con la pierna de adelante'],tip:'La rodilla de adelante no pasa la punta del pie.'},
'Sentadilla búlgara':{a:{h:[96,80],t:4,pn:[122,123],pf:[62,92],mr:[-34,1]},b:{h:[94,99]},e:J=>[E.pad([40,97],[74,97],6)+E.pata([46,97])+E.pata([68,97]),E.manc(J.hn,0)],p:['Bajá la rodilla de atrás','Subí empujando con la de adelante'],tip:'Pie de atrás apoyado en el banco.'},
'Peso muerto rumano':{a:X(PIE,{mn:[102,77]}),b:{h:[84,73],t:72,mn:[116,104]},e:J=>['',E.disco(J.hn)],p:['Bajá llevando la cola atrás','Subí apretando glúteos'],tip:'Piernas casi rectas, barra pegada a las piernas.'},
'Sentadilla hack':{a:{h:[96,72],t:-20,pn:[114,118],pf:[110,118],mr:[2,5]},b:{h:[106,96]},e:J=>[E.fr([66,12],[112,124],4)+E.pad(ad(ad(J.hp,J.n,-9),J.d,-4),ad(ad(J.hp,J.n,-9),J.d,38),6),ln([100,124],[132,112],5,C.EQ)+E.rodillo(ad(J.sh,J.n,3),4.5)],p:['Empujá con todo el pie','Bajá hasta 90°'],tip:'Espalda apoyada todo el tiempo.'},
'Aductores':{v:'f',a:{h:[100,96],t:0,rod:[130,100],pn:[132,123],mn:[118,98]},b:{rod:[108,100],pn:[110,123]},e:J=>[E.pad([84,102],[116,102],7)+E.caja(86,58,28,40),E.rodillo(ad(J.kn,[-6,0]),4)+E.rodillo(ad(J.kf,[6,0]),4)],p:['Juntá las piernas','Abrí lento'],tip:'Espalda pegada al respaldo.'},
'Abductores':{v:'f',a:{h:[100,96],t:0,rod:[108,100],pn:[110,123],mn:[118,98]},b:{rod:[130,100],pn:[132,123]},e:J=>[E.pad([84,102],[116,102],7)+E.caja(86,58,28,40),E.rodillo(ad(J.kn,[6,0]),4)+E.rodillo(ad(J.kf,[-6,0]),4)],p:['Abrí las piernas','Cerrá lento'],tip:'Espalda pegada al respaldo.'},
/* GLÚTEOS */
'Hip thrust':{a:{h:[88,113],t:-42,pn:[121,122],pf:[117,122],mn:[88,103],hd:10},b:{h:[98,88],t:-90,hd:30,mn:[98,78]},e:J=>[E.pad([34,92],[70,92],6)+E.pata([40,92])+E.pata([64,92]),E.disco(ad(J.hp,J.n,11))],p:['Subí la cadera apretando glúteos','Bajá controlando'],tip:'Espalda alta apoyada en el banco. Mentón adentro.'},
'Puente de glúteo':{a:X(SUELO,{h:[94,117],pn:[121,123],pf:[117,123],mn:[100,122]}),b:{h:[94,103],t:-111,hd:21},e:()=>[E.colch(40,150),''],p:['Subí la cadera','Bajá lento'],tip:'Apretá glúteos arriba un segundo.'},
'Patada de glúteo en polea':{a:{h:[96,76],t:22,pn:[104,121],pf:[98,123],mn:[136,58]},b:{pn:[58,98]},e:J=>[E.torre(152,50)+E.polea([148,121])+E.fr([140,58],[152,58],3),E.cable([148,121],J.ann)],p:['Llevá la pierna atrás y arriba','Volvé lento'],tip:'Cadera quieta, sin arquear la espalda.'},
'Abducción en máquina':{v:'f',a:{h:[100,96],t:0,rod:[108,100],pn:[110,123],mn:[118,98]},b:{rod:[130,100],pn:[132,123]},e:J=>[E.pad([84,102],[116,102],7)+E.caja(86,58,28,40),E.rodillo(ad(J.kn,[6,0]),4)+E.rodillo(ad(J.kf,[-6,0]),4)],p:['Abrí las piernas','Cerrá lento'],tip:'Inclinate un poco adelante para más glúteo.'},
'Step up al cajón':{a:{h:[100,84],t:6,pn:[124,98],pf:[92,123],mr:[-34,1]},b:{h:[120,52],pf:[114,97]},e:J=>[E.caja(106,101,40,25),E.manc(J.hn,0)],p:['Subí empujando con la pierna de arriba','Bajá lento'],tip:'Todo el pie arriba del cajón.'},
/* PANTORRILLAS */
'Gemelos de pie':{a:X(PIE,{h:[100,72],pn:[104,118],pf:[98,118],pa:18,mr:[-30,6]}),b:{h:[100,64],pn:[104,111],pf:[98,111],pa:-30},e:J=>[E.caja(88,120,30,6)+E.fr([84,ad(J.sh,[0,-4])[1]],[84,PISO],4),E.pad(ad(J.sh,[-6,-5]),ad(J.sh,[6,-5]),6)],p:['Subí en puntas de pie','Bajá estirando los talones'],tip:'Rodillas estiradas. Pausa arriba.'},
'Gemelos sentado':{a:{h:[90,92],t:-2,pn:[116,117],pf:[112,117],pa:16,mn:[112,90]},b:{pn:[116,110],pf:[112,110],pa:-28},e:J=>[eAsiento(76,104,98)+E.caja(108,120,22,6),E.pad(ad(J.kn,[-6,-6]),ad(J.kn,[8,-6]),6)],p:['Subí los talones','Bajá estirando'],tip:'La almohadilla sobre los muslos, cerca de las rodillas.'},
'Gemelos en prensa':{a:{h:[84,106],t:-50,pn:[117,72],pf:[114,70],mn:[90,104],pa:20},b:{pn:[121,68],pf:[118,66],pa:-25},e:J=>[E.pad([52,72],[80,108],7)+E.pad([80,110],[96,110],6)+E.fr([96,116],[170,40],2)+E.pata([88,110]),ln(ad(J.ann,[-3,-14]),ad(J.ann,[14,3]),5,C.EQ)],p:['Empujá con las puntas','Volvé estirando'],tip:'Piernas casi rectas; solo se mueven los tobillos.'},
/* ABDOMEN */
'Crunch':{a:X(SUELO,{mr:[9,5]}),b:{t:-62,hd:15},e:()=>[E.colch(40,150),''],p:['Subí despegando los hombros','Bajá lento'],tip:'Manos en la nuca sin tirar del cuello.'},
'Crunch en polea':{a:{h:[96,97],t:12,pn:[72,121],pf:[70,121],mr:[8,4]},b:{t:100,hd:20},e:J=>[torre(160,6,-1)+E.colch(50,150),E.cable([156,6],J.hn)],p:['Encorvate llevando los codos a las rodillas','Volvé lento'],tip:'La cadera no se mueve; trabaja el abdomen.'},
'Elevación de piernas':{a:X(SUELO,{pn:[146,118],pf:[144,118],mn:[100,122]}),b:{pn:[102,70],pf:[100,70]},e:()=>[E.colch(40,160),''],p:['Subí las piernas estiradas','Bajá lento sin tocar el piso'],tip:'Zona lumbar pegada al piso.'},
'Rueda abdominal':{a:{h:[94,96],t:46,pn:[70,121],pf:[68,121],sl:1,mn:[120,108]},b:{h:[113,106],t:82,mn:[174,110]},e:J=>[E.colch(50,180),ci([J.hn[0],119],6.5,C.PL)+ci([J.hn[0],119],2,C.FL)],p:['Rodá hacia adelante','Volvé con el abdomen firme'],tip:'No dejes caer la cadera.'},
'Russian twist':{v:'f',a:{h:[100,112],t:-16,rod:[110,100],pn:[113,113],mn:[128,98],mf:[124,100]},b:{t:16,mn:[76,100],mf:[72,98]},e:J=>[E.colch(50,150),ci([(J.hn[0]+J.hf[0])/2,(J.hn[1]+J.hf[1])/2],6.5,C.PL)],p:['Girá hacia un lado','Girá hacia el otro'],tip:'Torso un poco atrás y pies despegados del piso.'},
'Oblicuos':{v:'f',a:X(PIEF,{t:-8,mr:[-34,13]}),b:{t:18},e:J=>['',E.manc(J.hn)],p:['Inclinate hacia el costado','Volvé al centro'],tip:'Sin girar el torso, solo de costado.'},
'Plancha':{a:{h:[92,110],t:77,pn:[46,121],pf:[46,121],mn:[140,121],sl:1},b:{h:[92,109]},T:[2.2,.3,2.2,.3],p:['Mantené el cuerpo recto','Respirá sin hundir la cadera'],tip:'Codos debajo de los hombros. Abdomen y glúteos firmes.',e:()=>[E.colch(40,160),'']},
'Plancha lateral':{v:'f',a:{h:[118,103],t:-70,pn:[162,116],pf:[160,121],kfa:.2,mr:[0,32],mf:[84,122]},b:{h:[118,102]},T:[2.2,.3,2.2,.3],p:['Mantené la cadera arriba','Respirá y aguantá'],tip:'Codo debajo del hombro. Cuerpo en línea recta de la cabeza a los pies.',e:()=>[E.colch(40,170),'']},
/* ANTEBRAZOS */
'Curl de muñeca':{a:{h:[88,96],t:30,pn:[122,123],pf:[117,123],mn:[124,92],mu:50},b:{mu:-45},e:J=>[eAsiento(64,98,102),E.disco(J.palma,7)],p:['Subí la barra con las muñecas','Bajá lento'],tip:'Antebrazos apoyados en los muslos; solo se mueve la muñeca.'},
'Curl invertido':{a:X(PIE,{mn:[103,77]}),m:{mn:[117,64]},b:{mn:[108,46]},e:J=>['',E.disco(J.hn)],p:['Subí con las palmas hacia abajo','Bajá lento'],tip:'Agarre por arriba de la barra. Codos quietos.'},
'Caminata del granjero':{a:X(PIE,{mr:[-34,1],pn:[116,123]}),m:{pn:[100,113],h:[100,74]},b:{pn:[86,123]},ci:1,per:1.5,e:J=>['',E.manc(J.hn,0)+E.manc(J.hf,0)],p:['Caminá derecho con peso en las manos','Hombros atrás, pasos cortos'],tip:'Mantené el abdomen firme y la mirada al frente.'},
/* CARDIO */
'Cinta':{a:{h:[100,74],t:10,pn:[100,120],pf:[100,120],mn:[110,70]},per:.75,fx:(P,q)=>{const c=Math.cos(q),s=Math.sin(q);P.pn=[100-22*c,Math.min(122,113-11*s)];P.pf=[100+22*c,Math.min(122,113+11*s)];P.mn=[106+12*c,66-3*c];P.mf=[106-12*c,66+3*c];P.h=[100,74-1.5*Math.abs(Math.cos(q))]},sa:1,e:()=>[E.fr([40,124],[160,124],5)+E.fr([160,124],[170,60],4)+E.fr([170,60],[156,62],4),''],p:['Corré con pasos cortos','Mirada al frente, hombros sueltos'],tip:'Empezá suave y subí la velocidad de a poco.'},
'Bicicleta fija':{a:{h:[90,72],t:38,pn:[110,104],mn:[132,66]},per:1.1,fx:(P,q)=>{P.pn=[110+9*Math.cos(q),104+9*Math.sin(q)];P.pf=[110-9*Math.cos(q),104-9*Math.sin(q)]},e:J=>[E.fr([88,80],[100,124],4)+E.pad([82,76],[96,76],6)+E.fr([128,62],[118,110],4)+E.fr([126,62],[136,62],4)+ci([124,110],13,C.EQ)+ci([124,110],9,C.FL)+E.fr([70,124],[150,124],4),ln([110,104],[J.ann[0],J.ann[1]],2,C.EQ)],p:['Pedaleá a ritmo parejo','Espalda larga, sin rebotar'],tip:'Asiento a la altura de la cadera.'},
'Elíptico':{a:{h:[98,66],t:6,pn:[100,114],mn:[124,58]},per:1.3,fx:(P,q)=>{const c=Math.cos(q),s=Math.sin(q);P.pn=[100+17*c,112+5*s];P.pf=[100-17*c,112-5*s];P.mn=[122-8*c,60];P.mf=[122+8*c,60]},e:J=>[E.fr([60,124],[150,124],5)+E.fr([146,124],[140,40],4)+ci([140,112],10,C.EQ),E.fr(J.hn,[140,96],2)]
 ,p:['Pasos largos y redondos','Empujá y tirá con los brazos'],tip:'Talones apoyados en los pedales.'},
'Remo ergómetro':{a:{h:[106,110],t:26,pn:[132,112],pf:[130,112],mn:[148,96]},b:{h:[84,110],t:-22,mn:[94,86]},ci:0,per:2.4,e:J=>[E.fr([40,118],[150,118],3)+ci([166,106],12,C.EQ)+ci([166,106],8,C.FL)+E.pad(ad(J.hp,[-9,6]),ad(J.hp,[9,6]),5)+E.fr([136,104],[136,118],4),E.cable([158,104],J.hn)+E.manija(ad(J.hn,[0,-4]),ad(J.hn,[0,4]))],p:['Empujá con las piernas, después tirá','Volvé estirando brazos y luego piernas'],tip:'Piernas → espalda → brazos, y al revés para volver.'},
'Escaladora':{a:{h:[96,68],t:12,pn:[104,108],mn:[124,62]},per:1.4,fx:(P,q)=>{const s=Math.sin(q);P.pn=[106,112-10*s];P.pf=[100,112+10*s];P.h=[96,68]},e:()=>[E.fr([70,124],[150,124],5)+E.fr([140,124],[132,56],4)+E.fr([132,56],[120,60],4)+E.caja(90,116,30,6),''],p:['Subí escalón por escalón','Apoyá todo el pie'],tip:'No te cuelgues de las barandas.'},
'Soga':{v:'f',a:X(PIEF,{mn:[124,78]}),per:.8,fx:(P,q)=>{const j=Math.max(0,Math.sin(q))*6;P.h=[100,75.5-j];P.pn=[109,123-j];P._q=q},e:(J,E2,P)=>{const q=P._q||0,cy=J.hp[1]-30+Math.cos(q)*62,path=`<path d="M${f1(J.hf[0])} ${f1(J.hf[1])} Q100 ${f1(cy)} ${f1(J.hn[0])} ${f1(J.hn[1])}" fill="none" stroke="${C.EQ}" stroke-width="1.5"/>`;return Math.sin(q)>0?[path,'']:['',path]},p:['Saltá apenas, con las puntas','Girá la soga con las muñecas'],tip:'Saltos bajos y rodillas sueltas.'}
};

/* ---------- motor ---------- */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
const POR_ID={};for(const n in EJ){POR_ID['e_'+slug(n)]=EJ[n];EJ[n].nom=n}
function lerp(a,b,u){if(typeof a==='number'&&typeof b==='number')return a+(b-a)*u;if(Array.isArray(a)&&Array.isArray(b))return a.map((x,i)=>x+(b[i]-x)*u);return u<.5?a:b}
function pose(Dd,u){const A=X({v:Dd.v,sa:Dd.sa,sl:Dd.sl},Dd.a),B=X(A,Dd.b||{}),M=Dd.m?X(A,Dd.m):null,P={};
 for(const k in B){const b=B[k],a=A[k]!==undefined?A[k]:(typeof b==='number'?(/^k/.test(k)?1:0):b);if(M&&M[k]!==undefined&&(Dd.m[k]!==undefined))P[k]=u<.5?lerp(a,M[k],u*2):lerp(M[k],b,(u-.5)*2);else P[k]=lerp(a,b,u)}
 for(const k in P)if(P[k]===undefined)delete P[k];return P}
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function estado(Dd,t){if(Dd.fx||Dd.ci!==undefined){const per=Dd.per||1.2,q=2*Math.PI*t/per;return {u:.5-.5*Math.cos(q),q,f:0}}
 const T=Dd.T||[1.1,.35,1.7,.15],tot=T[0]+T[1]+T[2]+T[3];let x=t%tot;
 if(x<T[0])return {u:ease(x/T[0]),f:0};x-=T[0];if(x<T[1])return {u:1,f:0};x-=T[1];if(x<T[2])return {u:1-ease(x/T[2]),f:1};return {u:0,f:1}}
function cuadro(Dd,g,t){const st=estado(Dd,t);const P=pose(Dd,st.u);
 if(Dd.ci){const Q=pose(Dd,1-st.u);P.pf=Q.pn;if(Q.mn)P.mf=Q.mn}
 if(Dd.fx)Dd.fx(P,st.q);
 const J=solve(P);J.mu=P.mu;
 if(P.mu!=null){const fd=uni(sub(J.hn,J.en)),a=Math.atan2(fd[0],-fd[1])/R+(P.mu||0),v=dir(a);J.palma=ad(J.hn,v,5)}
 ZN=Dd._zn||(Dd._zn=new Set(window.MU?MU.dePara('e_'+slug(Dd.nom),'')[0]:[]));
 const e=Dd.e?Dd.e(J,E,P):['',''];
 const body=J.v==='s'?cuerpoS(J,g,P):J.v==='t'?cuerpoT(J,g,P):cuerpoF(J,g,P);
 const mano=P.mu!=null?ln(J.hn,J.palma,4,C.F):'';
 const piso=(J.v==='t'&&P.cab!=='atras')?'':ln([6,PISO+1.5],[194,PISO+1.5],1.2,'var(--axis)').replace('<line','<line class="piso"');
 return {svg:OL+piso+e[0]+'<g filter="url(#anol)">'+body+mano+'</g>'+e[1],f:st.f}}
const OL='<defs><filter id="anol" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius=".9" result="d"/><feFlood style="flood-color:var(--figo)"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';

const VB='0 -6 200 140';
function tiene(id){return !!POR_ID[id]}
const ENC={};
function mini(id,g,w){const Dd=POR_ID[id];if(!Dd)return '';const t=Dd.fx||Dd.ci!==undefined?(Dd.per||1.2)*.3:1.45;
 return `<svg class="anmini" data-id="${id}"${ENC[id]?' data-ok="1"':''} viewBox="${ENC[id]||VB}" width="${w||72}" height="${Math.round((w||72)*.7)}" aria-hidden="true">${cuadro(Dd,g,t).svg}</svg>`}
function video(id,g){const Dd=POR_ID[id];if(!Dd)return '';
 return `<div class="anv" data-id="${id}" data-g="${g}" onclick="AN.pausa(this)"><svg viewBox="${VB}" aria-label="Cómo se hace: ${Dd.nom}">${cuadro(Dd,g,0).svg}</svg><div class="anpaso"><span class="anf">${Dd.p[0]}</span><span class="anpp">⏸ En pausa</span></div><div class="anbar"><i></i></div></div><p class="antip">💡 ${Dd.tip}</p>`}
const VIVOS=new Set();let raf=0;
function tick(now){raf=0;const fuera=[];
 VIVOS.forEach(el=>{if(!el.isConnected){fuera.push(el);return}if(el._pausa)return;
  const Dd=POR_ID[el.dataset.id];const t=(now-el._t0)/1000;const c=cuadro(Dd,el.dataset.g,t);el._svg.innerHTML=c.svg;
  const ciclo=Dd.fx||Dd.ci!==undefined;const tf=ciclo?0:c.f;if(el._fase!==tf){el._fase=tf;el._txt.textContent=Dd.p[tf]}
  const dur=ciclo?6.6:2*((Dd.T||[1.1,.35,1.7,.15]).reduce((a,b)=>a+b,0));el._bar.style.width=((t%dur)/dur*100).toFixed(1)+'%'});
 fuera.forEach(el=>VIVOS.delete(el));if(VIVOS.size)raf=requestAnimationFrame(tick)}
function caja(sv,k){for(const c of sv.children){if(c.classList.contains('piso'))continue;let b;try{b=c.getBBox()}catch(e){continue}if(!b.width&&!b.height)continue;k[0]=Math.min(k[0],b.x);k[1]=Math.min(k[1],b.y);k[2]=Math.max(k[2],b.x+b.width);k[3]=Math.max(k[3],b.y+b.height)}return k}
function marco(k,asp,pad,top){let[x1,y1,x2,y2]=k;if(x1>x2)return null;y1-=top||0;x1-=pad;x2+=pad;y1-=pad;y2=Math.min(y2+pad-1,PISO+4);let w=x2-x1,h=y2-y1;if(w/h<asp){const nw=h*asp;x1-=(nw-w)/2;w=nw}else{const nh=w/asp;y1-=(nh-h);h=nh}return [x1,y1,w,h].map(v=>Math.round(v)).join(' ')}
const ENCV={};
function encuadrar(){document.querySelectorAll('svg.anmini:not([data-ok])').forEach(sv=>{const id=sv.dataset.id;if(!ENC[id]){const m=marco(caja(sv,[1e9,1e9,-1e9,-1e9]),10/7,6);if(!m)return;ENC[id]=m}sv.setAttribute('viewBox',ENC[id]);sv.dataset.ok=1})}
function encuadrarV(el){const id=el.dataset.id,sv=el.querySelector('svg'),Dd=POR_ID[id];if(!ENCV[id]){const k=[1e9,1e9,-1e9,-1e9];const ciclo=Dd.fx||Dd.ci!==undefined,dur=ciclo?(Dd.per||1.2):(Dd.T||[1.1,.35,1.7,.15]).reduce((a,b)=>a+b,0);
 for(let i=0;i<10;i++){sv.innerHTML=cuadro(Dd,el.dataset.g,dur*i/10).svg;caja(sv,k)}const m=marco(k,1.55,8,16);if(!m)return;ENCV[id]=m}sv.setAttribute('viewBox',ENCV[id])}
function arrancar(){encuadrar();document.querySelectorAll('.anv').forEach(el=>{if(VIVOS.has(el))return;encuadrarV(el);el._t0=performance.now();el._svg=el.querySelector('svg');el._txt=el.querySelector('.anf');el._bar=el.querySelector('.anbar i');el._fase=0;VIVOS.add(el)});if(VIVOS.size&&!raf)raf=requestAnimationFrame(tick)}
function pausa(el){el._pausa=!el._pausa;el.classList.toggle('pausado',el._pausa);if(el._pausa){el._tp=performance.now()}else{el._t0+=performance.now()-(el._tp||performance.now());if(!raf)raf=requestAnimationFrame(tick)}}
window.AN={tiene,mini,video,arrancar,pausa,cuadro:(n,g,t)=>cuadro(EJ[n],g,t),nombres:()=>Object.keys(EJ),VB};
})();
