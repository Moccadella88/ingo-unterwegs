/* KUNST für die Welt "Steintor": Schauplätze, Figuren und Gegenstände dieser Welt. */
const nacht=(id,a,b)=>`<defs>${G2(id,a,b)}<radialGradient id="dunkel" cx=".5" cy=".55" r=".72"><stop offset=".45" stop-color="${N}" stop-opacity="0"/><stop offset="1" stop-color="${N}" stop-opacity=".68"/></radialGradient></defs>`+R(0,0,960,300,`url(#${id})`);
/* Leuchtschrift: erst der weiche Schein, dann die Röhre */
const neon=(x,y,s,t,f,e='')=>`<g ${e}>${T(x,y,s,t,f,'filter="url(#w3)" opacity=".9"')}${T(x,y,s,t,misch(f,.55))}</g>`;
const laterne=(x,y)=>P(`M${x-4} ${y}L${x-2} 92h6L${x+6} ${y}Z`,'#1b1028',O)+P(`M${x-16} 92L${x-11} 62H${x+13}L${x+18} 92Z`,'#ffe9a8',O)+P(`M${x-14} 62L${x+1} 48L${x+16} 62Z`,'#1b1028')+P(`M${x-14} 94h30l70 206h-170z`,'#ffe39a','opacity=".16" filter="url(#w9)"');

Object.assign(KULISSE,{
steintor:S=>nacht('st1','#151040','#c2466e')
 +[[250,30],[300,70],[420,26],[520,60],[610,34],[690,52],[470,96]].map(([x,y])=>P(`M${x} ${y-4}l1.600 3 3.400 1-3.400 1.600-1.600 3.400-1.600-3.400-3.400-1.600 3.400-1z`,'#fff0b8')).join('')+`<circle cx="560" cy="86" r="26" fill="#ffe9a8"/><circle cx="549" cy="79" r="22" fill="#421e4c"/>`
 +P('M200 300V206l34-6v-30h40v24l50-4v-40l22-18 22 18v46h60v-34h44v28l70-6v-24h38v40h60v90z','#3c1a4e')+[[246,184],[334,166],[356,196],[430,182],[546,186],[588,214],[500,222]].map(([x,y])=>R(x,y,8,11,'#ffcf6e','opacity=".75"')).join('')
 /* Kneipe links */
 +haus('M-10 300L-4 60L60 14L236 44L246 300Z','M-20 68L62 -4L254 36L246 62L64 28L-8 86Z','#7c3346','#24123a',[[20,74,38,40],[92,76,38,40],[164,82,38,40]])+P('M-10 300L-4 60L18 46L14 300Z',N,'opacity=".3"')
 +tuer(150,184,62,116,'#2f7f86')+P('M22 180L126 178V262L22 266Z','#1b1028')+P('M28 186L120 184V256L28 260Z','#ffc46b')+P('M28 236L120 233V256L28 260Z','#7a3f24')+bier(50,234,.55)+bier(76,233,.55)+bier(102,232,.55)
 +P('M12 134L234 132V170L12 174Z','#1b1028',O)+neon(123,161,23,'Zur Ecke','#ff5a8a')
 +licht('M22 266h104l40 132H-10Z','#ffb35a',.34)
 /* Kiosk in der Mitte */
 +schatten(300,170,300,60)+P('M296 300L300 150H474L478 300Z','#2f6f78',O)+P('M284 158L306 118H470L490 158Z','#e0a92e',O)+mehr(5,i=>P(`M${288+i*41} 158l${17-i*4} -40h20l${-9-i*0} 40z`,'#fff3dc','opacity=".85"'))
 +P('M318 178H456V236H318Z','#1b1028')+P('M323 183H451V232H323Z','#ffe39a')+mehr(9,i=>R(328+i*13.600,188,9,17,['#d8353c','#2f9c55','#f0a51f','#3c78c8'][i%4],'opacity=".9"'))+P('M323 208H451','none','stroke="#8a5230" stroke-width="3"')+mehr(7,i=>R(330+i*17,213,12,15,['#fff','#ff9ac0','#7fe3ff'][i%3],'opacity=".85"'))+P('M310 234H464V244H310Z','#c4783a',O)
 +P('M330 252H444V294H330Z','#245a62',O)+T(387,280,19,'Kiosk','#ffd84a')+licht('M318 300H456L520 398H270Z','#ffe39a',.3)
 /* Imbiss rechts */
 +haus('M716 300L730 92L962 58L982 300Z','M708 100L734 66L980 28V68Z','#4a3a80','#1c1438',[[756,104,40,40],[828,98,40,40],[900,92,40,40]])
 +P('M752 190L906 184V268L752 268Z','#1b1028')+P('M758 196L900 190V262L758 262Z','#ff9a5a')+P('M826 194v66','none','stroke="#c9ced6" stroke-width="4"')+P('M812 204q14-8 28 0l-5 44q-9 6-18 0z','#8a4a28',O)+P('M814 214q12 5 25 0M815 226q11 5 22 0M817 238q9 4 18 0','none','stroke="#d99a5a" stroke-width="3"')
 +P('M738 154L934 146V178L738 184Z','#1b1028',O)+neon(836,174,21,'Imbiss','#6affc0')+licht('M758 270H900L930 398H650Z','#ff9a5a',.3)
 /* Gehweg, Straße, Schienen */
 +R(0,284,960,24,'#6f5470')+P('M0 298H960V310H0Z','#33203f')+R(0,308,960,92,'#2b2040')+mehr(12,i=>P(`M${i*84} 285v14`,'none','stroke="#4a3050" stroke-width="2"'))
 +P('M0 372L960 366M0 392L960 386','none','stroke="#120a1c" stroke-width="7"')+P('M0 370L960 364M0 390L960 384','none','stroke="#b7a9cc" stroke-width="2.200"')
 +licht('M330 306h120l60 92H280Z','#ffe39a',.2)+licht('M96 306h110l20 92H40Z','#ff5a8a',.26)+licht('M760 306h120l40 92H720Z','#6affc0',.16)+strasse
 +laterne(268,300)+dunkel
});

Object.assign(DEKO,{
steintor:S=>[
 /* Haltestelle */
 {y:322,s:P('M574 324h132l34 16H600Z',N,'opacity=".35"')+P('M586 324V150h7v174zM688 324V146h7v178z','#1b1028')+P('M572 152L708 144V156L572 164Z','#3c78c8',O)+P('M594 170L688 166V250L594 252Z','#a9d6f0','opacity=".22"')+P('M604 174l26-1-24 74h-10v-30z','#fff','opacity=".14"')
  +P('M586 268H698V277H586Z','#c4783a',O)+P('M600 277v46M684 277v46','none',`stroke="${N}" stroke-width="6"`)},
 {y:324,s:P('M538 326V108h7v218z','#8a80a0',O)+`<circle cx="541" cy="98" r="19" fill="#ffd84a" ${O}/><circle cx="541" cy="98" r="14" fill="#2f9c55"/>`+T(541,105,19,'H','#ffd84a')+schild(500,124,84,'Steintor','#fff3dc','#1d1420',15)+P('M528 184h27v38h-27z','#fff6d8',O)+P('M532 191h19M532 198h19M532 205h13M532 212h16','none','stroke="#7a6a82" stroke-width="2"')},
 vorne('<path d="M0 400V350q24-18 46 0v50zM884 400V340h8v-14h34v14h8v60z"/>')]
});
