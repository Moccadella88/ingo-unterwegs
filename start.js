/* Titelbild und Start */
document.querySelector('#titelbild').innerHTML=`<svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMax slice"><defs>${G2('z1','#1a1250','#ff6a6a')}</defs>`
 +R(0,0,960,600,'url(#z1)')+`<circle cx="480" cy="380" r="122" fill="#fff0b8"/>`
 +P('M0 470V330h60v-40h70v60h50V250h90v90h46v-60l30-26 30 26v90h70v-40h80v40h60v-70h66v40h40V240h84v80h50v-50h60v50h74v150z','#6b2460')
 +[[86,316],[206,280],[234,280],[206,312],[336,292],[546,364],[620,330],[742,268],[772,268],[742,300],[846,300],[900,346],[140,370],[440,362]].map(([x,y])=>R(x,y,13,18,'#ffcf6e','opacity=".85"')).join('')
 +P('M0 470H960V600H0Z','#241536')+P('M350 470H610L800 600H160Z','#ff9a5a','opacity=".26"')
 +P('M0 500L960 494M0 524L960 516','none','stroke="#0f0816" stroke-width="8"')+P('M0 498L960 492M0 522L960 514','none','stroke="#c9b6dc" stroke-width="2.500"')
 +`<g transform="translate(150 0)">`+P('M-4 540V270h9v270z','#1b1028')+`<circle cx="0" cy="256" r="27" fill="#ffd84a" ${O}/><circle cx="0" cy="256" r="20" fill="#2f9c55"/>`+T(0,266,27,'H','#ffd84a')+schild(-64,296,128,'Steintor','#fff3dc','#1d1420',21)+'</g>'
 +`<g transform="translate(566 548) scale(1.24)">${dummy({...FIGUREN.susi,id:'susi'})}</g><g transform="translate(396 550) scale(1.187)">${dummy({...FIGUREN.ingo,id:'ingo'})}</g>`+P('M0 600V540l40-8 10 20h70l14 48zM960 600V500q-60 0-80 44l-60 12-10 44z',N)+'</svg>';
/* Welche Fassung läuft hier? Auf GitHub Pages die Spielversion, sonst die Demo. */
const NUMMER='1.0',live=/\.github\.io$/.test(location.hostname),ver=document.querySelector('#version');
ver.innerHTML='<span></span> '+NUMMER;document.querySelector('#farbtipp').hidden=!/SamsungBrowser/.test(navigator.userAgent);ver.firstChild.dataset.de=live?'Spielversion':'Demoversion';
Spiel.init();
