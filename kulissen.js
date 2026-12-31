/* KULISSEN: schiefe Räume, satte dunkle Farben, harte Lichtflecken, schwarze Vordergründe.
   Jede Funktion liefert SVG für 960 x 400. DEKO sind Teile mit Tiefe (y). */
const N='#0c0613', O='stroke="#0f0816" stroke-opacity=".75" stroke-width="1.3" stroke-linejoin="round"';
const glanz=(f,e)=>e.includes(O)?V(f):f;
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${glanz(f,e)}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${glanz(f,e)}" ${e}/>`;
const T=(x,y,s,t,f='#fff',e='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="'Titan One',sans-serif" ${e}>${tr(t)}</text>`;
const G2=(id,a,b,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const schattenD=(x,w,y=332,s=70)=>P(`M${x} ${y}H${x+w}L${x+w+s} ${y+26}H${x+s*.6}Z`,N,'opacity=".32"');
const mehr=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const schatten=(x,w,y=332,s=70)=>P(`M${x} ${y}H${x+w}L${x+w+s} ${y+26}H${x+s*.6}Z`,N,'opacity=".5" filter="url(#w3)"');
/* Dielenboden mit Fluchtpunkt; Lichtfleck wird darauf gelegt */
const boden=(c1,c2,c3)=>'<clipPath id="bk"><path d="M0 345L150 286L800 292L960 345V400H0Z"/></clipPath><g clip-path="url(#bk)">'+P('M0 345L150 286L800 292L960 345V400H0Z',c1)+mehr(17,i=>{const a=150+i*41,b=(a-470)*2.6+470,c=(a+41-470)*2.6+470;return P(`M${a} 288H${a+41}L${c} 400H${b}Z`,[c1,c2,c1,c3][i%4])+P(`M${a+(i*13%30)} ${306+i*7%40}l${(a-470)*.045+34} 0 2 3h-38z`,N,'opacity=".2"')+P(`M${a} 288L${b} 400`,'none',`stroke="${N}" stroke-width="1.300" opacity=".5"`)+P(`M${a+1.500} 288L${b+4} 400`,'none','stroke="#fff" stroke-width=".8" opacity=".12"')})+R(0,284,960,116,N,'filter="url(#holz)" opacity=".55"')+strich('M0 346L150 288L800 294L960 346',N,18,'opacity=".6" filter="url(#w9)"')+'</g>';
const licht=(d,f='#ffd58a',o=.38)=>P(d,f,`opacity="${o*1.15}" filter="url(#w3)"`);
/* Raum: Rückwand, zwei Seitenwände, Decke mit Balken */
const innen=o=>`<defs><radialGradient id="dunkel" cx="${o.lx||.5}" cy=".52" r=".68"><stop offset=".35" stop-color="${N}" stop-opacity="0"/><stop offset="1" stop-color="${N}" stop-opacity=".6"/></radialGradient>${o.defs||''}</defs>`
 +P('M150 58L800 40V292L150 286Z',V(o.wand))+P('M0 0L150 58V286L0 345Z',W(o.links))+P('M960 0L800 40V292L960 345Z',V(o.rechts))+P('M0 0H960L800 40L150 58Z',o.decke)
 +P(`M150 206L800 208V292L150 286Z`,o.sockel)+P('M0 236L150 206V286L0 345Z',N,'opacity=".28"')+P('M960 240L800 208V292L960 345Z',N,'opacity=".28"')
 +P('M150 202L800 204V211L150 209Z',o.leiste)+P('M0 230L150 202V209L0 239Z',o.leiste)+P('M960 233L800 204V211L960 242Z',o.leiste)
 +P('M142 54L156 60V288L142 291ZM796 42L808 38V296L796 292Z',o.balken)+P('M150 52L800 34V48L150 66Z',o.balken)+P('M250 0H300L330 54L306 55ZM620 0H674L640 45L614 46Z',o.balken)
 +mehr(9,i=>P(`M${186+i*70} 212v74`,'none',`stroke="${N}" stroke-width="2" opacity=".35"`))
 
 +strich('M150 58V286M800 40V292M150 58L800 40',N,16,'opacity=".5" filter="url(#w9)"')+R(0,0,960,346,N,'filter="url(#flecken)" opacity=".5"')+R(0,0,960,346,N,'filter="url(#korn)" opacity=".28"')
 +mehr(9,i=>P(`M${188+i*70} 214v70`,'none','stroke="#fff" stroke-width="1" opacity=".12"'))+P('M150 201L800 203','none','stroke="#fff" stroke-width="1.200" opacity=".35"')+boden(...o.boden)+P('M150 280L800 286V293L150 287Z',o.balken)+P('M0 337L150 280V287L0 346ZM960 337L800 286V293L960 346Z',o.balken);
const dunkel=R(0,0,960,400,'url(#dunkel)');
const strasse=R(0,0,960,300,N,'filter="url(#flecken)" opacity=".4"')+R(0,284,960,116,N,'filter="url(#korn)" opacity=".5"')+R(0,284,960,116,N,'filter="url(#flecken)" opacity=".6"');
/* Türen auf der linken und rechten Seitenwand */
const tL=(f,t='',r='#22152f')=>P('M16 341V70L120 92V300Z',r)+P('M27 335V86L110 104V302Z',f,O)+P('M27 335V86L42 90V329Z',N,'opacity=".3"')+P('M54 112L96 120V190L54 192ZM54 208L96 206V290L54 308Z',N,'opacity=".18"')+`<circle cx="99" cy="205" r="6" fill="#ffcf5a" ${O}/>`+t;
const tR=(f,t='',r='#22152f')=>P('M808 296V84L934 54V340Z',r)+P('M819 299V97L922 74V334Z',f,O)+P('M819 299V97L834 94V304Z',N,'opacity=".25"')+P('M848 116L904 106V186L848 188ZM848 204L904 204V308L848 290Z',N,'opacity=".18"')+`<circle cx="834" cy="206" r="6" fill="#ffcf5a" ${O}/>`+t;
const tuer=(x,y,w,h,f)=>P(`M${x-9} ${y+h}L${x-3} ${y-10}L${x+w+8} ${y-5}L${x+w+10} ${y+h}Z`,'#22152f')+P(`M${x} ${y+h}L${x+5} ${y}L${x+w} ${y+4}L${x+w+2} ${y+h}Z`,f,O)+P(`M${x} ${y+h}L${x+5} ${y}l14 1-4 ${h-1}z`,N,'opacity=".3"')+P(`M${x+w*.3} ${y+18}l${w*.5} 1v${h*.35}h-${w*.52}zM${x+w*.28} ${y+h*.52}h${w*.54}v${h*.38}h-${w*.56}z`,N,'opacity=".16"')+`<circle cx="${x+w-12}" cy="${y+h*.52}" r="6" fill="#ffcf5a" ${O}/>`;
const schild=(x,y,w,t,f='#ffcf3d',c='#1d1420',s=17)=>P(`M${x+4} ${y+8}l${w} -3-1 31-${w-5} 0z`,N,'opacity=".45"')+P(`M${x} ${y+4}L${x+w} ${y-1}L${x+w-4} ${y+31}L${x+4} ${y+30}Z`,f,O)+T(x+w/2,y+22,s,t,c);
const lampe=(x,l,c='#c8443a')=>P(`M${x} 0V${l}`,'none',`stroke="${N}" stroke-width="4"`)+P(`M${x-34} ${l+26}q34-44 68 0z`,c,O)+P(`M${x-34} ${l+26}h20q0-22 14-32-26 4-34 32z`,N,'opacity=".3"')+`<ellipse cx="${x}" cy="${l+26}" rx="32" ry="6" fill="#fff0b0"/>`+P(`M${x-32} ${l+28}h64l92 ${292-l-28}h-248z`,'#ffe39a','opacity=".2" filter="url(#w9)"');
/* Vordergrund: gebogener schwarzer Rand plus Silhouetten */
const vorne=(s='')=>({y:999,s:P('M-30 -30H990V430H-30ZM22 9Q480 -13 940 12Q966 200 948 391Q480 409 12 389Q-6 200 22 9Z',N,'fill-rule="evenodd"')+`<g fill="${N}">${s}</g>`});
const taxi=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-20 -6H262L300 16H30Z" opacity=".45" fill="${N}"/>`
 +P('M4 -20Q-8 -58 24 -64L56 -70Q70 -118 104 -120L162 -116Q188 -112 206 -68Q250 -62 252 -38L248 -14L8 -10Z','#f2a922',O)+P('M24 -64L56 -70Q70 -118 104 -120L162 -116Q170 -115 177 -110Q120 -108 98 -104Q82 -96 74 -66L206 -68Q236 -64 246 -54Q130 -50 24 -64Z','#ffd45a')+P('M8 -36L250 -34L248 -14L8 -10Z','#a85f1c')
 +P('M74 -72Q86 -103 106 -106L122 -106L122 -70Z','#40587c',O)+P('M132 -106L160 -104Q176 -100 190 -69L132 -70Z','#40587c',O)+P('M90 -74l14-28h10l-14 28zM150 -72l6-28 6 1-5 28z','#ffd9a0','opacity=".55"')
 +P('M127 -108v94M66 -66q-4 26 0 52M196 -66q6 24 4 50','none','stroke="#6b3a14" stroke-width="2.5"')
 +R(98,-139,58,20,'#fff3c0',O+' rx="4"')+T(127,-123,15,'TAXI','#1d1420')+`<g fill="#1d1420">${mehr(6,i=>`<rect x="${70+i*18}" y="${i%2?-56:-48}" width="9" height="8"/><rect x="${79+i*18}" y="${i%2?-48:-56}" width="9" height="8"/>`)}</g>`
 +`<circle cx="241" cy="-46" r="8" fill="#fff8d0" ${O}/>`+[52,202].map(a=>`<circle cx="${a}" cy="-12" r="24" fill="#17101f" ${O}/><circle cx="${a}" cy="-12" r="11" fill="#a99fb8"/><path d="M${a-11} -12a11 11 0 0 1 22 0z" fill="#e6def0"/><circle cx="${a}" cy="-12" r="4" fill="#17101f"/>`).join('')+'</g>';
const flieger=(x,y,s,c='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})">`+P('M0 60Q4 22 80 18L330 14L372 -48L404 -46L390 30Q388 66 330 74L70 86Q8 86 0 60Z',c,O)+P('M4 66Q180 62 390 38Q386 66 330 74L70 86Q14 86 4 66Z','#8f86b8')+P('M332 14L372 -48L404 -46L394 14Z','#d8353c',O)+P('M332 14L372 -48L382 -47L350 14Z',N,'opacity=".3"')+P('M150 62L246 60L176 126L142 124Z','#c9c4e2',O)+P('M12 44Q22 26 48 24L50 44Z','#2a2f5a',O)+mehr(11,i=>`<rect x="${74+i*22}" y="30" width="11" height="14" rx="5" fill="#2a2f5a"/>`)+'</g>';
const kasten=(x,y,w,h,f)=>schatten(x,w,y+h)+P(`M${x} ${y+5}L${x+w} ${y}L${x+w+4} ${y+h}L${x-4} ${y+h}Z`,f,O)+P(`M${x} ${y+5}l16-1-3 ${h-4}h-17z`,N,'opacity=".32"')+P(`M${x+w-9} ${y+1}l9-1 4 ${h}h-9z`,'#fff','opacity=".16"');
const bank=(x,y,n,c)=>P(`M${x-10} ${y}h${n*68+10}l50 18h-${n*68+10}z`,N,'opacity=".35"')+mehr(n,i=>P(`M${x+i*68} ${y-88}q30-12 58 0l3 50h-62z`,c,O)+P(`M${x+i*68} ${y-88}q8-4 16-6l-4 56h-14z`,N,'opacity=".3"')+P(`M${x+i*68+40} ${y-93}q10 2 18 5l2 30z`,'#ffb37a','opacity=".5"')+P(`M${x+i*68-4} ${y-42}h66l5 16h-74z`,c,O)+P(`M${x+i*68-4} ${y-34}h70l2 8h-74z`,N,'opacity=".4"'))+R(x-6,y-26,n*68+4,7,'#5a5378',O)+P(`M${x+20} ${y-20}l-8 22h9l6-22zM${x+n*68-30} ${y-20}l8 22h9l-6-22z`,'#443c60',O);
const bier=(x,y,s=1,v=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+P('M20 -36h14q6 12 0 24h-14','none','stroke="#e8dcc0" stroke-width="6"')+P('M-14 -46h34l-3 46h-28z','#fff6dd','opacity=".55" '+O)+(v?P('M-12 -38h31l-2 36h-26z','#f0a51f')+P('M-12 -38h9l-1 36h-7z','#ffd45a')+P('M-17 -40q0-14 11-12 7-9 15-1 13-3 13 11-6 5-12 1-8 6-14 1-8 5-13 0z','#fffaf0',O):'')+'</g>';
const haus=(d,dach,f,g,fen)=>P(d,f,O)+P(dach,g,O)+fen.map(([x,y,w=42,h=46],i)=>P(`M${x-5} ${y-6}l${w+9}-3 4 ${h+13}-${w+16} 2z`,'#1b1028')+P(`M${x} ${y}l${w}-3 2 ${h}-${w+1} 2z`,i%3==1?'#3b2f66':'#ffd36e')+P(`M${x+w/2} ${y-2}l1 ${h}M${x} ${y+h/2}l${w+2}-2`,'none','stroke="#1b1028" stroke-width="3.5"')).join('');

/* Jede Welt trägt ihre Schauplätze selbst ein: KULISSE.name=S=>'...' (Hintergrund), DEKO.name=S=>[{y,s}] (Teile mit Tiefe) */
const KULISSE={},DEKO={};
/* ---------- Bausteine ---------- */
const gl='stroke="#1a1014" stroke-width="1.6" stroke-linejoin="round"';
const nachtD=(o,l='')=>({y:998,s:`<g pointer-events="none">${R(0,0,960,400,'#0a1238',`opacity="${o}"`)}${l}</g>`});
const kiste=(x,y,w,h,t='')=>kasten(x,y,w,h,'#c4905a')+P(`M${x+w*.42} ${y+3}h${w*.16}v${h*.4}h-${w*.16}z`,'#e6c08a','opacity=".8"')+(t?T(x+w/2,y+h*.72,Math.min(15,w/7),t,'#8b1f1f'):'');
const sofaS=(x,y,f='#a8483c')=>P(`M${x-6} ${y}h236l40 22H${x+30}Z`,N,'opacity=".4"')+P(`M${x+10} ${y-108}Q${x+112} ${y-122} ${x+214} ${y-108}L${x+218} ${y-38}H${x+6}Z`,f,O)+P(`M${x+112} ${y-114}v72`,'none',`stroke="${N}" stroke-width="2" opacity=".5"`)+P(`M${x+16} ${y-54}H${x+210}L${x+216} ${y-24}H${x+10}Z`,misch(f,.12),O)+P(`M${x+8} ${y-28}H${x+218}V${y-6}H${x+8}Z`,misch(f,-.2),O)+P(`M${x-8} ${y-72}q14-14 28 0v66H${x-6}ZM${x+206} ${y-72}q14-14 28 0L${x+232} ${y-6}H${x+206}Z`,f,O)+P(`M${x+2} ${y-6}h12v8H${x+4}zM${x+212} ${y-6}h12l-2 8h-10z`,'#2a160c')+P(`M${x+34} ${y-90}q16-10 34-2l4 34q-20 6-36 0z`,'#e8b23c',O);
const pflanze=(x,y)=>`<g transform="translate(${x} ${y})">${P('M-8 0V-30q0-10 8-10t8 10V0zM-8-12h-6q-6 0-6-8v-5h6v6h6zM8-16h6q6 0 6-8v-5h-6v6H8z','#3f9a5a',O)}${P('M-13-2h26l-4 18H-9z','#c4633a',O)}</g>`;
const fensterD=(x,y,w,h,n,o='')=>R(x-8,y-8,w+16,h+16,'#e6dcc8',O)+R(x,y,w,h,n?'#1a2450':'#8ec4e0',O)+(n?`<circle cx="${x+w*.72}" cy="${y+h*.24}" r="${Math.min(11,w*.12)}" fill="#fff4c4"/>`+mehr(5,i=>R(x+8+i*w/5.4,y+h*.58+(i%2)*12,w/7,h*.42-(i%2)*12,'#0c1230')+R(x+11+i*w/5.4,y+h*.68+(i%2)*10,5,6,i%2?'#ffd36e':'#40508a')):P(`M${x} ${y+h*.75}q${w*.25}-${h*.2} ${w*.5}-${h*.05}t${w*.5}-${h*.05}V${y+h}H${x}Z`,'#5a9a6a'))+o+P(`M${x+w/2} ${y}v${h}M${x} ${y+h*.45}h${w}`,'none','stroke="#e6dcc8" stroke-width="5"')+P(`M${x+w*.1} ${y+h*.9}L${x+w*.4} ${y+4}h${w*.14}L${x+w*.24} ${y+h*.9}Z`,'#fff','opacity=".14"');
const WAND={wand:'#8a6a4a',links:'#5a3f30',rechts:'#6b4c38',decke:'#2a1a1c',sockel:'#6b4a34',leiste:'#c9944f',balken:'#3a2420',boden:['#8a5a3c','#7a4c34','#96664a'],lx:.5};
