/* KUNST für die Welt "Steintor": Figuren, Kleidung, Gegenstände und Schauplätze der langen Nacht. */
const flascheD=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-5 14V-4Q-5 -9 -2.500 -11V-22H2.500V-11Q5 -9 5 -4V14Z" fill="#7a4a1e" stroke="#1a1014" stroke-width="1.300"/><path d="M-5 -2H5V8H-5Z" fill="#fff2cc"/><path d="M-3 3H3" stroke="#d8353c" stroke-width="2"/></g>`;
Object.assign(FIGUREN,{
 tobi:{name:'Tobi',farbe:'#a8f08a',haut:'#efbf9c',haar:'#4a3325',kopf:'tobi',vollbart:'#5a3d29',lacht:1,auge:'#6a7a5a',brille:1,brauen2:3,oben:'#5e2230',jacke:'#252a3a',unten:'#4a6f96',schuh:'#3a3230',dick:1.14,muskel:1.08,h:1.05,
  extra:'<path d="M-3 -104q3-7 5 0t5-1 5 0M-2 -97q6 3 14-2" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>'},
 gumo:{name:'Gumo',farbe:'#ffb84d',haut:'#b97a4c',haar:'#1a1412',frisur:'kahl',lacht:1,auge:'#2e1a10',oben:'#2f8f86',unten:'#c9a871',schuh:'#7a4a2a',tshirt:1,shorts:1,dick:1.16,h:1},
 frau:{name:'Chat',farbe:'#ffb0d8',unsichtbar:1},
 pc:{name:'Computer',farbe:'#bfe6ff',unsichtbar:1},
 paar:{name:'Pärchen',farbe:'#ffc4f0',unsichtbar:1},
 drossel:{name:'Autofahrer',farbe:'#ff8a5c',unsichtbar:1},
 ansage:{name:'Durchsage',farbe:'#ffffff',unsichtbar:1},
 radio:{name:'Radio',farbe:'#ffe0a0',unsichtbar:1},
 mailbox:{name:'Mailbox',farbe:'#d8d8ff',unsichtbar:1},
 er:{name:'Er',farbe:'#ffffff',haut:'#e8b490',haar:'#5a3a22',frisur:'scheitel',oben:'#3c78a8',unten:'#33384a',schuh:'#222222'},
 sie:{name:'Sie',farbe:'#ffffff',haut:'#f0c4a4',haar:'#b8602c',frisur:'lang',oben:'#d8a02e',unten:'#5a3a6a',schuh:'#222222',dick:.88,h:.94},
 rosi:{name:'Kiosk-Rosi',farbe:'#ffc4a0',haut:'#eab896',haar:'#c84a4a',frisur:'dutt',alt:1,brille:1,lippe:'#c8323c',oben:'#7a4a9a',weste:'#e0a92e',unten:'#33303e',schuh:'#222222',dick:1.2,h:.92},
 fahrer:{name:'Fahrer Uwe',farbe:'#ffe08a',haut:'#e2a684',haar:'#8a8a92',frisur:'muetze',bart:1,oben:'#2f5f4a',unten:'#22332c',schuh:'#111111',krawatte:'#e0b040',uniform:1,dick:1.28,h:1},
 braut:{name:'Jenny, Braut in spe',farbe:'#ff9ad0',haut:'#f2c8aa',haar:'#e0b04a',frisur:'lang',lacht:1,lippe:'#d8406a',auge:'#4a8a6a',oben:'#ff7ab0',unten:'#f4f0f8',rock:1,schuh:'#ff7ab0',dick:.95,h:.95,extra:'<path d="M-14 -207l5 11 8-14 8 14 8-14 5 13 6-9-3 18H-13z" fill="#ffd84a" stroke="#7a5a10" stroke-width="1.200"/><path d="M-20 -126L20 -86" stroke="#fff" stroke-width="9"/>'},
 musiker:{name:'Klampfen-Klaus',farbe:'#c8f0a0',haut:'#d8a07a',haar:'#8a7a6a',frisur:'lang',vollbart:'#7a6a5a',oben:'#5a7a4a',jacke:'#6a4a2e',unten:'#4a5a7a',schuh:'#5a3a22',dick:1,h:1.02,vorn:'<g transform="translate(6 -84) rotate(-24)"><path d="M-26 0c-3-14 12-18 20-12 6 4 10 2 14-3 8-8 22-2 20 10-1 11-13 15-20 8-4-4-9-5-14-1-8 7-19 6-20-2z" fill="#c9843a" stroke="#2a160c" stroke-width="1.500"/><circle cx="-2" cy="-1" r="5" fill="#2a160c"/><path d="M26 -4h40v5H26z" fill="#5a3420" stroke="#2a160c" stroke-width="1"/><path d="M-14 -1H66" stroke="#f0e8d0" stroke-width=".9"/></g>'},
 angler:{name:'Nachtangler Horst',farbe:'#b8e0d0',haut:'#d89a7c',haar:'#b8b2a8',frisur:'kappe',vollbart:'#a8a298',alt:1,oben:'#5a6a3a',weste:'#8a7a4a',unten:'#4a4a34',schuh:'#2a3a2a',sitzt:1,dick:1.2,h:1},
 chantal:{name:'Chantal',farbe:'#ff8ac0',haut:'#e8b090',haar:'#a82a3a',frisur:'locken',lacht:1,lippe:'#d8203a',auge:'#3a6a4a',oben:'#2a2230',jacke:'#c8306a',unten:'#2a2230',rock:1,schuh:'#d8203a',dick:.98,h:1.02,extra:'<path d="M-25 -132q12-10 24 0t27-2q2 10-8 10-12 4-20-1-12 7-20 2z" fill="#f4e6ee" stroke="#a88a9a" stroke-width="1"/>'},
 guenni:{name:'Günni',farbe:'#ffe0a0',haut:'#e89a80',haar:'#a8845a',frisur:'platt',bart:1,schlaeft:1,oben:'#d8c89a',krawatte:'#8a3a3a',unten:'#5a5a6a',schuh:'#3a2a22',dick:1.15,h:1},
 kralle:{name:'Kralle',farbe:'#ff9a6a',haut:'#cf9270',haar:'#2a2426',frisur:'kahl',vollbart:'#3a2c28',brauen:1,streng:1,oben:'#d8d4cc',weste:'#1c1a22',unten:'#26242e',schuh:'#111111',tshirt:1,dick:1.5,muskel:1.5,bein:1.2,h:1.12,extra:'<path d="M-24 -112l8 4-3 9-8-3zM20 -112l9 2 0 9-8 0z" fill="#d8353c" stroke="#1a1014" stroke-width="1"/>'},
 bulle:{name:'Türsteher Bernd',farbe:'#c8d0ff',haut:'#8a5a3c',haar:'#17100f',frisur:'kahl',brauen:1,streng:1,oben:'#16161e',jacke:'#22222c',unten:'#16161e',schuh:'#0c0c12',dick:1.6,muskel:1.4,h:1.2,extra:'<path d="M20 -170q8 8 2 18t2 14" fill="none" stroke="#e8e8f0" stroke-width="1.600"/>'},
 moni:{name:'Garderoben-Moni',farbe:'#e0b8ff',haut:'#eab896',haar:'#3a2a5a',frisur:'dutt',brille:1,lippe:'#8a2a5a',oben:'#1f1c28',weste:'#6a2a7a',unten:'#22202a',schuh:'#111111',dick:1.05,h:.96},
 rocko:{name:'Rocko',farbe:'#ffd06a',haut:'#d8a07a',haar:'#1c1418',frisur:'lang',bart:1,oben:'#1c1a20',unten:'#2a2a34',schuh:'#111111',tshirt:1,dick:1.15,muskel:1.2,h:1.04},
 dj:{name:'DJ Donner',farbe:'#8ae8ff',haut:'#e8b490',haar:'#d8d0c8',frisur:'locken',brille:1,lacht:1,oben:'#d8353c',unten:'#22222a',schuh:'#111111',tshirt:1,dick:.95,h:1,extra:'<path d="M-28 -186Q0 -226 26 -186" fill="none" stroke="#22222a" stroke-width="6"/><path d="M-33 -192h11v18h-11z" fill="#d8353c" stroke="#1a1014" stroke-width="1.200"/>'},
 sabine:{name:'Sabine',farbe:'#ffb0d8',haut:'#f0c2a0',haar:'#6a3a22',frisur:'lang',lacht:1,lippe:'#c8304a',auge:'#4a6a8a',oben:'#1f1c26',unten:'#3a5a8a',schuh:'#7a2a2a',tshirt:1,dick:.95,h:.97},
 mandy:{name:'Mandy',farbe:'#ffd890',haut:'#e8b490',haar:'#e8c050',frisur:'locken',lacht:1,lippe:'#d8406a',auge:'#3a7a6a',oben:'#a8283c',jacke:'#22202a',unten:'#22202a',schuh:'#c9a640',dick:1,h:.94},
 nicole:{name:'Nicole',farbe:'#c0f0ff',haut:'#c08a60',haar:'#17100f',frisur:'lang',lacht:1,brille:1,lippe:'#a83a4a',auge:'#3a2a1a',oben:'#3a7a86',unten:'#2a2a36',schuh:'#e8e4d8',tshirt:1,dick:.92,h:1.02},
 manfred:{name:'Manfred',farbe:'#ffc890',haut:'#e8ae90',haar:'#c8c0b4',frisur:'scheitel',bart:1,lacht:1,oben:'#f2e6ee',jacke:'#7a3a6a',unten:'#3a3048',schuh:'#5a2a2a',fliege:'#d8b04a',dick:1.12,h:1},
 sascha:{name:'Barmann Sascha',farbe:'#ff9ac8',haut:'#dba47a',haar:'#1c1418',frisur:'platt',lacht:1,auge:'#4a8a6a',oben:'#1f1c28',weste:'#b8306a',fliege:'#e9c04a',unten:'#1f1c28',schuh:'#111111',dick:1.05,h:1.04},
 heinz:{name:'Der lange Heinz',farbe:'#d0e8a0',haut:'#d89880',haar:'#9a948a',frisur:'glatze',alt:1,oben:'#6a7a8a',jacke:'#3a4048',unten:'#3a3a44',schuh:'#222222',dick:.88,h:1.2},
 gerlinde:{name:'Hausdame Gerlinde',farbe:'#a0f0d8',haut:'#efc4a4',haar:'#d8d0e0',frisur:'dutt',alt:1,brille:1,lacht:1,oben:'#2f8a7a',unten:'#2f8a7a',rock:1,lang:1,schuh:'#f2eee4',dick:1.15,h:.94},
 toni:{name:'Taxi-Toni',farbe:'#ffcf3d',haut:'#c78a5c',haar:'#3a3a40',frisur:'kappe',oben:'#f0e2c0',unten:'#54402f',schuh:'#2b1d14',bart:1,weste:'#7a2f2f',dick:1.2,h:1},
 krause:{name:'Frau Krawuttke',farbe:'#ffb8b8',haut:'#efc4a8',haar:'#b8a8c8',frisur:'locken',alt:1,brille:1,streng:1,oben:'#c87a9a',unten:'#c87a9a',rock:1,lang:1,schuh:'#7ab0d8',dick:1.1,h:.9}
});
/* Wasserballkappe mit Ohrenschutz */
const kappeD='<path d="M-21 -174C-26 -204 -10 -214 4 -213C22 -213 32 -200 29 -182Q4 -192 -21 -174Z" fill="#2c6fc8" stroke="#14264f" stroke-width="1.400"/><circle cx="-18" cy="-172" r="8" fill="#fff" stroke="#14264f" stroke-width="1.400"/><circle cx="-18" cy="-172" r="3" fill="#2c6fc8"/><path d="M-17 -165Q-14 -146 0 -139" fill="none" stroke="#fff" stroke-width="2"/>'+`<text x="6" y="-193" font-size="15" text-anchor="middle" fill="#fff" font-family="'Titan One',sans-serif">2</text>`;
const mantelD='<path d="M-32 -132Q-20 -140 -7 -138L4 -112L15 -138Q26 -138 30 -130L34 -40H-37Z" fill="#f4f0e8" stroke="#8a8290" stroke-width="1.300" stroke-linejoin="round"/><path d="M4 -112L0 -40M-34 -86H33" stroke="#8a8290" stroke-width="1.300"/><path d="M-35 -90H33V-82H-35Z" fill="#7ac0b8" stroke="#2a5a54" stroke-width="1"/>';
{const kl=n=>S=>nr(S)===n,zuhause=S=>nr(S)>=3&&S.f.jacke;
Object.assign(KLEID,{
 ingo:S=>{const f=S.f,n=nr(S),j=f.jacke,o={};
  if(j)Object.assign(o,{jacke:'#2c3a34',tshirt:0});
  if(S.scene=='auto'||(S.scene=='bude'&&f.sitzt)||f.hockt)o.sitzt=1;
  if(f.pennt)Object.assign(o,{schlaeft:1});if(f.eng)o.lehnt=13;
  if(f.liegt)Object.assign(o,{liegt:1,hoch:f.liegt,sitzt:0,lehnt:0});
  if(f.kappe)o.extra=FIGUREN.ingo.extra+kappeD;
  if(f.bier&&!f.pennt)o.vorn=flascheD(-31,-60);return o},
 susi:S=>{const f=S.f,o={};if(f.jacke)Object.assign(o,{jacke:'#5a4232',tshirt:0});if(S.scene=='auto'||(S.scene=='bude'&&!f.los))o.sitzt=1;
  if(f.mantel){o.extra=mantelD}if(f.sliegt)Object.assign(o,{liegt:1,hoch:f.sliegt,schlaeft:!!f.saugen});
  if(f.bier||S.scene=='bude'||S.scene=='auto')o.vorn=flascheD(-25,-60+(o.sitzt?32:0));return o},
 tobi:S=>({sitzt:S.scene=='auto'||(S.scene=='bude'&&!S.f.tobiauf&&!S.f.los)?1:0,vorn:S.scene=='bude'&&S.f.tobibier?flascheD(-24,-60+(S.f.tobiauf||S.f.los?0:32)):''}),
 guenni:S=>({schlaeft:!S.f.nuechtern,lehnt:S.f.nuechtern?0:-7}),
 kralle:S=>S.f.teddyda?{vorn:'<g transform="translate(-8 -92)"><circle r="11" fill="#c98f52" stroke="#3a2010" stroke-width="1.300"/><circle cy="-15" r="9" fill="#c98f52" stroke="#3a2010" stroke-width="1.300"/><circle cx="-7" cy="-22" r="4" fill="#c98f52" stroke="#3a2010"/><circle cx="7" cy="-22" r="4" fill="#c98f52" stroke="#3a2010"/><circle cx="-3" cy="-16" r="1.300"/><circle cx="3" cy="-16" r="1.300"/></g>'}:{},
 fahrer:S=>S.f.uhr?{}:{schlaeft:1}
})}

/* ---------- Gegenstände ---------- */
const fl=(x,c='#7a4a1e',zu=1)=>`<path d="M${x} 43V22q0-4 3-6V7h6v9q3 2 3 6v21z" fill="${c}" ${gl}/><path d="M${x} 26h12v9H${x}z" fill="#fff2cc"/>${zu?`<path d="M${x+2} 4h8v4h-8z" fill="#e9c04a" ${gl}/>`:''}`;
const ei=(d,f,e='')=>`<path d="${d}" fill="${f}" ${gl} ${e}/>`, es=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, et=(x,y,s,t,f='#222')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${f}">${t}</text>`;
const muenzeI=(x,y,r=8,f='#e8b93c')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${gl}/>`;
Object.assign(DINGE,{
 /* 1 */
 bierzu:{n:'Kaltes Bier (zu)',look:'Ein kaltes Bier. Fest verschlossen. Ich könnte es mit den Zähnen öffnen, aber mein Zahnarzt spielt auch Wasserball.',i:fl(18)},
 bierauf:{n:'Offenes Bier',look:'Offen, kalt, und nicht für mich. Ich fahre.',i:fl(18,'#7a4a1e',0)+es('M20 5q4-4 8 0','#fffaf0',4)},
 taste:{n:'Taste H',look:'Die Taste H. H wie "Hi". H wie "Haha". H wie "Hihi". Ohne sie bin ich Single.',i:ei('M8 12L38 8L42 36L10 41Z','#33333f')+ei('M13 14L34 11L37 31L15 35Z','#4a4a5a')+et(25,30,17,'H','#fff')},
 tape:{n:'Rugby-Tape',look:'Susis gutes Tape. Es hält Ohren, Knie und Freundschaften zusammen.',i:`<circle cx="24" cy="24" r="17" fill="#e8dcc0" ${gl}/><circle cx="24" cy="24" r="8" fill="#170b20" ${gl}/>`+es('M39 32l5 9','#e8dcc0',7)},
 tastet:{n:'Taste H mit Tape',look:'Getapet wie ein Zweite-Reihe-Stürmer. Die hält jetzt bis zur Rente.',i:ei('M8 12L38 8L42 36L10 41Z','#33333f')+ei('M4 24L44 18L45 26L5 32Z','#e8dcc0')+et(25,21,12,'H','#fff')},
 kappe:{n:'Wasserballkappe',look:'Meine Kappe mit der Nummer 2. Riecht nach Chlor, Schweiß und Laatzen.',i:ei('M7 32Q4 8 25 8t18 22Q24 22 7 32Z','#2c6fc8')+`<circle cx="11" cy="33" r="7" fill="#fff" ${gl}/>`+et(26,24,13,'2','#fff')},
 autoschl:{n:'Ingos Autoschlüssel',look:S=>S.ctrl=='ingo'?'Mein Autoschlüssel. Er ist eiskalt. Und riecht nach Leberwurst.':'Ingos Autoschlüssel. Noch warm von seiner Faust.',i:`<circle cx="15" cy="15" r="9" fill="none" stroke="#c9ced6" stroke-width="5"/>`+es('M21 21L40 40M34 34l5-5M38 38l4-4','#c9ced6',5)+ei('M6 26h12v14H6z','#2c4fa3')},
 /* 2 */
 kleingeld:{n:'Klebriges Kleingeld',look:'1,37 Euro und ein Hustenbonbon. Untrennbar verbunden.',i:muenzeI(16,30)+muenzeI(30,33,8,'#c4713a')+muenzeI(24,20,8,'#c4713a')+ei('M31 12l10-4 3 9-9 5z','#d8f0a0')},
 eiskratzer:{n:'Eiskratzer',look:'Im Mai im Handschuhfach. Ich bin gern vorbereitet.',i:ei('M8 6h24l4 12H6z','#3c9ac8')+ei('M17 18h9v25h-9z','#e8a02e')},
 kassette:{n:'Kassette "Volksmusik Vol. 7"',look:'"Die schönsten Jodler für lange Fahrten." Sie wehrt sich, sobald man sie anfasst.',i:ei('M4 11h40v27H4z','#33303e')+ei('M9 15h30v10H9z','#ffe28a')+`<circle cx="16" cy="31" r="3.500" fill="#fff"/><circle cx="32" cy="31" r="3.500" fill="#fff"/>`+et(24,23,7,'JODEL')},
 kurbel:{n:'Fensterkurbel',look:'Eine Fensterkurbel. Klimaanlage, Baujahr 1994.',i:es('M12 36L32 16','#5a5a66',8)+`<circle cx="12" cy="36" r="7" fill="#8d949e" ${gl}/><circle cx="34" cy="13" r="6" fill="#22222a" ${gl}/>`},
 /* 3 */
 deckel:{n:'Bierdeckel',look:'Ein Bierdeckel. Er fliegt besser, als er schreibt.',i:'<rect x="7" y="7" width="34" height="34" rx="7" fill="#f3e4c0"/><circle cx="24" cy="24" r="12" fill="none" stroke="#2f8f86" stroke-width="3"/>'},
 euro:{n:'Tobis Euro',look:'Ein ehrlich gewonnener Euro. Tobi schaut ihm immer noch nach.',i:`<circle cx="24" cy="24" r="16" fill="#d9d5c5" ${gl}/><circle cx="24" cy="24" r="10.500" fill="#e8b93c"/>`+et(24,31,19,'1','#7a5a10')},
 susihandy:{n:'Susis Handy',look:'Mein Handy. 41 Prozent Akku, 300 Prozent Vernunft.',i:ei('M13 4h22v40H13z','#22222c')+ei('M16 9h16v28H16z','#7fc4e8')+es('M20 16h8M20 22h5','#fff')},
 /* 4 */
 schein:{n:'Fünf-Euro-Schein',look:'Fünf Euro. Das gesamte Reisebudget.',i:ei('M4 13h40v22H4z','#8ec4a0')+`<circle cx="24" cy="24" r="6" fill="#4d8a67"/>`+et(11,22,9,'5','#2a5a3a')+et(38,33,9,'5','#2a5a3a')},
 fahrkarte:{n:'Gruppenkarte',look:'"Gruppe, bis 5 Personen oder 1 Ingo." Gilt die ganze Nacht. Das werden wir brauchen.',i:ei('M5 14h38v7q-5 3 0 6v7H5v-7q5-3 0-6z','#ffe28a')+es('M15 20h18M15 26h18','#8a6a1a')},
 muenzen:{n:'Wechselgeld',look:'Genau genug für zwei Bier. Der Automat denkt mit.',i:muenzeI(16,30)+muenzeI(31,31)+muenzeI(24,18)},
 leergut:{n:'Klebrige leere Flaschen',look:'Zwei leere Flaschen. Außen klebrig, innen Erinnerung.',i:fl(9,'#7a4a1e',0)+fl(27,'#7a4a1e',0)+es('M10 30l10 4M28 28l10 6','#c4a83a',3)},
 leersauber:{n:'Saubere leere Flaschen',look:'Gespült! Zum ersten Mal in meinem Leben habe ich freiwillig gespült.',i:fl(9,'#a8642a',0)+fl(27,'#a8642a',0)+es('M6 8l3 3M41 6l-3 3','#fff',2)},
 blau:{n:'Fetzen "Blaue Stunde"',look:'Ein Stück Plakat. Hauptsache blau. Wie wir.',i:ei('M8 10l12 3 9-5 11 4-3 13 4 13-14-2-10 5-9-6 2-11z','#3c78d8')+es('M16 22h15','#fff')},
 plektrum:{n:'Bierdeckel-Plektrum',look:'Eine Ecke Bierdeckel. Für Rock reicht das. Für Klassik auch.',i:ei('M10 12Q24 5 38 12Q36 30 24 42Q12 30 10 12Z','#f3e4c0')},
 deckel4:{n:'Alter Bierdeckel',look:'Aus der Schrumpelkammer. Ich habe immer einen dabei. Für Notizen, Verträge und Notwehr.',i:'<rect x="7" y="7" width="34" height="34" rx="7" fill="#f3e4c0"/><circle cx="24" cy="24" r="12" fill="none" stroke="#2f8f86" stroke-width="3"/>'},
 korken:{n:'Kronkorken',look:'Ein Kronkorken. Glänzt wie Silber. Kostet wie Bier.',i:ei('M24 7l5 4 6-1 1 6 5 4-3 5 2 6-6 2-3 5-6-2-6 2-3-5-6-2 2-6-3-5 5-4 1-6 6 1z','#e9c04a')+`<circle cx="24" cy="23" r="8" fill="#d8353c"/>`},
 saite:{n:'Gerissene Gitarrensaite',look:'Klaus hat sie mir geschenkt. "Die hohe E. Sie war immer die Schwierigste."',i:es('M8 38Q4 12 22 12t14 16-14 6 4-20 16-6','#e8e4d0',2.400)},
 blinker:{n:'Kronkorken-Köder',look:'Kronkorken an Gitarrensaite. Fische lieben Rock.',i:es('M8 6Q20 14 24 26','#e8e4d0',2.400)+ei('M24 24l4 3 5-1 1 5 4 3-3 4 1 5-5 1-3 3-4-2-5 1-1-5-4-3 3-4-1-5 5-1z','#e9c04a')+es('M36 38q6 6 0 8','#c9ced6')},
 /* 5 */
 gurkenglas:{n:'Zugeschraubtes Gurkenglas',look:'Detlefs letztes Gurkenglas. Seit November zu. Er hat schon mit dem Hersteller telefoniert.',i:ei('M10 14h28v28q-14 4-28 0z','#a8d890')+ei('M8 6h32v9H8z','#d8353c')+es('M18 22v14M25 21v16M32 22v13','#4f9a3f',5)},
 gurkenauf:{n:'Offenes Gurkenglas',look:'Offen. Der Deckel ist jetzt in einer Umlaufbahn.',i:ei('M10 14h28v28q-14 4-28 0z','#a8d890')+es('M18 22v14M25 12v24M32 22v13','#4f9a3f',5)},
 pommes:{n:'Pommes Spezial',look:'Pommes mit allem. Auch mit Gurke. Vor allem mit Gurke.',i:es('M14 22L11 6M20 22L19 4M26 22L28 5M32 22L36 7','#ffd84a',5)+ei('M8 18q16 7 32 0l-5 25H13z','#d8353c')},
 leerfl:{n:'Leere Flasche',look:'Leer. Wie mein Kopf. Beides lässt sich auffüllen.',i:fl(18,'#a8642a',0)},
 wasserfl:{n:'Flasche Wasser',look:'Wasser. Ingo spielt darin. Trinken würde er es nie.',i:fl(18,'#7ac0e0',0)},
 teddy:{n:'Teddy "Knochenbrecher"',look:'Ein Teddy mit Lederweste. Auf dem Etikett steht: "Knochenbrecher. Bitte nur Handwäsche."',i:`<g ${gl} fill="#c98f52"><circle cx="13" cy="10" r="5"/><circle cx="35" cy="10" r="5"/><circle cx="24" cy="16" r="12"/><ellipse cx="24" cy="35" rx="13" ry="11"/></g><path d="M12 29l8-3v18l-7-4zM36 29l-8-3v18l7-4z" fill="#1c1a22"/><circle cx="20" cy="15" r="1.800"/><circle cx="28" cy="15" r="1.800"/><ellipse cx="24" cy="20" rx="3" ry="2"/>`},
 /* 6 */
 knitter:{n:'Zerknitterter Zwanziger',look:'Zwanzig Euro. Sie waren in Ingos Hose. Die Hose ist eng.',i:ei('M6 18l9-6 8 4 9-6 10 7-3 9 3 9-12 3-8-4-9 5-8-8 4-6z','#6a9ad0')+es('M14 16l5 9M28 14l-4 11M36 20l-8 8','#2a4a7a',1.600)+et(24,31,11,'20','#1f3a6a')},
 glatt:{n:'Glatter Zwanziger',look:'Zwanzig Euro, gebügelt mit hundertzehn Kilo Lebendgewicht.',i:ei('M4 13h40v22H4z','#6a9ad0')+et(24,30,15,'20','#1f3a6a')},
 kleing6:{n:'Wechselgeld',look:'Ein Zehner und Münzen. Klimpert nach Garderobe.',i:muenzeI(16,30)+muenzeI(31,31)+muenzeI(24,18)},
 marke:{n:'Garderobenmarke',look:S=>nr(S)==9?'Eine 66. Oder eine 99. Oder ich halte sie im Kreis.':'Nummer 66. Oder 99. Kommt drauf an, wie viel man getrunken hat.',i:`<circle cx="24" cy="24" r="18" fill="#c9843a" ${gl}/><circle cx="24" cy="10" r="3" fill="#170b20"/>`+et(24,32,17,'66','#2a160c')},
 biere6:{n:'Zwei Bier',look:'Eins für mich, eins für Ingo. Die Reihenfolge ist wichtig.',i:fl(9,'#7a4a1e',0)+fl(27,'#7a4a1e',0)},
 /* 7 */
 mantel7:{n:'Bademantel',look:'Flauschig. Auf dem Rücken steht: "Gast des Hauses". Welches HAUSES?',i:ei('M12 6l12 10L36 6l8 14-7 5v18H11V25l-7-5z','#f4f0e8')+es('M11 28h26','#7ac0b8',4)},
 /* 8 */
 eis:{n:'Eiswürfel',look:'Ein Becher Eiswürfel. Eine kalte Dusche in Scheiben.',i:ei('M9 18h30l-4 25H13z','#8a8290')+`<g ${gl} fill="#cfeaf8"><path d="M10 10h11v11H10zM24 7h11v11H24zM18 16h11v9H18z"/></g>`},
 kissen8:{n:'Samtkissen',look:'Ein Samtkissen in Herzform. Ich stelle hier keine Fragen mehr.',i:ei('M24 42Q2 26 7 13q8-10 17 2 9-12 17-2 5 13-17 29z','#c8306a')},
 kabel:{n:'Ladekabel',look:'Ein Ladekabel. Das wertvollste Gut nach zwei Uhr nachts.',i:es('M10 8v12q0 12 14 10t14 12','#f4f0e8',4)+ei('M5 3h10v9H5z','#33333f')+ei('M33 36h10v8H33z','#33333f')},
 ingohandy:{n:'Ingos Handy (leer)',look:'Leer. Es hat heute mehr geschrieben als Goethe.',i:ei('M13 4h22v40H13z','#22222c')+ei('M16 9h16v28H16z','#16161c')+ei('M20 19h8v5h-8z','#d8353c')},
 ingohandyv:{n:'Ingos Handy (3 Prozent)',look:'Drei Prozent. Das reicht für ein "Hi" und ein halbes "na".',i:ei('M13 4h22v40H13z','#22222c')+ei('M16 9h16v28H16z','#ff9ac8')+et(24,28,10,'3%','#fff')},
 /* 9 */
 pelz:{n:'Rosa Plüschjacken',look:'Zwei rosa Plüschjacken. Sie stehen uns. Aber es sind nicht unsere.',i:ei('M10 10l9-5h10l9 5 6 16-8 3v15H12V29l-8-3z','#ff8ac0')+es('M24 7v36','#a83a6a')},
 jacken:{n:'Unsere Jacken',look:'Unsere Jacken. Wiedervereint. Ich habe Tränen in den Augen. Kann auch Bier sein.',i:ei('M6 14l9-6h8l8 6v28H9z','#5a4232')+ei('M20 18l8-6h8l8 6-2 26H22z','#2c3a34')+es('M19 10v30M32 14v28','#170b20')},
 leerglaeser:{n:'Leere Gläser',look:'Vier leere Gläser. Auf jedem ist Pfand. In diesem Laden ist Aufräumen ein Beruf.',i:`<g ${gl} fill="#e8e0f0" fill-opacity=".7"><path d="M5 10h15l-2 30H7zM26 10h15l-2 30H28z"/><path d="M16 18h15l-2 26H18z"/></g>`},
 pfandgeld:{n:'Zwei Euro Pfand',look:'Zwei Euro. Hart erarbeitet.',i:muenzeI(17,24,12,'#d9d5c5')+muenzeI(33,28,10)},
 /* 10 */
 karre:{n:'Sackkarre',look:'Traglast 120 Kilo. Ingo hat hundertzehn. Plus Bier. Es wird knapp.',i:es('M12 6l6 30h22','#c8323c',5)+es('M10 6H4M18 14l4 18','#c8323c',4)+`<circle cx="17" cy="40" r="6" fill="#22222a" ${gl}/>`},
 gurt10:{n:'Spanngurt',look:'Ein Spanngurt. Für Umzüge, Klaviere und Ingos.',i:`<path d="M8 24a15 13 0 1 1 13 12" fill="none" stroke="#f2801f" stroke-width="7"/><rect x="17" y="28" width="16" height="13" rx="2" fill="#8d949e" ${gl}/>`+es('M33 34h11','#f2801f',6)},
 karreg:{n:'Sackkarre mit Gurt',look:'Der Ingo-Transporter 3000. TÜV: nein.',i:es('M12 6l6 30h22','#c8323c',5)+es('M10 6H4','#c8323c',4)+es('M12 18h24v10H16','#f2801f',5)+`<circle cx="17" cy="40" r="6" fill="#22222a" ${gl}/>`},
 oel10:{n:'Speiseöl',look:'Speiseöl. Stand bei Frau Krawuttke im Einkaufsnetz. Leihgabe des Hauses.',i:ei('M16 43V20l4-7V5h8v8l4 7v23z','#e8c83a')+ei('M16 25h16v11H16z','#fff8dc')},
 rball:{n:'Rugbyball',look:'Ein Rugbyball. Eiförmig. Der perfekte Unterlegkeil.',i:ei('M4 24Q24 2 44 24Q24 46 4 24Z','#a5602a')+es('M17 21h14M20 17v8M24 17v8M28 17v8','#fff',2)},
 bkiste:{n:'Volle Getränkekiste',look:'Voll. Schwer. Zuverlässig. Die Kiste, nicht ich.',i:ei('M5 18h38v26H5z','#2f8f86')+`<g fill="#7a4a1e" ${gl}><path d="M10 18V8h5v10zM21 18V8h5v10zM32 18V8h5v10z"/></g>`+es('M16 28h16','#170b20',5)},
 brett10:{n:'Bügelbrett',look:'Das Bügelbrett. Unbenutzt. Heute hat es seinen großen Auftritt.',i:ei('M4 14Q24 6 44 14v6H4z','#7ab0d8')+es('M14 21l20 22M34 21L14 43','#8d949e',3)},
 kissen10:{n:'Sofakissen',look:'Drei Sofakissen. Gemütlich, aber keine Statik.',i:ei('M8 8q16 5 32 0-4 14 0 28-16-5-32 0 4-14 0-28z','#e8b23c')},
 hemd10:{n:'Susis Shirt',look:'Mein Shirt von heute. Es riecht nach mir, Bier und Nebelmaschine.',i:ei('M14 6l5 4h10l5-4 10 9-6 7-4-2v24H14V20l-4 2-6-7z','#1f1e26')},
 ersatz:{n:'Ersatz-Susi',look:'Ein Kissen in meinem Shirt. Erschreckend ähnlich. Und deutlich ruhiger.',i:ei('M10 14q14 5 28 0-3 14 0 28-14-5-28 0 3-14 0-28z','#1f1e26')+`<circle cx="24" cy="10" r="8" fill="#e8b23c" ${gl}/>`+es('M20 10h.1M28 10h.1M21 14q3 2 6 0','#170b20')}
});

/* ---------- Bausteine dieser Welt ---------- */
const nacht=(id,a,b)=>`<defs>${G2(id,a,b)}<radialGradient id="dunkel" cx=".5" cy=".55" r=".72"><stop offset=".45" stop-color="${N}" stop-opacity="0"/><stop offset="1" stop-color="${N}" stop-opacity=".68"/></radialGradient></defs>`+R(0,0,960,300,`url(#${id})`);
/* Leuchtschrift: erst der weiche Schein, dann die Röhre */
const neon=(x,y,s,t,f,e='')=>`<g ${e}>${T(x,y,s,t,f,'filter="url(#w3)" opacity=".9"')}${T(x,y,s,t,misch(f,.55))}</g>`;
const laterne=(x,y)=>P(`M${x-4} ${y}L${x-2} 92h6L${x+6} ${y}Z`,'#1b1028',O)+P(`M${x-16} 92L${x-11} 62H${x+13}L${x+18} 92Z`,'#ffe9a8',O)+P(`M${x-14} 62L${x+1} 48L${x+16} 62Z`,'#1b1028')+P(`M${x-14} 94h30l70 206h-170z`,'#ffe39a','opacity=".16" filter="url(#w9)"');
const sterne=l=>l.map(([x,y])=>P(`M${x} ${y-4}l1.600 3 3.400 1-3.400 1.600-1.600 3.400-1.600-3.400-3.400-1.600 3.400-1z`,'#fff0b8')).join('');
const tuerT=(x,t,s=13)=>T(x,x<200?152:140,s,t,'#fff',x<200?'transform="skewY(12) translate(0 -15)"':'transform="skewY(-12) translate(0 185)"');
const tresen=(x,w,y=236,f='#6b321c',h=100)=>P(`M${x+10} ${y+h}h${w-10}l60 24H${x+70}Z`,N,'opacity=".35"')+P(`M${x} ${y}h${w}l-6 ${h}H${x+8}Z`,f,O)+mehr(Math.floor(w/84),i=>P(`M${x+20+i*84} ${y+18}h64v${h-34}h-62z`,misch(f,.12),O))+P(`M${x-14} ${y-16}h${w+28}v17H${x-14}Z`,misch(f,.34),O)+P(`M${x-14} ${y-16}h${w+28}v5H${x-14}Z`,misch(f,.6));
const flaschenreihe=(x,y,n,s=22)=>mehr(n,i=>P(`M${x+i*s} ${y}v-24h3v-10h7v10h3v24z`,['#2f8f6c','#e0962e','#d8353c','#5a8fd0','#8a5ac0'][i%5],O));
/* Zeilenumbruch für den Chat */
const umbruch=(t,n)=>{const l=[''];for(const w of t.split(' '))(l.at(-1)+' '+w).trim().length>n?l.push(w):l[l.length-1]=(l.at(-1)+' '+w).trim();return l};
const chatD=S=>{const f=S.f,X=488,B=202;let y=214,o='';const l=(f.chat||[]).slice().reverse();
 for(const m of l){const w=m[0],t=umbruch(tr(m.slice(1)),w=='x'?34:27),h=t.length*12+6;if(y-h<118)break;y-=h+3;
  const br=Math.max(...t.map(z=>z.length))*6.1+12,x=w=='i'?X+B-8-br:w=='f'?X+8:X+B/2-br/2;
  o+=(w=='x'?'':R(x,y,br,h,w=='i'?'#8be8c0':'#ffffff','rx="6"'))+t.map((z,i)=>`<text x="${x+6}" y="${y+12+i*12}" font-size="11" font-weight="600" fill="${w=='x'?'#8a3a5a':'#1d1420'}" font-family="Grandstander,sans-serif">${z.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text>`).join('')}
 return R(X,96,B,132,'#ffe6f0')+R(X,96,B,20,'#d8406a')+`<text x="${X+8}" y="110" font-size="12" font-weight="800" fill="#fff" font-family="Grandstander,sans-serif">${f.frau?'♥ '+f.frau:tr(f.pw?'HerzKlick':'Passwort?')}</text>`+o+R(X+4,214,B-8,13,'#fff')+`<text id="tippzeile" x="${X+8}" y="224" font-size="10.500" font-weight="600" fill="#1d1420" font-family="Grandstander,sans-serif"></text>`};
/* Kleine Figuren im Hintergrund */
const mini=(id,x,y,s,d=1)=>`<g transform="translate(${x} ${y}) scale(${s*d} ${s})">${dummy({...FIGUREN[id],id})}</g>`;

/* ---------- Schauplätze ---------- */
const HALT=[['Kammerweg','#3c78c8','#3f5a86','#1e2c52'],['Rübenfeld','#5a9a3a','#4a5a34','#22301c'],['Nordzipfel','#d8406a','#7a3a56','#3a1a2c'],['Kreuzstraße','#e0a02e','#7a5a34','#3a2818'],['Hinterhausen','#6a7a8a','#2e4048','#141e24'],['Opernplatz','#8a5ac0','#5a3a7a','#2a1a3a']];
Object.assign(KULISSE,{
bude:S=>{const f=S.f;return innen({...WAND,wand:'#4f7a86',links:'#28454e',rechts:'#38606a',sockel:'#6a4632'})
 +tL('#b0643a',tuerT(70,'Raus'))
 +R(192,76,70,84,'#2a1a14',O)+R(197,81,60,74,'#e8dcc0')+P('M206 92l12-6q9 7 18 0l12 6 5 14-9 4v38h-34v-38l-9-4z','#1f6a4a',O)+T(227,136,27,'8','#fff')
 +R(290,124,104,9,'#8a5a34',O)+P('M322 124v-6h20v6zM328 118v-8h8v8zM318 78h28q0 28-14 32-14-4-14-32zM318 82h-9q0 16 12 18M346 82h9q0 16-12 18','#e9c04a',O)+mehr(3,i=>R(362+i*10,94+i*4,8,30-i*4,['#b8323c','#3c78c8','#5a8a4a'][i],O))
 +fensterD(414,82,50,74,1)
 /* Schreibtisch mit Monitor */
 +R(478,88,222,150,'#16161e',O)+chatD(S)+(f.pw?'':R(488,96,202,132,'#24344a')+T(589,150,15,'Passwort?','#fff')+R(530,164,118,20,'#fff')+T(589,204,9,'Tipp: Getränk + Rückennummer','#8ec4e0'))+P('M574 238h30l6 14h-42z','#16161e',O)
 +kasten(716,134,76,160,'#dfe6ea')+P('M717 186h76','none','stroke="#7a8890" stroke-width="3"')+R(780,146,5,28,'#8d949e')+R(780,196,5,44,'#8d949e')+R(726,146,22,18,'#ffe28a',O)
 +P('M826 300l4-150h6l4 150z','#5a4a44',O)+P('M806 152l12-40h30l12 40z',f.lampe?'#ffe9a8':'#8a7a5a',O)+R(812,296,42,8,'#33262a',O)+(f.lampe?licht('M808 152h50l70 240H700Z','#ffe39a',.4)+licht('M800 120L440 200V300L800 300Z','#ffe39a',.18):'')
 +lampe(330,10,'#d8703a')+licht('M260 304H430L480 398H190Z','#ffe39a',.26)+dunkel},
auto:S=>{const f=S.f,an=f.an&&!f.stopp,z=(i)=>haus(`M${i*160} 262V${70+i%3*26}L${i*160+130} ${66+i%3*26}V262Z`,`M${i*160-8} ${74+i%3*26}l70-${34+i%2*14} 76 ${28+i%2*14}v10h-146z`,['#5a3a6a','#3a4a7a','#6a3a4e'][i%3],'#1c1238',[[i*160+22,104+i%3*22,28,30],[i*160+76,102+i%3*22,28,30]]);
 return nacht('au1','#120d38','#8a3a6a')+sterne([[120,30],[300,20],[520,34],[760,24],[890,50]])
 +`<g class="${an?'fahrt':''}">${mehr(9,z)}${mehr(5,i=>P(`M${i*240+148} 264V90h5v174z`,'#1b1028')+`<circle cx="${i*240+150}" cy="88" r="9" fill="#ffe9a8"/>`)}</g>`
 +(f.stopp==1?P('M796 262V130h6v132zM900 262V128h6v134z','#1b1028')+P('M784 130L918 124v10L784 142Z','#3c78c8',O)+mini('er',838,266,.62)+mini('sie',862,267,.62,-1)+neon(850,118,14,'Haltestelle','#ffd84a'):'')
 +(f.stopp==2||f.schnitt?`<g transform="translate(770 262) scale(.9)">`+P('M0 60Q-6 20 40 14L74 -26H160L196 16Q214 22 210 60Z','#d8353c',O)+P('M52 12L80 -18H112V12ZM120 12V-18H152L176 12Z','#40587c',O)+R(-2,30,14,10,'#ff5a3a')+'</g>':'')
 +R(0,262,960,138,'#2b2040')+P('M0 262H960v10H0z','#54405e')+`<g class="${an?'fahrt':''}">${mehr(13,i=>P(`M${i*120+10} 388h64l-6 8h-66z`,'#c9b27a'))}</g>`
 /* Karosserie hinten */
 +`<g class="${an?'rumpel':''}">`+P('M150 398Q140 296 210 276L262 170Q272 148 304 148H610Q640 148 662 172L742 268Q880 276 896 320L900 398Z','#2f6a8a',O)
 +P('M236 272L284 178Q290 166 306 166H600Q626 166 644 186L712 268V396H226Z','#221a30')+P('M300 178h140v88H252z','#4a4a7a','opacity=".5"')+P('M454 178h110v88H454z','#4a4a7a','opacity=".5"')
 +[330,470,590].map(x=>P(`M${x-44} 396V238q4-16 22-14l10 4 6 120h50v48z`,'#6a4a3a',O)).join('')+'</g>'+dunkel},
kammer:S=>innen({wand:'#8a3f2c',links:'#421a24',rechts:'#54202a',decke:'#1e0a16',sockel:'#54261f',leiste:'#c4783a',balken:'#30121a',boden:['#8a5230','#74422a','#9a6038'],lx:.5})
 +tL('#2f6b4a',tuerT(70,'Raus'))+R(306,146,386,8,N,'opacity=".4"')+[68,136].map((y,r)=>R(300,y,390,10,'#5c2c1a',O)+mehr(r?7:12,i=>r?P(`M${318+i*54} 136v-32h24v32z`,'#f3d9a0','opacity=".75" '+O):P(`M${312+i*32} 68v-24h4v-10h8v10h4v24z`,['#2f8f6c','#e0962e','#d8353c','#5a8fd0'][i%4],O))).join('')
 +`<circle cx="210" cy="140" r="43" fill="${N}" opacity=".5"/><circle cx="204" cy="134" r="42" fill="#1d0f1a"/>`+[36,27,18,9].map((r,i)=>`<circle cx="204" cy="134" r="${r}" fill="${['#f3d9a0','#2f6b4a','#f3d9a0','#d8353c'][i]}"/>`).join('')+(S.f.wette?P('M196 112l20 4-6 22-20-6z','#f3e4c0',O):'')
 +R(714,60,82,74,'#1d0f1a',O)+R(721,68,68,56,'#7fc4e0')+P('M724 118q18-20 32 0t30 0z','#2c6fc8')+`<circle cx="755" cy="98" r="9" fill="#f2c81f"/>`+P('M726 70h14l-16 50z','#fff','opacity=".4"')
 +schatten(850,90,314,20)+P('M848 314V150q46-62 96 0v172z','#b8222c',O)+P('M860 240V158q34-42 72 0v84z',S.f.musik?'#fff0a0':'#8a6a3a',O)+mehr(3,i=>R(868,172+i*20,56,10,'#7a2a55'))+R(864,254,66,44,'#4a1018',O)+(S.f.musik?licht('M848 316H944L930 398H780Z','#ff8a5a',.6):'')
 +lampe(380,14,'#2f6b4a')+lampe(610,10,'#2f6b4a')+licht('M250 340H520L560 398H190Z','#ffd36e',.3)+licht('M540 340H740L820 398H560Z','#ffd36e',.3)+dunkel,
gleis:S=>{const n=S.f.leg||0,[t,c,w,l]=HALT[n],frei=n==4||n==1;
 return (frei?nacht('gl1',n==4?'#0a1024':'#151a40',n==4?'#24405a':'#5a4a6a')+sterne([[90,40],[210,80],[330,34],[520,60],[700,30],[860,70],[610,96]])+`<circle cx="800" cy="70" r="24" fill="#ffe9a8"/>`+P('M0 230q160-50 340-20t320-16 300 14v84H0z',n==4?'#10201e':'#22301c')+(n==4?P('M560 292q120-34 330 0z','#2a5a78')+P('M600 286h60M700 282h90M640 292h120','none','stroke="#7ab0c8" stroke-width="2" opacity=".6"'):mehr(14,i=>P(`M${20+i*70} 262q8-22 16 0l-3 14h-10z`,'#4a7a3a',O)))+R(0,284,960,24,'#6a6478')+R(0,304,960,96,'#3a3648')
  :innen({wand:w,links:l,rechts:l,decke:'#11101e',sockel:misch(w,-.25),leiste:c,balken:'#1a1830',boden:['#7a7690','#69657f','#86829c'],lx:.5})+mehr(4,r=>mehr(15,i=>R(152+i*43,150+r*13,41,11,(i+r)%4?misch(w,.12):misch(w,.24),'opacity=".5"'))))
 +R(340,60,250,40,c,O)+T(465,89,25,t,'#fff')
 /* Tafel */
 +P('M612 58V108h140V58z','#101018',O)+[0,1].map(i=>T(682,78+i*19,12,n==4?(i?'':'Kein Betrieb. Doch.'):i?'Gleis 2  gleich':'Gleis 1  gleich','#ffcf3d')).join('')
 /* Zug */
 +(S.f.zugweg?'':P('M560 296V124Q564 108 584 108H930V296Z','#d8d4e6',O)+P('M560 212H930V240H560Z',c)+[596,790,866].map(x=>R(x,130,58,62,'#2a1f48',O)+R(x+4,134,50,54,'#ffe39a')).join('')+R(672,122,92,172,'#1b1430',O)+R(677,127,39,162,'#ffe39a')+R(720,127,39,162,'#ffd27a')+P('M560 284H930V298H560Z','#5c5486'))
 +R(0,296,960,8,'#ffcf3d')+(frei?strasse:'')+licht('M660 304h110l60 94H610Z','#ffe39a',.35)+(frei?laterne(150,300):lampe(300,10,c))+dunkel},
bahn:S=>{const f=S.f;return R(0,0,960,400,'#141020')+`<g class="${f.haelt?'':'fahrt'}">${mehr(9,i=>R(i*160,70,160,150,i%2?'#1a1630':'#201a3a')+R(i*160+60,96,50,10,'#ffcf6e','opacity=".8"')+P(`M${i*160+20} 220V70`,'none','stroke="#0c0a18" stroke-width="10"'))}</g>`
 +P('M0 0H960V70H0ZM0 220H960V310H0ZM0 60h40v170H0zM210 60h50v170h-50zM430 60h100v170h-100zM700 60h50v170h-50zM920 60h40v170h-40z','#b8b4cc',O)+R(0,0,960,40,'#8a86a4')+mehr(6,i=>R(40+i*160,22,100,10,'#fff6d0'))
 +R(438,44,84,250,'#5a5678',O)+R(444,50,35,238,'#8a86a8',O)+R(482,50,35,238,'#8a86a8',O)+R(449,70,25,90,'#201a3a')+R(487,70,25,90,'#201a3a')
 +R(548,10,270,34,'#101018',O)+T(683,33,16,f.anz||'Nächster Halt: ???','#ffb02e')
 +[[70,130],[270,150],[560,130],[760,150]].map(([x,w])=>P(`M${x} 214h${w}v58h-${w}z`,'#3c5a9a',O)+P(`M${x-4} 262h${w+8}l8 26H${x-10}z`,'#2f4a86',O)+mehr(5,i=>`<circle cx="${x+14+i*26}" cy="${228+i%2*18}" r="4" fill="#e8b23c"/>`)).join('')
 +P('M0 296H960V400H0Z','#4a465e')+mehr(12,i=>P(`M${i*90} 296l${-(40-i*6)} 104`,'none',`stroke="${N}" stroke-width="2" opacity=".35"`))+R(0,296,960,104,N,'filter="url(#korn)" opacity=".4"')+R(0,288,960,10,'#33304a')
 +P('M262 60V300M700 60V300','none','stroke="#e9c04a" stroke-width="7"')+P('M0 56H960','none','stroke="#e9c04a" stroke-width="5"')+mehr(9,i=>P(`M${60+i*104} 58v22l-9 12h18l-9-12`,'none','stroke="#e8e4d8" stroke-width="3"'))},
steintor:S=>nacht('st1','#151040','#c2466e')
 +sterne([[250,30],[300,70],[420,26],[520,60],[610,34],[690,52],[470,96]])+`<circle cx="560" cy="86" r="26" fill="#ffe9a8"/><circle cx="549" cy="79" r="22" fill="#421e4c"/>`
 +P('M200 300V206l34-6v-30h40v24l50-4v-40l22-18 22 18v46h60v-34h44v28l70-6v-24h38v40h60v90z','#3c1a4e')+[[246,184],[334,166],[356,196],[430,182],[546,186],[588,214],[500,222]].map(([x,y])=>R(x,y,8,11,'#ffcf6e','opacity=".75"')).join('')
 +haus('M-10 300L-4 60L60 14L236 44L246 300Z','M-20 68L62 -4L254 36L246 62L64 28L-8 86Z','#7c3346','#24123a',[[20,74,38,40],[92,76,38,40],[164,82,38,40]])+P('M-10 300L-4 60L18 46L14 300Z',N,'opacity=".3"')
 +tuer(150,184,62,116,'#2f7f86')+P('M22 180L126 178V262L22 266Z','#1b1028')+P('M28 186L120 184V256L28 260Z','#ffc46b')+P('M28 236L120 233V256L28 260Z','#7a3f24')+bier(50,234,.55)+bier(76,233,.55)+bier(102,232,.55)
 +P('M12 134L234 132V170L12 174Z','#1b1028',O)+neon(123,161,23,'Zur Ecke','#ff5a8a')
 +licht('M22 266h104l40 132H-10Z','#ffb35a',.34)
 +schatten(300,170,300,60)+P('M296 300L300 150H474L478 300Z','#2f6f78',O)+P('M284 158L306 118H470L490 158Z','#e0a92e',O)+mehr(5,i=>P(`M${288+i*41} 158l${17-i*4} -40h20l-9 40z`,'#fff3dc','opacity=".85"'))
 +P('M318 178H456V236H318Z','#1b1028')+P('M323 183H451V232H323Z','#5a5a66')+mehr(6,i=>P(`M323 ${190+i*8}h128`,'none','stroke="#3a3a46" stroke-width="2"'))+P('M310 234H464V244H310Z','#c4783a',O)+R(352,198,70,20,'#fff3dc',O)+T(387,213,11,'Zu. Rosi.','#8b1f1f')
 +P('M330 252H444V294H330Z','#245a62',O)+T(387,280,19,'Kiosk','#ffd84a')
 +haus('M716 300L730 92L962 58L982 300Z','M708 100L734 66L980 28V68Z','#4a3a80','#1c1438',[[756,104,40,40],[828,98,40,40],[900,92,40,40]])
 +P('M752 190L906 184V268L752 268Z','#1b1028')+P('M758 196L900 190V262L758 262Z','#ff9a5a')+P('M786 194v66','none','stroke="#c9ced6" stroke-width="4"')+P('M772 204q14-8 28 0l-5 44q-9 6-18 0z','#8a4a28',O)+P('M774 214q12 5 25 0M775 226q11 5 22 0M777 238q9 4 18 0','none','stroke="#d99a5a" stroke-width="3"')
 +P('M738 154L934 146V178L738 184Z','#1b1028',O)+neon(836,174,21,'Imbiss','#6affc0')+licht('M758 270H900L930 398H650Z','#ff9a5a',.3)
 +R(0,284,960,24,'#6f5470')+P('M0 298H960V310H0Z','#33203f')+R(0,308,960,92,'#2b2040')+mehr(12,i=>P(`M${i*84} 285v14`,'none','stroke="#4a3050" stroke-width="2"'))
 +P('M0 372L960 366M0 392L960 386','none','stroke="#120a1c" stroke-width="7"')+P('M0 370L960 364M0 390L960 384','none','stroke="#b7a9cc" stroke-width="2.200"')
 +licht('M96 306h110l20 92H40Z','#ff5a8a',.26)+licht('M760 306h120l40 92H720Z','#6affc0',.16)+strasse
 +laterne(268,300)+dunkel,
gasse:S=>{const f=S.f,n=nr(S),tt=n>=6;return nacht('ga1','#0f0c30','#6a2a5a')+sterne([[430,30],[470,70],[520,24]])
 +haus('M-10 300V20L300 40L312 300Z','M-20 26L-10 0H330L316 52Z','#4a2a4a','#170f2c',[[24,70,40,44],[234,76,40,44]])
 +tuer(96,166,86,134,'#1f1a26')+P('M96 160h96l-4-14h-88z','#8a2a3a',O)+P('M22 128L262 122V160L22 164Z','#120a1c',O)+neon(142,154,29,'Sansibar','#ff7a2a')+P('M204 210l20-10 4 46-22 4z','#e8dcc0',O)+T(216,228,8,'Rock!','#8b1f1f')
 +haus('M312 300L322 96L520 110L528 300Z','M306 104L326 74H516L530 116Z','#3a3a5c','#1a1a34',[[350,140,34,38],[450,142,34,38],[350,216,34,38]])
 +haus('M528 300L534 30L970 10V300Z','M524 38L536 6H980V24Z','#5a2438','#200e20',[[560,64,38,42],[880,58,38,42]])
 +tuer(690,160,90,140,tt?'#b8306a':'#3a2a34')+P('M596 96L884 88V148L596 154Z','#120a1c',O)+(tt?neon(740,134,36,'Titty Twister','#ff4ab0','class="flacker"')+P('M560 154l24-14-12 26 26-4-34 28 6-22-24 4z','#ffd84a',O+' class="flacker"')+licht('M690 300h96l70 98H620Z','#ff4ab0',.45):T(740,130,19,'(Schild defekt)','#5a3a4a'))
 +P('M832 300V214h70v86z','#33262e',O)+P('M838 220h58M838 240h58M838 260h58M838 280h58','none','stroke="#1a1014" stroke-width="3"')
 +R(0,284,960,24,'#5a4460')+P('M0 298H960V310H0Z','#2a1a36')+R(0,308,960,92,'#241a36')+mehr(12,i=>P(`M${i*84} 285v14`,'none','stroke="#3a2444" stroke-width="2"'))+licht('M96 302h90l50 96H40Z','#ff7a2a',.4)+strasse+laterne(420,300)+dunkel},
sansibar:S=>{const f=S.f;return innen({wand:'#4a1e2a',links:'#220e1a',rechts:'#34141f',decke:'#0e0610',sockel:'#2a1420',leiste:'#ff7a2a',balken:'#180a14',boden:['#3a2630','#2e1c28','#46303a'],lx:.55})
 +tL('#7a2a1a',tuerT(70,'Straße'))
 /* Bar */
 +R(166,74,200,9,'#5c2c1a',O)+flaschenreihe(174,74,8,24)+R(166,136,200,9,'#5c2c1a',O)+flaschenreihe(180,136,7,26)+neon(266,186,17,'Bier. Punkt.','#ffd84a')
 /* Bühne und DJ */
 +R(452,70,190,92,'#120810',O)+neon(547,104,22,'Rock','#ff4a3a')+neon(547,136,22,'Sansibar','#ff7a2a')+[416,664].map(x=>R(x,92,34,150,'#16121c',O)+[116,160,206].map(y=>`<circle cx="${x+17}" cy="${y}" r="13" fill="#2a2434" ${O}/><circle cx="${x+17}" cy="${y}" r="5" fill="#0c0613"/>`).join('')).join('')
 +R(712,98,74,100,'#22222c',O)+T(749,116,10,'Wechsler','#ffd84a')+R(722,124,54,16,'#0c1a14')+T(749,136,9,f.gewechselt?'Danke':'20 = 10+5+5','#6affa0')+R(728,150,42,6,'#0c0613')+R(730,168,38,20,'#0c0613',O)
 +tR('#3a2a5a',tuerT(876,'Garderobe',11))+(f.tanz?`<g class="lichter">${licht('M400 60L300 330H460Z','#ff4ab0',.3)+licht('M600 60L560 330H740Z','#4a9aff',.3)+licht('M520 60L430 340H600Z','#ffd84a',.24)}</g>`:'')
 +licht('M400 306H700L770 398H330Z','#ff7a2a',.34)+dunkel},
garderobe:S=>innen({wand:'#4a3a6a',links:'#221a36',rechts:'#33284c',decke:'#120c1e',sockel:'#33264a',leiste:'#c9a0e8',balken:'#1c142c',boden:['#5a4a5a','#4c3e4e','#66566a'],lx:.5})
 +tL('#7a2a1a',tuerT(70,'Nach oben',11))+R(300,84,420,8,'#8d949e',O)+mehr(13,i=>P(`M${316+i*31} 92v8l-13 12-3 ${74+i%3*12}h30l-3-${74+i%3*12}-11-12`,['#5a4232','#22222c','#6a2a3a','#2c3a34','#3a4a6a','#8a7a5a'][i%6],O))+(nr(S)==9&&!S.f.pelzda?P('M560 100l-15 12-4 90h40l-4-90z','#ff8ac0',O):'')
 +schild(180,96,104,'2 € / Jacke','#e0c8ff','#2a1a3a',14)+R(184,150,94,70,'#f3ead0',O)+T(231,170,9,'Keine Haftung für','#33222a')+T(231,184,9,'Jacken, Schirme','#33222a')+T(231,198,9,'und Freunde','#33222a')+lampe(500,8,'#8a5ac0')+licht('M400 304H640L700 398H330Z','#e8d0ff',.3)+dunkel,
twister:S=>innen({wand:'#6a1e4a',links:'#2e0e24',rechts:'#4a1636',decke:'#12060f',sockel:'#3a1230',leiste:'#ffb84a',balken:'#1e0a18',boden:['#4a2a40','#3c2036','#58344c'],lx:.5})
 +tL('#b8306a',tuerT(70,'Raus'))+R(300,70,330,9,'#5c2c3a',O)+flaschenreihe(310,70,14,23)+R(300,130,330,9,'#5c2c3a',O)+flaschenreihe(318,130,12,26)
 +neon(465,180,26,'Titty Twister','#ff4ab0')+R(176,92,92,66,'#e9c04a',O)+R(184,99,76,52,'#3a1a3a')+P('M196 146q8-34 26-30t24 28z','#c8306a')+T(222,112,6.5,'Stillleben mit Handtuch','#ffe0f0')
 +R(664,84,110,120,'#c8306a',O)+P('M664 84h30l-10 120h-20zM774 84h-30l10 120h20z','#8a1e4a',O)+T(719,150,11,'Séparée','#ffd0e8')
 +tR('#4a2a6a',tuerT(876,'WC (?)'))+`<ellipse cx="480" cy="64" rx="22" ry="20" fill="#d8d4e8" ${O}/>`+mehr(8,i=>P(`M${462+i%4*10} ${54+(i>>2)*12}h8v8h-8z`,['#ff9ad0','#fff','#9ad0ff'][i%3]))+licht('M300 304H640L720 398H220Z','#ff7ac0',.3)+dunkel,
twflur:S=>{const f=S.f,z=['#c8306a','#2f8a7a','#c9843a','#5a5ac0'];return innen({wand:'#5a3a6a',links:'#281a34',rechts:'#3e284c',decke:'#120a18',sockel:'#3a2446',leiste:'#ffb84a',balken:'#1c1024',boden:['#8a2a4a','#7a2442','#9a3254'],lx:.5})
 +tL('#4a2a6a',tuerT(70,'Zurück?'))+['Muschel','Palme','Anker','Kaktus'].map((t,i)=>tuer(196+i*150,128,84,166,z[i])+[
  P('M224 168q14-26 28 0l-14 16z','#ffe0c8',O),P('M388 190v-20M388 170q-14-8-16 4M388 170q14-8 16 4M388 170q-6-14-16-10M388 170q6-14 16-10','none','stroke="#d8ffd0" stroke-width="4" stroke-linecap="round"'),
  P('M538 156v32M526 166h24M524 178q2 12 14 12t14-12','none','stroke="#fff0c8" stroke-width="4" stroke-linecap="round"'),P('M688 192v-36M688 176h-10v-12M688 170h10v-10','none','stroke="#a8f0a0" stroke-width="7" stroke-linecap="round"')][i]).join('')
 +schild(330,64,280,'Hausordnung','#ffe0a0','#5a1a3a',17)+[260,600].map(x=>`<circle cx="${x+42}" cy="86" r="13" fill="#ffcf8a"/>`).join('')+licht('M240 300H700L780 398H160Z','#ffb0d0',.24)+dunkel},
treppe:S=>{const f=S.f,e=f.stock||0;return innen({wand:'#8a8a6a',links:'#4a4a38',rechts:'#62624c',decke:'#22221a',sockel:'#5a6a4a',leiste:'#c9b27a',balken:'#33301f',boden:['#8a8478','#7a7468','#969084'],lx:.5})
 +tL('#5a4a3a',tuerT(70,e?'Runter':'Straße'))+T(236,112,42,e?String(e):'EG','#fff','opacity=".5"')
 +P('M520 292V262h50v-30h50v-30h50v-30h50v-30h50v-34h40V292z','#a89a80',O)+mehr(5,i=>P(`M${520+i*50} ${262-i*30}h50v8h-50z`,'#d8c8a0',O))+P('M514 214L772 58','none','stroke="#5a3420" stroke-width="9"')+mehr(6,i=>P(`M${524+i*48} ${212-i*29}v50`,'none','stroke="#5a3420" stroke-width="4"'))
 +tuer(330,132,82,160,'#7a4a5a')+R(352,120,40,10,'#e9c04a',O)+T(372,128,7,e==1?'Krawuttke':e?'Susi':'Keller','#2a160c')+R(296,190,18,26,'#f3ead0',O)+R(301,196,8,13,f.licht?'#ff7a3a':'#8a8478',O)+lampe(470,10,'#8a8a6a')+(f.licht?licht('M380 300H640L720 398H300Z','#ffe39a',.3):'')+dunkel},
bett:S=>innen({...WAND,wand:'#4a5a8a',links:'#262f4e',rechts:'#36426a',sockel:'#3a466e',leiste:'#8aa0d8'})
 +tL('#b0643a',tuerT(70,'Flur'))+fensterD(176,82,86,96,1)+kasten(716,96,78,198,'#8a6a4a')+P('M755 100v192','none',`stroke="${N}" stroke-width="2.500"`)+R(746,186,5,22,'#ffe28a')+R(760,186,5,22,'#ffe28a')
 +R(420,70,130,74,'#2a1a30',O)+R(427,77,116,60,'#1f6a4a')+T(485,102,10,'Rugby ist ein Spiel','#fff')+T(485,120,12,'für harte Kerle','#fff')+licht('M300 304H640L700 398H220Z','#8ab0ff',.2)+dunkel
});

Object.assign(DEKO,{
bude:S=>{const f=S.f;return [{y:318,s:sofaS(170,330,'#8a4a6a')},
 {y:326,s:P('M466 326h250l30 20H500Z',N,'opacity=".35"')+P('M470 250h238v14H470z','#b5804a',O)+R(482,264,12,64,'#7a4a2a',O)+R(686,264,12,64,'#7a4a2a',O)+P('M520 242h118l6 9H514z','#33333f',O)+mehr(9,i=>R(526+i*12,244,9,4,i==5&&f.h==1?'#d8353c':'#e8e4f0'))+R(656,243,14,8,'#8d949e',O)},
 {y:330,s:P('M420 330v-34h44v34M442 296v-10M414 286h56','none','stroke="#22222c" stroke-width="7" stroke-linecap="round"')+P('M408 286V232q4-8 12-6v60z','#33333f',O)},
 {y:356,s:P('M104 356q-4-34 10-38h56q14 4 12 38z','#1f6a4a',O)+T(144,344,12,'Rugby','#fff')+P('M126 318q16-18 34 0','none','stroke="#143a2a" stroke-width="5"')},
 {y:364,s:P('M836 364q-4-36 12-40h70q14 4 10 40z','#2c6fc8',O)+T(882,350,12,'Wasserball','#fff')+P('M860 324q22-20 44 0','none','stroke="#14264f" stroke-width="5"')},
 vorne('<path d="M0 400v-30h50v30zM900 400v-24h60v24z"/>')]},
auto:S=>{const f=S.f,an=f.an&&!f.stopp;return [{y:900,s:`<g class="${an?'rumpel':''}">`
 +P('M642 262Q672 262 716 274V396H640Q664 330 642 262Z','#33262e',O)+P('M628 306L650 248','none','stroke="#16121c" stroke-width="9"')+`<ellipse cx="641" cy="272" rx="9" ry="31" transform="rotate(20 641 272)" fill="none" stroke="#16121c" stroke-width="7"/>`
 +R(668,272,40,22,'#16121c',O)+R(672,276,32,8,f.kassette?'#3a3a46':'#ffb02e')+(f.kassette?'':R(674,286,28,5,'#ffe28a'))+R(666,304,44,34,f.fach?'#120a14':'#5a4452',O)+(f.fach?'':`<circle cx="700" cy="321" r="3" fill="#ffcf5a"/>`)+`<circle cx="660" cy="352" r="6" fill="${an?'#6affa0':'#c9ced6'}" ${O}/>`
 +R(520,316,34,26,'#4a3a46',O)+(f.becher?(f.knie?flascheD(537,316,0,.8):''):mehr(4,i=>`<circle cx="${528+i%2*14}" cy="${318+(i>>1)*4}" r="5" fill="#e8b93c" ${O}/>`))
 +P('M160 398Q152 330 196 320H512V350H640V372H716V330H890L900 398Z','#2f6a8a',O)+P('M200 330H500V338H200Z','#8ec4e0','opacity=".5"')+R(560,356,44,8,'#c9ced6',O)+(f.fenster?'':P('M650 184L700 254H652Z','#cfe8ff','opacity=".22"'))
 +[250,820].map(x=>`<circle cx="${x}" cy="386" r="32" fill="#16121c" ${O}/><circle cx="${x}" cy="386" r="15" fill="#a99fb8" ${O}/>`).join('')+`<circle cx="892" cy="338" r="10" fill="#fff8d0" ${O}/>`+(an?P('M900 330l60-20v60l-60-22z','#fff0b0','opacity=".4"'):'')+'</g>'}]},
kammer:S=>[{y:326,s:P('M280 340H722L790 364H340Z',N,'opacity=".35"')+P('M270 236L726 230L720 336L280 340Z','#6b321c',O)+mehr(5,i=>P(`M${298+i*84} 256h66l-2 66h-62z`,'#8a4526',O)+P(`M${298+i*84} 256h12l-1 66h-9z`,N,'opacity=".35"'))+P('M256 220L742 212L744 234L254 242Z','#c4783a',O)+P('M256 220L742 212V218L256 226Z','#ffc46b')+P('M640 214v-48h14v-10h18v10h-6v48z','#ffcf5a',O)+mehr(5,i=>P(`M${322+(i%2)*2} ${216-i*4}l46-2v4l-46 2z`,i%2?'#f3e4c0':'#d9c090',O))
  +mehr(S.f.runden||0,i=>bier(392+i*24,222,.55,0))+(S.f.fass?bier(540,222,.95)+bier(584,221,.95):'')},
 ...(S.f.fass?[]:[{y:330,s:P('M120 330h60l20 14h-60z',N,'opacity=".4"')+P('M118 262q32-10 62 0l5 34-5 34q-30 10-62 0l-5-34z','#8d949e',O)+P('M114 284h70M114 308h70','none','stroke="#4a4e5a" stroke-width="5"')+T(149,300,11,'50 L','#fff')}]),
 vorne('<path d="M0 400V346h90v8H80v46h-8v-46H20v46zM850 400v-34q24-12 56 0v34z"/>')],
gleis:S=>{const f=S.f,n=f.leg||0,l=[];
 if(n==0)l.push({y:320,s:kasten(180,150,74,168,'#c8232c')+R(188,160,58,16,'#ffe2a0',O)+T(217,172,9,'Fahrkarten','#5c1420')+R(190,184,54,38,'#16243c',O)+T(217,208,14,'1,50 €','#8be8c0')+R(200,236,34,8,N)+R(196,262,42,22,N,O)},{y:318,s:P('M344 318V170H498V318Z','#7a4a9a',O)+P('M334 172L352 140H490L508 172Z','#ffd84a',O)+P('M356 184H486V248H356Z','#ffe39a',O)+P('M346 248H496V260H346Z','#c4783a',O)+T(421,164,15,'Rosis Kiosk','#5a1a3a')+flaschenreihe(364,248,5,16)});
 if(n==1)l.push({y:318,s:kasten(300,140,86,176,'#2f7a4a')+R(308,150,70,18,'#ffe2a0',O)+T(343,163,11,'Bier-o-Mat','#1f4a2a')+[0,1].map(i=>flaschenreihe(316,210+i*0,4,15)).join('')+R(310,220,66,20,'#16243c',O)+T(343,234,9,f.sauber?'Danke!':'Pfand rein','#8be8c0')+`<circle cx="343" cy="264" r="12" fill="${N}" ${O}/>`},{y:322,s:P('M416 322l6-40h54l6 40z','#8a8498',O)+`<ellipse cx="449" cy="282" rx="30" ry="8" fill="#6ab0d0" ${O}/>`+P('M449 280v-20q0-8 8-8','none','stroke="#c9ced6" stroke-width="5"')},{y:310,s:P('M512 304V150h6v154z','#33333f',O)+`<circle cx="515" cy="136" r="25" fill="#fff" stroke="#33333f" stroke-width="5"/>`+P(f.uhr?'M515 136V120M515 136L522 128':'M515 136L503 128M515 136L501 146','none','stroke="#111" stroke-width="4" stroke-linecap="round"')});
 if(n==2)l.push({y:312,s:R(196,130,86,110,'#2f5ac8',O)+`<circle cx="238" cy="166" r="18" fill="#ffd84a"/>`+T(239,204,13,'Blaue Stunde','#fff')+T(239,222,6,'Tango für Fortgeschrittene','#fff')+(f.riss?P('M250 240l12-26 20-10v36z','#3a1a2c'):'')},{y:318,s:R(306,150,22,168,'#4a4a5c',O)+R(300,166,34,46,'#101018',O)+`<circle cx="317" cy="228" r="8" fill="#6affa0" ${O}/>`+T(317,186,8,'INFO','#ffcf3d')});
 if(n==3)l.push({y:316,s:R(172,120,150,30,'#e0a02e',O)+T(247,141,13,'A  B  C  D  ?','#1d1420')+P('M176 316V190h140v126z','#2a1c10',O)+mehr(6,i=>P(`M182 ${204+i*18}h128`,'none','stroke="#6a4a2a" stroke-width="5"'))},{y:366,s:P('M470 366v-26h66v26z','#3c78c8',O)+P('M466 334h74v9h-74z','#fff',O)+T(503,360,10,'Kühl','#fff')});
 if(n==4)l.push({y:356,s:P('M364 300L560 180','none','stroke="#8a5a34" stroke-width="4"')+P('M560 180V290','none','stroke="#e8e4d8" stroke-width="1.200"')+P('M196 356v-34h48v34z','#5a7a3a',O)+P('M190 316h60v8h-60z','#3a5a2a',O)});
 l.push(vorne('<path d="M0 400v-42h70v42zM880 400q4-38 34-38t40 38z"/>'));return l},
bahn:S=>[vorne('<path d="M0 400v-20h960v20z" opacity=".6"/>')],
steintor:S=>[
 {y:322,s:P('M574 324h132l34 16H600Z',N,'opacity=".35"')+P('M586 324V150h7v174zM688 324V146h7v178z','#1b1028')+P('M572 152L708 144V156L572 164Z','#3c78c8',O)+P('M594 170L688 166V250L594 252Z','#a9d6f0','opacity=".22"')+P('M604 174l26-1-24 74h-10v-30z','#fff','opacity=".14"')
  +P('M586 268H698V277H586Z','#c4783a',O)+P('M600 277v46M684 277v46','none',`stroke="${N}" stroke-width="6"`)+(S.f.teddy?'':`<g transform="translate(640 132)"><circle r="11" fill="#c98f52" ${O}/><circle cy="-14" r="8" fill="#c98f52" ${O}/><circle cx="-6" cy="-20" r="3.500" fill="#c98f52"/><circle cx="6" cy="-20" r="3.500" fill="#c98f52"/></g>`)},
 {y:324,s:P('M538 326V108h7v218z','#8a80a0',O)+`<circle cx="541" cy="98" r="19" fill="#ffd84a" ${O}/><circle cx="541" cy="98" r="14" fill="#2f9c55"/>`+T(541,105,19,'H','#ffd84a')+schild(500,124,84,'Steintor','#fff3dc','#1d1420',15)+P('M520 284h42v40h-42z','#c8323c',O)+P('M514 278h54v8h-54zM530 262h22v16h-22z','#c8323c',O)+`<circle cx="541" cy="302" r="8" fill="#ffcf5a" ${O}/>`},
 vorne('<path d="M0 400V350q24-18 46 0v50zM884 400V340h8v-14h34v14h8v60z"/>')],
gasse:S=>[...(nr(S)==9?[{y:334,s:taxi(520,344)}]:[]),vorne('<path d="M0 400v-40h50v40zM890 400v-60q30-16 50 0v60z"/>')],
sansibar:S=>{const f=S.f;return [{y:322,s:tresen(170,190,236,'#3a1a14',82)+(f.glaeser||nr(S)!=9?'':mehr(4,i=>P(`M${196+i*38} 220v-26h16v26z`,'#e8e0f0','opacity=".7" '+O)))},{y:300,s:tresen(476,140,214,'#22202c',84)+`<ellipse cx="516" cy="198" rx="24" ry="6" fill="#16161e" ${O}/><ellipse cx="578" cy="198" rx="24" ry="6" fill="#16161e" ${O}/>`},
 {y:330,s:P('M690 330V262q0-10 12-10h72q12 0 12 10v68z','#6a2a22',O)+P('M700 300h76v26h-76z','#8a3a2c',O)},vorne('<path d="M0 400v-40q24-12 48 0v40zM880 400v-56h60v56z"/>')]},
garderobe:S=>[{y:324,s:tresen(330,350,232,'#3a2a5a',92)},vorne('<path d="M0 400v-40h48v40zM890 400v-50h50v50z"/>')],
twister:S=>{const f=S.f;return [{y:322,s:tresen(290,350,234,'#5a1a3e',90)+(f.glas7?P('M596 218v-42h26v42z','#e8e0f0','opacity=".6" '+O)+P('M599 218v-34h20v34z','#7a8a3a'):'')+mehr(f.runden||0,i=>bier(330+i*24,220,.5,0))+(nr(S)==8&&!f.klingel?'':'')+P('M560 218q0-14 14-14t14 14z','#e9c04a',O)+R(572,200,4,5,'#e9c04a')},
 {y:334,s:P('M690 334V250q0-12 14-12h70q14 0 14 12v84z','#a8285a',O)+P('M700 296h78v32h-78z','#c8406e',O)+(nr(S)==8&&!f.sesselfrei?mehr(6,i=>R(704+i%2*4,284-i*11,68,11,['#f4f0e8','#7ac0b8','#ff9ac8'][i%3],O)):'')},vorne('<path d="M0 400v-40q24-12 48 0v40zM880 400v-60h60v60z"/>')]},
twflur:S=>[vorne('<path d="M0 400v-50h40v50zM900 400v-50h40v50z"/>')],
treppe:S=>{const f=S.f,e=f.stock||0,l=[];if(e==0&&!f.karre)l.push({y:334,s:P('M452 334L436 220M470 334L454 220M432 218h28M448 332h40M440 252h20M446 292h20','none','stroke="#160c1f" stroke-width="9" stroke-linecap="round"')+P('M452 334L436 220M470 334L454 220M432 218h28M448 332h40M440 252h20M446 292h20','none','stroke="#c8323c" stroke-width="5" stroke-linecap="round"')+`<circle cx="454" cy="332" r="10" fill="#22222a" ${O}/>`});
 if(e==0)l.push({y:336,s:P('M196 300q20-30 60-20l8 30h-60z','#3c5a9a',O)+P('M264 300l20-26','none','stroke="#22222a" stroke-width="5"')+`<circle cx="210" cy="326" r="11" fill="#22222a" ${O}/><circle cx="254" cy="326" r="11" fill="#22222a" ${O}/>`+(f.gurt?'':P('M206 296q20 14 50 2','none','stroke="#f2801f" stroke-width="6"'))});
 if(e==1&&!f.oel)l.push({y:332,s:P('M424 332l-6-38h46l-6 38z','#c9b27a',O)+P('M428 294q12-24 26 0','none','stroke="#8a6a34" stroke-width="3"')+R(434,272,12,24,'#e8c83a',O)});
 if(e==1&&!f.blume)l.push({y:352,s:`<g transform="translate(560 350) scale(1.5)">${pflanze(0,0)}</g>`});l.push(vorne('<path d="M0 400v-40h44v40zM900 400v-46h40v46z"/>'));return l},
bett:S=>{const f=S.f,b=f.bau||[];return [{y:318,s:P('M290 330h420l30 22H320Z',N,'opacity=".4"')+P('M286 190h14v140h-14zM692 236h13v94h-13z','#7a4a2a',O)+P('M292 200Q292 186 310 188V300h-18z','#8a5a34',O)+P('M298 274H696V318H298Z','#7a4a2a',O)+P('M300 246h394v32H300z','#f2eee4',O)+P('M306 234q36-14 76 0v18h-76z','#fff',O)},
 ...(f.phase?[{y:347,s:P('M430 246q150-22 262 2l2 58q-130 14-268-2z','#3f6a94','opacity=".94" '+O)+P('M432 276q130-18 260 2','none','stroke="#fff" stroke-width="4" opacity=".5"')}]:[]),
 ...(b.length&&!f.gebaut||f.gebaut==1?[{y:346,s:b.map((k,i)=>({rball:`<g transform="translate(464 266)">${P('M-24 0Q0 -26 24 0Q0 26 -24 0Z','#a5602a',O)}</g>`,bkiste:kasten(492,232,70,50,'#2f8f86'),brett10:P('M470 208h190v14H470z','#7ab0d8',O)+P('M580 222l50 60M640 222l-50 60','none','stroke="#8d949e" stroke-width="5"'),kissen10:mehr(3,i=>R(492+i*50,184,46,26,'#e8b23c',O+' rx="8"'))}[k])).join('')}]:[]),
 ...(f.kram?[]:[]),
 {y:332,s:kasten(200,262,62,56,'#7a4a2a')+R(212,238,22,24,'#22222a',O)+T(223,254,9,f.phase==2?'05:12':'04:47','#ff5a3a')+P('M244 262v-20h10v20z','#fff',O)},
 ...(f.kiste10?[]:[{y:350,s:kasten(824,300,72,48,'#2f8f86')+mehr(3,i=>P(`M${834+i*20} 302v-14h9v14z`,'#7a4a1e',O))}]),...(f.ball10?[]:[{y:366,s:`<g transform="translate(150 356)">${P('M-24 0Q0 -26 24 0Q0 26 -24 0Z','#a5602a',O)+P('M-9 -3h18M-4 -7v8M0 -7v8M4 -7v8','none','stroke="#fff" stroke-width="2"')}</g>`}]),
 nachtD(f.phase?.34:.12),vorne('<path d="M0 400v-30h50v30zM890 400v-26h60v26z"/>')]}
});
