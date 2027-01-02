/* Aufruf: node tests/pruefen.cjs [desktop|hoch|quer] [de|en] [Kapitelnummer, leer = alle]
   Startet jedes Kapitel, tippt jeden Hotspot der Startszene an und probiert alle Verben. Meldet Fehler und fehlende Übersetzungen. */
const {chromium}=require('playwright');
const mode=process.argv[2]||'desktop',lang=process.argv[3]||'de',nur=+process.argv[4]||0;
const V={desktop:{viewport:{width:1280,height:800}},hoch:{viewport:{width:390,height:760},hasTouch:true,isMobile:true,deviceScaleFactor:2},quer:{viewport:{width:844,height:390},hasTouch:true,isMobile:true}}[mode];
(async()=>{const b=await chromium.launch(),p=await(await b.newContext(V)).newPage(),fehler=[];
 require('fs').mkdirSync('tests/bilder',{recursive:true});const bild=n=>p.screenshot({path:`tests/bilder/${mode}-${lang}-${n}.png`});
 p.on('pageerror',e=>fehler.push(e.message));p.on('console',m=>m.type()=='error'&&!/ERR_|Failed to load/.test(m.text())&&fehler.push(m.text()));
 await p.addInitScript(l=>localStorage.setItem('ingo-unterwegs-1l',l),lang);await p.goto('http://127.0.0.1:8123/index.html');await p.waitForTimeout(700);if(nur<2)await bild('titel');
 const tippe=(x,y)=>V.hasTouch?p.touchscreen.tap(x,y):p.mouse.click(x,y);
 /* spielt die laufende Szene zu Ende, nimmt bei Fragen Antwort n, danach reihum die nächste */
 const frei=async(n=0)=>{for(let i=0;i<600;i++){const s=await p.evaluate(()=>[Spiel.test.busy(),!!Spiel.test.wahl()&&document.querySelectorAll('#wahl button').length]);if(s[1])await p.evaluate(i=>document.querySelectorAll('#wahl button')[i].click(),n++%s[1]);else if(s[0])await p.evaluate(()=>Spiel.test.skip());else return;await p.waitForTimeout(20)}throw Error('hängt')};
 const kapitel=await p.evaluate(()=>KAPITEL.length);
 for(let k=nur||1;k<=(nur||kapitel);k++){await p.evaluate(k=>{document.querySelector('#b-menue').click();document.querySelector(`#kapitel2 [data-kap="${k}"]`).click()},k);await p.waitForTimeout(3200);await bild(k+'-rede');await frei();
  await p.click('#b-zeigen');await p.waitForTimeout(150);await bild(k+'-zeigen');await p.click('#b-zeigen');
  const ids=await p.evaluate(()=>Spiel.test.spots().map(h=>h.id||h.a));
  for(const id of ids){
   for(const v of[null,'look','talk','take','use','open']){
    const o=await p.evaluate(([id,v])=>{const T=Spiel.test,h=T.spots().find(h=>(h.id||h.a)===id);if(!h)return null;if(v)document.querySelector(`#verben [data-v=${v}]`).click();const[x,y,w,g]=T.rect(h);T.pan(x+w/2);const l=[];for(let i=1;i<12;i++)for(let j=1;j<12;j++){const a=x+w*i/12,b=y+g*j/12,t=T.treffer(a,b);if((t?.id||t?.a)===id)l.push([a,b,Math.hypot(a-x-w/2,b-y-g/2)])}l.sort((a,b)=>a[2]-b[2]);return l[0]?[...T.schirm(l[0][0],l[0][1]),l.length/121]:[]},[id,v]);
    if(o===null)break;if(!o.length){fehler.push(`${id} (${v||'antippen'}) ist verdeckt`);await p.evaluate(()=>document.querySelector('#verben [aria-pressed=true]')?.click());continue}
    await tippe(o[0],o[1]);let da=false;for(let i=0;i<80&&!da;i++){await p.waitForTimeout(50);da=await p.evaluate(()=>Spiel.test.busy())}
    if(!da)fehler.push(`${id} (${v||'antippen'}) reagiert nicht`);await frei(k)}}
  for(let n=0;n<3;n++){const s=await p.evaluate(()=>Spiel.test.spots().find(h=>h.a)?.a);if(s){await p.evaluate(()=>document.querySelector('#verben [data-v=talk]').click());const q=await p.evaluate(a=>{const T=Spiel.test,[x,y,w,g]=T.rect({a});T.pan(x+w/2);return T.schirm(x+w/2,y+g*.4)},s);await tippe(...q);await p.waitForTimeout(700);await frei(n)}}
  console.log('Kapitel',k,ids.length,'Hotspots geprüft')}
 await p.reload();await p.waitForTimeout(500);if(!await p.isVisible('#weiter'))fehler.push('Weiterspielen fehlt');else{await p.click('#weiter');await p.waitForTimeout(900);if(!await p.evaluate(()=>RAEUME[Spiel.S.scene]&&!document.querySelector('#view').hidden))fehler.push('Spielstand lädt nicht')}
 const fehlt=await p.evaluate(()=>[...FEHLT]);console.log(mode,lang,fehler.length?'FEHLER '+fehler.join(' | '):'ohne Fehler');if(lang=='en'&&fehlt.length)console.log('Englisch fehlt:',fehlt);await b.close();process.exit(fehler.length?1:0)})();
