/* WELT 1: Steintor, Kapitel 6 bis 10. Kapitel 1 bis 5 und die Anmeldung der Welt stehen in steintor.js. */
const gast=(id,x,y,dir=1)=>({id,x,y,dir});
/* Ingos Arm über Susis Schultern: ab jetzt gehen die beiden eng nebeneinander */
const unterhaken=async()=>{const f=F();f.hockt=0;f.duo=1;f.eng=1;f.pennt=1;const s=Spiel.wo('susi');remove('ingo');put('ingo',s.x-s.dir*64,Math.max(s.y-6,348),s.dir);sfx('stempel');await wait(300)};
Object.assign(RAEUME,{
/* ================= 6. + 9. SANSIBAR ================= */
sansibar:{musik:6,schwips:1,walk:[60,910,348,390],
 cast:S=>{const f=S.f,n=nr(S),l=[gast('rocko',262,316)];
  if(!f.leer)l.push(gast('dj',548,300));
  if(n==6&&!f.leer)l.push(gast('sabine',380,372),gast('mandy',508,360),gast('nicole',648,374,-1));
  if(n==9)l.push(gast('sabine',380,372),gast('mandy',508,360),gast('nicole',620,374,-1));
  if(!f.duo&&S.ctrl=='ingo')l.push(gast('susi',330,362));
  if(!f.duo&&S.ctrl=='susi')l.push(n==9&&f.wach!=1?gast('ingo',736,338,-1):gast('ingo',560,380));return l},
 async enter(){const f=F(),n=nr();
  if(n==6&&!f.i1){f.i1=1;await card(6);await D(`susi: Die SANSIBAR! Riechst du das?
    ingo: Bier, Leder und Nebelmaschine.
    susi: Zuhause.
    ingo: Und da ist eine Tanzfläche! Und da sind FRAUEN auf der Tanzfläche!
    susi: Eins nach dem anderen. Jacken weg, Bier her, Hüfte los.`)}
  if(n==9&&!f.i1){f.i1=1;Spiel.tanz(['sabine','mandy','nicole'],1);await card(9);await D(`susi: So. Wieder in der Sansibar. Unsere Jacken hängen unten. Und an mir hängt Ingo.
    ingo: Chrrrr ...
    susi: Hundertzehn Kilo. Netto. Ich muss ihn erst mal irgendwo abstellen.`)}
  if(n==9&&f.wach==1&&!f.i2){f.i2=1;f.tanz=1;redraw();Spiel.tanz(['ingo','sabine','mandy','nicole'],1);await D(`susi: So, Ingo, ich habe die Jacken, wir k...
    susi: ...
    ingo: SUSI! Schau mal! Das ist SABINE! Und MANDY! Und NICOLE! Alle GLEICHZEITIG!
    sabine: Er tanzt wie ein Kühlschrank, der sich freut!
    nicole: Er hat uns allen erzählt, dass er Wasserball spielt!
    mandy: Und dann hat er uns HOCHGEHOBEN! ALLE DREI!
    susi: Ich war VIER MINUTEN weg.
    susi: *rollt mit den Augen, bis man nur noch Weiß sieht*`)}
  else if(n==9&&f.wach==1){Spiel.tanz(['ingo','sabine','mandy','nicole'],1)}
  if(n==9&&f.wach==2&&!f.i3){f.i3=1;f.tanz=0;redraw();await D(`susi: So, die Jacken hängen wieder. Jetzt tanze ich auch eine R...
    ingo: Chrrrrrr ...
    susi: NEIN.
    sabine: Er hat sich hingesetzt und war weg. Mitten im Refrain.
    susi: Das ist jetzt ein Scherz. Das ist eine versteckte Kamera. HALLO? KAMERA?`)}},
 hs:[
  {id:'strasse',n:'Zur Straße',r:[26,90,90,212],at:[84,362],dir:-1,d:'use',exit:1,use:()=>R_('sansibar').raus()},
  {id:'unten',n:'Zur Garderobe',r:[846,90,88,212],at:[880,362],dir:1,d:'use',exit:1,look:'Treppe runter zur Garderobe. Es riecht nach nassem Leder und verlorenen Handschuhen.',use:()=>R_('sansibar').runter()},
  {id:'theke',n:'Leere Gläser',if:S=>nr(S)==9&&!S.f.glaeser,r:[186,190,150,34],at:[330,360],dir:-1,d:'take',look:'Vier leere Gläser. Auf jedem ist Pfand. Ich werde hier noch reich.',...alle(async()=>{const f=F();if(!f.teuer)return D(`ich: Ich räume doch nicht freiwillig auf. So weit ist es noch nicht. Noch nicht.`);f.glaeser=1;sfx('plopp');give('leerglaeser');redraw();await D(`ich: Vier Uhr morgens. Ich sammle Gläser. Mutter wäre stolz oder besorgt.`)})},
  {id:'auto',n:'Wechselautomat',r:[710,96,78,106],at:[670,358],dir:1,d:'use',look:'"Wechselautomat. Nur GLATTE Scheine." Ein Spießer im Rockladen.',use:'Er blinkt. Er will einen Schein. Einen glatten.',items:{knitter:async()=>{sfx('alarm');await D(`ich: Rein damit ... *surr* ... und wieder raus.
     ich: Noch mal ... *surr* ... wieder raus. Er sagt: "Schein unlesbar. Bitte bügeln."
     ich: Bügeln. Um Mitternacht. In einer Rockbar. Ich brauche Hitze. Oder GEWICHT.`)},glatt:async()=>{const f=F();drop('glatt');f.gewechselt=1;sfx('kasse');give('kleing6');redraw();await D(`ich: *surr* ... Er nimmt ihn! Er hat sogar kurz geschnurrt!`)}}},
  {id:'sessel',n:S=>S.f.sessel?'Sessel mit Ingo':'Ledersessel',if:S=>!(S.f.sessel&&S.f.wach!=1),r:[690,250,98,82],at:[660,366],dir:1,d:'look',look:'Ein alter Ledersessel. Er hat mehr Konzerte erlebt als der DJ.',use:()=>R_('sansibar').sessel(),items:{knitter:()=>R_('sansibar').buegeln()}},
  {id:'floor',n:'Tanzfläche',r:[440,322,190,62],at:[540,366],d:'use',look:'Die Tanzfläche. Sie klebt. Das ist gut, dann fällt man langsamer.',use:()=>R_('sansibar').tanzen()},
  {a:'rocko',at:[290,360],dir:-1,d:'talk',look:'Rocko, der Barkeeper. Lange Haare, kurzer Geduldsfaden, gutes Bier.',talk:()=>R_('sansibar').rocko(),items:{kleing6:()=>D(`rocko: Behalt das für Moni. Die nimmt nur Münzen. Bei mir läuft heute alles auf den Deckel.`),knitter:()=>D(`rocko: Was ist das? Origami?`),leerglaeser:async()=>{drop('leerglaeser');give('pfandgeld');sfx('kasse');await D(`rocko: Du räumst auf? Freiwillig? Willst du hier ANFANGEN?
     ich: Ich will hier AUFHÖREN.
     rocko: Zwei Euro Pfand. Und mein Respekt.`)},marke:()=>D(`rocko: Die gehört nach unten zu Moni. Ich verkaufe nur Bier. Und Weisheit.`)}},
  {a:'dj',at:[560,362],dir:-1,d:'talk',look:'DJ Donner. Er hört auf dem linken Ohr nichts mehr und auf dem rechten nur Bass.',talk:()=>R_('sansibar').dj(),items:{kassette:()=>R_('sansibar').kassette()}},
  ...['sabine','mandy','nicole'].map(id=>({a:id,at:{sabine:[310,376],mandy:[583,376],nicole:[720,380]}[id],n:S=>nr(S)==9||S.f['k'+id]?FIGUREN[id].name:{sabine:'Frau mit braunen Haaren',mandy:'Frau mit Locken',nicole:'Frau mit Brille'}[id],d:'talk',look:S=>S.ctrl=='ingo'?'Die kenne ich! Von irgendwoher! Vom Computer!':'Sie tanzt. Sie hat keine Ahnung, was gleich auf sie zukommt.',talk:()=>R_('sansibar').frau(id)})),
  {a:'susi',d:'talk',look:'Susi. Er trinkt und schaut sich das an wie einen Tierfilm.',talk:()=>D(`susi: Mach nur. Ich bin hier hinten und lerne.`)},
  {a:'ingo',at:S=>nr(S)==9&&!S.f.duo&&S.f.wach!=1?[660,366]:null,d:'talk',look:S=>nr(S)==9?(S.f.wach==1?'Er tanzt. Er hat zwei Stunden geschlafen und tanzt. Ich hasse ihn ein bisschen.':'Er schläft. Mit offenem Mund. Ein Nachtfalter überlegt noch.'):'Ingo. Er wippt schon. Der Boden wippt mit.',talk:()=>R_('sansibar').ingo(),use:()=>R_('sansibar').ingo(),take:()=>R_('sansibar').ingo(),items:{biere6:()=>R_('sansibar').anstossen(),knitter:()=>D(`ingo: Den habe ich dir doch gerade gegeben. Willst du ihn noch glatter? Dann müsste ich mich draufSETZEN.`),jacken:()=>R_('sansibar').ingo(),susihandy:()=>D(`ich: Eine Nachricht weckt ihn nicht noch mal. Sein Akku ist leer. Und meiner auch bald.`)}}
 ],
 async runter(){const f=F(),n=nr();if(n==6&&S_().ctrl=='ingo')return D(`ich: Da unten sind nur Jacken. Hier oben sind FRAUEN.`);if(n==9&&f.duo&&!f.unter)return D(`ich: Mit Ingo auf der Schulter die Treppe runter? Dann sind wir sehr schnell unten. Aber nicht am Stück. Erst muss er in den Sessel.`);if(n==9&&f.duo)return D(`ich: Nein. Ich habe alles. Raus hier, bevor er wieder tanzt.`);return go('garderobe',200,358,1)},
 async raus(){const f=F(),n=nr();if(n==9){if(f.duo&&f.fertig)return go('gasse',300,360,1);return D(f.duo?`ich: Ohne Jacken? Nein. In meiner Jacke ist mein Wohnungsschlüssel.`:`ich: Ohne Ingo? Verlockend. Aber nein.`)}
  if(f.leer)return go('gasse',300,360,1);return D(S_().ctrl=='ingo'?`ich: Jetzt gehen? Ich habe gerade erst angefangen!`:`ich: Wir sind durch halb Niedersachsen gefahren, um hier REINZUKOMMEN. Ich gehe nicht nach fünf Minuten wieder.`)},
 async sessel(){const f=F(),n=nr();if(n==9&&f.duo&&!f.unter){f.duo=0;f.eng=0;f.sessel=1;f.hockt=1;f.unter=1;remove('ingo');put('ingo',736,338,-1);sfx('stempel');return D(`ich: Vorsichtig ... und ... Ingo ist gelandet.
    ich: So. Du bleibst hier. Ich hole die Jacken. Nicht weglaufen.
    ingo: Chrrrr.
    ich: Das war ein Ja.`)}
  if(n==6&&has('knitter'))return R_('sansibar').buegeln();return D(`ich: Wenn ich mich jetzt hinsetze, ist die Nacht vorbei.`)},
 async buegeln(){if(S_().ctrl!='susi')return;drop('knitter');await D(`ich: Schein auf den Sessel. Und jetzt: Ingo, setz dich mal hin.
   ingo: Wieso?
   ich: Du siehst müde aus.
   ingo: ICH? Ich bin NIE müde. Ich kann die ganze Nacht ... oh. Das ist aber bequem.`);sfx('quietsch');await wait(500);give('glatt');await D(`ich: Zehn Sekunden mit Ingo-Druck. Der Schein ist jetzt so glatt, dass man sich darin spiegeln kann.
   ingo: Habe ich gerade GEBÜGELT?`)},
 async ingo(){const f=F(),n=nr();
  if(n==6){if(f.leer)return D(`ingo: Wo sind alle hin? Das Lied war doch gar nicht so schlecht. Ich kenne es auswendig!`);
   if(f.p==3){if(!f.gefragt){f.gefragt=1}return D(`ich: Ingo, komm, wir ziehen weiter.
     ingo: Jetzt?! Nur noch EINE Runde! Ich habe erst mit allen dreien geredet! Aber noch nicht mit allen dreien ZWEIMAL!
     ich: Solange hier getanzt wird, kriege ich den nicht raus. Also darf hier nicht mehr getanzt werden.
     ich: Ich brauche Musik, bei der JEDER geht.`)}
   if(!f.zwan){f.zwan=1;give('knitter');return D(`ich: Ingo, hast du noch Geld?
     ingo: Klar! Hinten in der Hose. Moment ... hnnng ... die sitzt etwas eng ... hier!
     ich: Ist das ein Zwanziger oder ein Kaugummi?
     ingo: Zwanziger. Der Kaugummi ist noch drin.`)}
   return D(f.jacke?`ingo: Mir ist warm. Wohin mit der Jacke?
     ich: Zur Garderobe. Die Treppe runter.`:`ingo: Bier! Tanzen! Oder Tanzen mit Bier!`)}
  if(f.duo)return D(`ingo: Chrrrr ... Eckball ... chrrrr ...`);
  if(f.wach==1)return D(`ich: Ingo! Wir gehen! Ich habe die JACKEN!
    ingo: JETZT? Es ist gerade so schön! Häng sie noch mal auf! Nur EIN Lied!
    sabine: Nur EIN Lied!
    mandy: Nur EIN Lied!
    ich: *Seufz.* Gut. Ich bringe die Jacken wieder RUNTER. Ich bin ein Jackenaufzug.`);
  if(!f.unter||!f.wach)return D(`ich: Schlaf schön. Ich hole die Jacken.`);
  if(!f.bier9)return D(`ich: INGO! WACH AUF! SCHON WIEDER!
    ingo: Chrrrr ... Mandy ... links ... chrrr ...
    ich: Ich brauche erst ein Bier. Dann denke ich nach.`);
  if(!has('jacken')){f.versuch=1;return D(`ich: Er wacht nicht mehr auf. Ich habe gewartet, ich habe getrunken, ich habe ihm ins Ohr gesungen.
    ich: Also dasselbe wie vorhin. Erst die Jacken. Dann den Arm. Dann den Rest.`)}
  drop('jacken');f.jacke=1;f.sessel=0;await unterhaken();f.fertig=1;Spiel.neu('susi');Spiel.neu('ingo');await D(`ich: Jacke an, Jacke an, Arm über die Schulter ... und HOCH!
    ingo: Chrrr ... du riechst gut ... chrrr ...
    ich: Das ist die Garderobe. Los. Links. Rechts. Links. Nein, das ANDERE Links.`)},
 async anstossen(){const f=F();if(f.jacke)return D(`ich: Mit Jacke tanzt man nicht. Erst zur Garderobe.`);drop('biere6');f.bier=1;f.prost=1;sfx('prost');Spiel.neu('susi');Spiel.neu('ingo');await D(`ingo: Auf die Sansibar!
   susi: Auf uns!
   ingo: Auf die Bahn!
   susi: NEIN.
   ingo: Komm, wir gehen auf die Tanzfläche! MIT Bier!`)},
 async rocko(){const f=F(),n=nr();
  if(n==9){if(f.wach!=2)return D(`rocko: Der Quadratische schon wieder. Soll ich ihm eine Decke bringen?`);if(f.bier9)return D(`rocko: Leere Gläser bringen Pfand. Ich sage es nur. Du siehst aus wie jemand, der Pfand braucht.`);f.bier9=1;f.bier=1;Spiel.neu('susi');sfx('prost');await D(`ich: Ein Bier. Gegen die Verzweiflung.
     rocko: Geht aufs Haus. Verzweiflung ist bei uns inklusive.
     ich: *gluck gluck gluck* ... So. Vielleicht ist er ja inzwischen von allein aufgewacht.
     ingo: CHRRRRRRRR.
     rocko: Nein.`);f.bier=0;Spiel.neu('susi');return}
  if(S_().ctrl=='ingo')return D(`rocko: Na, Großer? Noch eins?
    ich: Später. Ich muss arbeiten.`);
  if(f.jacke)return D(`ich: Zwei Bier!
    rocko: Mit Jacke gibt es bei mir nichts. Ist zu heiß. Letzte Woche ist mir einer eingelaufen. Garderobe ist unten.`);
  if(has('biere6')||f.prost)return D(`rocko: Ihr habt doch gerade erst.`);sfx('kasse');give('biere6');await D(`rocko: Zwei Bier. Eins normal, eins für den Schrank.`)},
 async tanzen(){const f=F(),n=nr();if(n==9)return D(f.wach==1?`ich: Ich tanze nicht. Ich trage Jacken. Das ist mein Leben jetzt.`:`ich: Ich habe heute genug getragen. Meine Füße auch.`);if(f.leer)return D(`ich: Leer. Ich habe eine Tanzfläche getötet. Mit einem Jodler.`);if(f.p)return D(S_().ctrl=='ingo'?`ich: Erst reden, dann tanzen. Ich bin ja kein Tier.`:`ich: Ich brauche eine Pause. Und Ingo braucht einen Aufpasser.`);
  if(!f.prost)return D(`ich: Ohne Bier auf die Tanzfläche? Wohin dann mit den Händen?`);
  f.tanz=1;redraw();Spiel.tanz(['ingo','susi','sabine','mandy','nicole'],1);await wait(900);await D(`susi: Schau, Ingo! Der TACKLE!
    ingo: Schau, Susi! Der FREIWURF!
    rocko: Die Theke hat gerade gewackelt.
    ingo: Susi. SUSI. Siehst du die Frau da?
    susi: Welche?
    ingo: ALLE! Die kenne ich! Aus meinen CHATS!
    susi: Aus DEINEN Chats? Und die sind trotzdem hier?
    ingo: Halt mein Bier. Nein, warte. Ich nehme es mit.`);Spiel.tanz(['ingo','susi','sabine','mandy','nicole'],0);f.tanz=0;f.p=2;f.duo=0;Spiel.wechsel('ingo');await D(`ich: Drei Frauen. Drei Chats. Ich muss nur noch wissen, WER wer ist. Ich höre einfach gut zu.`)},
 async frau(id){const f=F(),n=nr();if(n==9)return D({sabine:`sabine: Er hat mir WIRKLICH von Wasserball erzählt. Ohne Pferde. Ich bin ein bisschen enttäuscht.`,mandy:`mandy: Ich habe extra mein Internet gekündigt. Und dann steht er HIER.`,nicole:`nicole: Du bist also Susi. Bist du Single?
    ich: Ich bin gerade in einer Beziehung mit hundertzehn Kilo Schlaf.`}[id]);
  if(S_().ctrl=='susi')return D(f.p==3?`ich: Entschuldigung, gehört der zu dir?
    ${id}: Er sagt, er spielt Wasserball.
    ich: Ja. Das sagt er.`:`ich: Hallo.
    ${id}: Hallo!
    ich: ... Mehr hatte ich nicht vorbereitet.`);
  if(f['k'+id])return D({sabine:`sabine: Wie, KEINE Pferde? Gar keine?`,mandy:`mandy: Ich habe mein ganzes Profil gelöscht. Wie hast du mich GEFUNDEN?`,nicole:`nicole: Und Susi ist WIRKLICH hier? Wo?`}[id]);
  await D({sabine:`ich: Hi, na wie geht's?
    sabine: Super! Ich war heute reiten. Reitest du auch?
    ich: Ach ganz gut, ich komme gerade vom Training.
    sabine: Moment. DAS habe ich doch heute schon mal gelesen ...`,mandy:`ich: Hi, na wie geht's?
    mandy: Gut. Endlich mal ein Abend ohne Handy. Ich habe heute alles gekündigt. ALLES.
    ich: Ach ganz gut, ich komme gerade vom Training.
    mandy: Oh nein. Oh nein, oh nein, oh nein.`,nicole:`ich: Hi, na wie geht's?
    nicole: Hallo! Du kommst mir bekannt vor. Hast du manchmal eine Kappe auf?
    ich: Ach ganz gut, ich komme gerade vom Training.
    nicole: Und hattest du nicht einen Freund mit Bier dabei?`}[id]);
  for(;;){const a=await choose([['Du bist Sabine!','sabine'],['Du bist Mandy!','mandy'],['Du bist Nicole!','nicole']]);if(a==id)break;await D(`${id}: Falsch. Aber du hast es mit viel Überzeugung gesagt.
     susi: Hör doch mal ZU, Ingo!`)}
  f['k'+id]=1;sfx('ding');await D({sabine:`sabine: Ja! Und du bist der mit dem Wasserball! Wo hast du dein Pferd?
    ich: Hast du Lust auf etwas Haha-Hihi?
    sabine: HAHAHA!
    ich: Das war das Haha! Jetzt fehlt nur noch das Hihi!`,mandy:`mandy: Ich bin UMGEZOGEN wegen dir!
    ich: Ich spiele übrigens Wasserball!
    mandy: ICH WEISS!
    ich: Sie weiß es noch! Sie hat es sich GEMERKT!`,nicole:`nicole: Der mit der Kappe! In echt bist du ja noch breiter. Du passt gar nicht aufs Foto.
    ich: Man muss es quer halten. Hast du Lust auf ...
    nicole: Nein. Aber tanzen kannst du.`}[id]);
  if(f.ksabine&&f.kmandy&&f.knicole){f.p=3;Spiel.wechsel('susi');await D(`susi: Er hat jetzt mit allen drei gesprochen. Keine ist weggelaufen. Es ist ein historischer Abend.
    susi: Aber es ist auch spät, und ich will noch weiter. Wie kriege ich ihn hier raus?`)}},
 async dj(){const f=F(),n=nr();if(n==9)return D(`dj: Heute keine Kassetten mehr! Ich habe immer noch einen Jodler im Ohr!`);if(f.p!=3)return D(`dj: WAS?
    ich: ICH HABE NICHTS GESAGT!
    dj: JA, LÄUFT!`);
  await D(`ich: Kannst du was ANDERES spielen?
    dj: ICH SPIELE ALLES! HAUPTSACHE, KEINER KENNT ES! HAST DU WAS DABEI?`)},
 async kassette(){const f=F();if(nr()!=6)return;if(f.p!=3)return D(`ich: Jetzt noch nicht. Diese Kassette ist eine Waffe. Die zieht man nur im Notfall.`);
  if(!f.etikett)return D(`dj: "Volksmusik Vol. 7"? Nur über meine LEICHE! Ich habe einen RUF!
    ich: Das Etikett verrät alles. Das müsste weg.`);
  drop('kassette');sfx('plopp');await D(`dj: Keine Beschriftung? Ein GEHEIMES Demo-Tape? Von WEM?
    ich: Das darf ich nicht sagen. Sehr underground. Eher ... Alm-underground.
    dj: Das läuft SOFORT!`);Spiel.musik(8);sfx('quietsch');await D(`radio: HOLLADIOOOO, DIE KUH STEHT AUF DER AAAALM ...
    rocko: MACH DAS AUS!
    dj: ES KLEMMT! DIE KASSETTE KLEMMT!
    sabine: Ich muss weg!
    mandy: Ich ziehe NOCH MAL um!
    nicole: Grüßt mir Susi!`);await Promise.all([walk('sabine',90,366),walk('mandy',90,362),walk('nicole',90,370)]);f.leer=1;f.duo=1;f.kass=0;for(const i of ['sabine','mandy','nicole','dj'])remove(i);redraw();await D(`ingo: Wo sind denn alle hin?
    susi: Keine Ahnung. Komm, Ingo. Frische Luft.
    ingo: Aber das ist VOL. 7! Da kommt gleich das mit der ZIEGE!`)}
},
/* ================= 6. + 9. GARDEROBE ================= */
garderobe:{musik:3,walk:[60,900,344,388],cast:()=>[gast('moni',500,318)],
 async enter(){const f=F();if(f.g1)return;f.g1=1;await D(nr()==9?`moni: Ach. Der ohne den anderen.
   ich: Der andere sitzt oben. Er ist ... im Ruhezustand.`:`moni: Willkommen in der Unterwelt. Zwei Euro pro Jacke. Ich nehme nur Münzen und keine Ausreden.`)},
 hs:[
  {id:'hoch',n:'Nach oben',r:[26,90,90,212],at:[84,360],dir:-1,d:'use',exit:1,use:()=>go('sansibar',800,360,-1)},
  {id:'preis',n:'Preisschild',r:[180,92,110,36],at:[250,358],d:'look',look:'"2 Euro / Jacke." Früher war das der Preis für die Jacke.'},
  {id:'zettel',n:'Aushang',r:[182,146,98,74],at:[250,358],d:'look',look:'"Keine Haftung für Jacken, Schirme und Freunde." Das letzte Wort ist handschriftlich ergänzt.'},
  {id:'stange',n:'Kleiderstange',r:[300,80,420,150],at:[420,360],d:'look',look:'Dreihundert Jacken. Zweihundertneunzig davon schwarz. Moni kennt jede beim Vornamen.',take:'Moni schaut. Moni schaut IMMER.'},
  {a:'moni',at:[500,362],d:'talk',look:'Garderoben-Moni. Sie hat in 30 Jahren eine einzige Jacke verloren. Sie spricht nicht darüber.',talk:()=>R_('garderobe').moni(),items:{
   knitter:()=>D(`moni: Das nehme ich nicht. Ich weiß nicht mal, was es ist.`),glatt:()=>D(`moni: Schöner Schein. Aber ich nehme nur MÜNZEN. Oben steht ein Wechselautomat.`),
   kleing6:async()=>{const f=F();drop('kleing6');sfx('kasse');f.jacke=0;Spiel.neu('susi');Spiel.neu('ingo');give('marke');await D(`moni: Vier Euro. Zwei Jacken. Eine Marke.
     ingo: Meine hat innen einen Bären drauf.
     moni: Das interessiert mich mehr, als ich zeigen darf.
     moni: Nummer 66. Nicht verlieren. Und nicht UMDREHEN.`)},
   marke:()=>R_('garderobe').holen(),pelz:async()=>{const f=F();drop('pelz');f.pelzda=0;f.pelzweg=1;give('jacken');f.wach=1;redraw();sfx('ding');Spiel.neu('susi');await D(`ich: Die sind falsch.
     moni: Schade. Die standen dir.
     moni: Du hast die Marke falsch herum gehalten. Das ist die 66. Der Punkt ist UNTEN. Hier, eure Jacken.
     ich: Da ist der Bär! Endlich! Jetzt nur noch Ingo wecken und nach Hause!`)},
   jacken:async()=>{const f=F();if(f.wach!=1||!f.i2)return D(`moni: Du hast sie doch gerade erst bekommen.`);drop('jacken');give('marke');f.wach=2;f.hockt=1;await D(`moni: Du bringst sie WIEDER?
     ich: Er tanzt.
     moni: Wer?
     ich: Der Ruhezustand.
     moni: ... Hier, die Marke. 66. Punkt unten.`)},
   pfandgeld:async()=>{const f=F();drop('pfandgeld');drop('marke');give('jacken');sfx('kasse');f.bezahlt=1;await D(`moni: Zwei Euro. Und die Jacken. Zum LETZTEN Mal heute.
     ich: Ich kenne diese Jacken jetzt besser als meine Familie.
     moni: Der Bär heißt übrigens Rüdiger. Steht im Kragen.`)},
   leerglaeser:()=>D(`moni: Gläser gehören nach oben zu Rocko. Ich nehme nur, was Ärmel hat.`)}},
  {a:'ingo',d:'talk',look:'Ingo schaut die Jacken an, als wären es Frauen.',talk:()=>D(`ingo: Die da hinten in Leder hat mir zugezwinkert.
    ich: Das ist ein Knopf, Ingo.`),items:{knitter:()=>D(`ingo: Den musst du glatt machen. Mit Gewicht. Ich bin da kein Experte.`)}}
 ],
 async moni(){const f=F(),n=nr();if(n==6)return D(f.jacke?`moni: Zwei Jacken, vier Euro. In Münzen.
    ich: Ingo, hast DU Geld?
    ingo: Frag mich mal. Also richtig. Von Mann zu Mann.`:`moni: Ich passe auf den Bären auf.`);
  if(has('marke')&&f.wach!=2)return R_('garderobe').holen();if(f.pelzda&&has('pelz'))return D(`moni: Rosa steht dir.`);
  if(f.wach==2){if(f.bezahlt)return D(`moni: Raus jetzt. Mit Liebe.`);return R_('garderobe').holen()}
  return D(`moni: Na? Will er jetzt mit oder nicht?`)},
 async holen(){const f=F();if(nr()!=9)return D(`moni: Ihr seid doch gerade erst gekommen!
    ich: Stimmt. Und Bier hatten wir auch noch keins.`);
  if(f.wach==2){if(!f.versuch)return D(`moni: Schon wieder? Schläft er denn sicher? So richtig? Prüf das lieber noch mal. Ich hänge die nicht ein drittes Mal auf.`);f.teuer=1;return D(`ich: Einmal die 66, bitte. Punkt unten.
     moni: Das macht zwei Euro.
     ich: Ich habe doch schon BEZAHLT!
     moni: Für EINMAL Aufhängen. Ihr hattet ZWEIMAL Aufhängen. Das ist Verschleiß am Bügel.
     ich: Ich habe keinen Cent mehr.
     moni: Oben stehen immer leere Gläser herum. Ich sage nur: PFAND.`)}
  const a=await choose([['Einmal die 99, bitte.',0],['Einmal die 66, bitte.',1],['Einmal die ... Moment ...',2]]);drop('marke');f.pelzda=1;give('pelz');redraw();sfx('plopp');await D((a==1?`moni: 66? Hier steht aber 99. Du hältst sie falsch herum. Oder ich. Egal.
   `:a==2?`moni: Gib her. Das ist eine 99.
   `:'')+`moni: Bitte sehr. Zweimal rosa Plüsch.
   ich: ...
   ich: Das sind nicht unsere.
   moni: Bist du sicher? Die Marke lügt nie.`)}
},
/* ================= 7. + 8. TITTY TWISTER ================= */
twister:{musik:8,schwips:1,walk:[60,900,346,390],
 cast:S=>{const f=S.f,n=nr(S),l=[gast('sascha',n==8?390:470,316)];if(n==7){l.push(gast('manfred',380,360),gast('heinz',632,352,-1));if(S.ctrl=='ingo'&&!f.p)l.push(gast('susi',280,364));if(S.ctrl=='susi')l.push(gast('ingo',500,360))}
  else{l.push(gast('manfred',240,362),gast('heinz',632,352,-1));if(!f.duo)l.push(f.hockt?gast('ingo',736,342,-1):gast('ingo',500,360))}return l},
 async enter(){const f=F(),n=nr();if(f.i1)return;f.i1=1;await card(n);if(n==7)await D(`susi: Es ist sehr ... rosa hier.
    ingo: Und wo ist jetzt das Twister? Ich sehe keine bunten Punkte.
    susi: Warum tragen die Leute hier Bademäntel?
    ingo: Die kommen bestimmt auch gerade vom Training.
    manfred: Hallöchen! Was für ein ... KREUZ! Darf ich dir ein Bier ausgeben?
    ingo: Klar! Nette Leute hier!`);
  else await D(`susi: Ich war ZEHN MINUTEN weg.
    sascha: Er hat das große Glas getrunken. Das GANZE.
    susi: Und jetzt?
    ingo: Chrrrrrr ...
    susi: Er schläft. Im STEHEN. Wie ein Pferd. Sabine würde sich freuen.
    susi: Gut. Er steht ja stabil. Dann trinke ich erst mal in Ruhe zwei Bier. Das ist mein Plan. Er hat keine Schwächen.`)},
 hs:[
  {id:'raus',n:'Ausgang',r:[26,90,90,212],at:[84,362],dir:-1,d:'use',exit:1,use:()=>R_('twister').raus()},
  {id:'wc',n:'WC (?)',r:[846,90,88,212],at:[880,362],dir:1,d:'use',exit:1,look:'"WC (?)". Das Fragezeichen beunruhigt mich.',use:()=>nr()==7&&S_().ctrl=='susi'?go('twflur',170,358,1):D(S_().ctrl=='ingo'?`ich: Ich muss nicht. Ich bin ein geschlossenes System.`:`ich: Da gehe ich NIE wieder rein. Ich habe Dinge gesehen. Und Mau-Mau gespielt.`)},
  {id:'bild',n:'Gemälde',r:[176,92,92,66],at:[260,360],dir:-1,d:'look',look:'"Stillleben mit Handtuch". Das Handtuch hat einen sehr friedlichen Ausdruck.'},
  {id:'sep',n:'Séparée',r:[664,84,110,120],at:[650,362],dir:1,d:'open',look:'Ein Vorhang. Dahinter kichert jemand. Dahinter kichert noch jemand.',use:()=>R_('twister').sep(),open:()=>R_('twister').sep(),take:()=>R_('twister').sep()},
  {id:'klingel',n:'Thekenklingel',r:[556,198,38,26],at:[560,362],d:'use',look:'Eine Klingel. Daneben steht: "Bitte nur bei echter Sehnsucht."',use:()=>R_('twister').klingel()},
  {id:'glas',n:'Riesenglas',if:S=>nr(S)==7,r:[592,172,34,48],at:[560,364],dir:1,d:'look',look:'Ein Bierglas. 0,5 Liter. Aber das ist kein Bier. Bier raucht nicht.',use:()=>R_('twister').heinz(),take:()=>D(`heinz: Finger weg. Das ist MEINS. Bestell dir selbst eins.`)},
  {id:'sessel',n:S=>S.f.weich?'Sessel mit Samtkissen':S.f.sesselfrei?'Freier Sessel':nr(S)==8?'Sessel voller Handtücher':'Sessel',if:S=>!S.f.hockt,r:[690,238,98,96],at:[655,366],dir:1,d:'look',look:S=>S.f.sesselfrei?'Eine ruhige Ecke. Weiche Lehne wäre noch gut. Er soll ja nicht aufwachen. Also noch nicht.':'Ein Sessel in der Ecke. Darauf liegen SEHR viele Handtücher.',...alle(()=>R_('twister').sessel()),items:{kissen8:async()=>{const f=F();if(!f.sesselfrei)return D(`ich: Erst müssen die Handtücher weg. Sonst wird das ein Turm.`);drop('kissen8');f.weich=1;sfx('plopp');await D(`ich: Herzkissen an die Lehne. So. Kopfseite gesichert.`)}}},
  {a:'sascha',at:S=>nr(S)==8?[325,364]:[470,362],d:'talk',look:'Barmann Sascha. Goldene Fliege, schnelle Hände, langer Blick.',talk:()=>R_('twister').sascha(),items:{ingohandy:()=>D(`sascha: Leer? Das kenne ich. Ich habe ein Ladekabel.`)}},
  {a:'manfred',at:S=>nr(S)==7?[440,366]:[310,368],dir:-1,d:'talk',look:'Manfred. Er riecht nach Sandelholz und hat seit zehn Minuten nicht geblinzelt.',talk:()=>R_('twister').manfred()},
  {a:'heinz',at:[560,366],dir:1,d:'talk',look:'Der lange Heinz. Er sitzt nicht, er lehnt. Vermutlich seit gestern.',talk:()=>R_('twister').heinz()},
  {a:'susi',at:[350,368],dir:-1,d:'talk',look:'Susi. Er hält sein Bier und schaut sich um. Er schaut sich SEHR um.',talk:()=>D(`susi: Ingo, fällt dir hier irgendwas auf?
    ich: Ja! Alle sind so FREUNDLICH!`)},
  {a:'ingo',at:S=>S.f.hockt?[660,368]:[430,368],dir:1,d:'talk',look:S=>nr(S)==7?'Ingo redet. Der Mann nickt. Ingo hält das für ein Fachgespräch.':S.f.auf?'Er steht. Er schläft. Er ist beides. Er ist Schrödingers Ingo.':'Er schläft. Sein Bizeps zuckt. Der Bizeps ist noch wach.',talk:()=>R_('twister').ingo(),use:()=>R_('twister').ingo(),take:()=>R_('twister').tasche(),
   items:{eis:async()=>{const f=F();if(!f.hockt)return D(`ich: Noch lasse ich ihn schlafen. Er sieht so friedlich aus.`);drop('eis');f.eis=1;sfx('plopp');Spiel.wackel('ingo');await D(`ich: Einen Eiswürfel in den Kragen ... noch einen ... den ganzen Becher.
     ingo: Chrrr ... Freibad ... schön ... chrrr ...
     ich: Natürlich. Wasserballer. Kaltes Wasser ist für ihn ein Schlaflied.`);await versucht()},
    ingohandyv:async()=>{const f=F();drop('ingohandyv');f.handda=1;await D(`ich: Handy in die Hand. Die Finger schließen sich von allein. Der Daumen geht in Stellung.
     ich: Jetzt müsste ihm nur noch jemand SCHREIBEN.`)},ingohandy:()=>D(`ich: Das Handy ist leer. Er auch.`),kissen8:()=>D(`ich: Ein Kissen für einen Mann, der steht? Erst brauche ich einen Platz für ihn.`),susihandy:()=>handy()}}
 ],
 async raus(){const f=F();if(nr()==7)return D(S_().ctrl=='ingo'?`ich: Gehen? Der Mann bezahlt ALLES! So nett war noch nie jemand zu mir!`:`ich: Erst die Toilette. Dann die Flucht.`);if(!f.duo)return D(f.auf?`ich: Er steht. Jetzt muss ich ihn nur noch mitnehmen.`:`ich: Ohne Ingo gehe ich nicht. Ich habe es kurz überlegt. Sehr kurz. Na ja, mittellang.`);
  sfx('tuer');return ch(9)},
 async sep(){const f=F();if(nr()==7)return D(S_().ctrl=='ingo'?`ich: Hallo? Spielt ihr da drin Twister?
    ansage: Hihi! Willst du mitspielen?
    ich: Nein danke, ich habe Knie.`:`ich: Ist hier die Toilette?
    ansage: Hihi! NEIN!`);if(f.kiss)return D(`ich: Ich mache den Vorhang nie wieder auf. Wir haben uns alle erschrocken.`);f.kiss=1;sfx('plopp');give('kissen8');await D(`ich: Entschuldigung, ich bräuchte nur kurz ein Kissen ...
    ansage: Aber GERN! Willst du auch den Rest?
    ich: NUR DAS KISSEN!`)},
 async klingel(){const f=F();sfx('ding');if(nr()==7)return D(`sascha: Du hast geklingelt, mein Hübscher?
    ich: Nur mal so. Ich mag Knöpfe.
    sascha: Ich habe noch mehr davon.
    ich: An der Weste? Ja, sehe ich.`);if(!f.hockt||f.bim)return D(`sascha: Sehnsucht?
    ich: Nur nach meinem Bett.`);f.bim=1;await D(`ich: *DING* *DING* *DING* *DING* *DING*
    ingo: Chrrr ... Halbzeit ... chrrr ...
    sascha: Bitte. Meine Ohren.`);await versucht()},
 async sessel(){const f=F();if(nr()==7)return D(`ich: Hinsetzen? Dann sieht man meine Brust nicht mehr so gut.`);if(!f.sesselfrei){if((f.runden||0)<2)return D(`ich: Aufräumen? Erst mein Bier. Der Plan war ZWEI Bier.`);f.sesselfrei=1;redraw();sfx('plopp');return D(`ich: Zwölf Handtücher. Ich fasse sie nur mit den Fingerspitzen an. Und denke dabei an Rugby.`)}
  return D(f.weich?`ich: Der Platz ist fertig. Fehlt nur noch der Gast. Ganz vorsichtig.`:`ich: Die Lehne ist aus Holz. Wenn Ingos Kopf dagegenfällt, ist die LEHNE kaputt. Da muss etwas Weiches hin.`)},
 async manfred(){const f=F(),n=nr();
  if(n==8)return D(`manfred: Sogar beim Schlafen spannt er an. Faszinierend.
    ich: Manfred, du hast ihm sechs Bier ausgegeben.
    manfred: SIEBEN. Man gönnt sich ja sonst nichts.`);
  if(S_().ctrl=='susi')return D(`manfred: Geh ruhig. Ich passe gut auf ihn auf.
    ich: Das ist genau das, was mir Sorgen macht.`);
  if(f.p)return D(`manfred: Und dein Rücken? Trainierst du den AUCH?
    ich: Klar. Ich kann damit Türen zumachen.`);
  f.runden=f.runden||0;if(f.runden>=3)return D(`manfred: Noch eins? Ich habe Zeit. Ich habe SO viel Zeit.`);
  const r=f.runden;await D([`manfred: Sag mal, was machst du denn für einen Sport?`,`manfred: Und da trägt man wirklich nur so eine ... KLEINE Badehose?`,`manfred: Du hast unglaublich interessante ... Unterarme. Darf ich mal?`][r]);
  const a=await choose([[['Wasserball!',0],['Ich komme gerade vom Training.',0]],[['Zwei übereinander. Wegen der Gegner.',1],['Und eine Kappe. Für die Ohren.',2]],[['Klar, drück ruhig. Tut mir nicht weh.',3],['Links ist der bessere.',3]]][r]);
  await D([`manfred: WASSERBALL! Nass UND muskulös! Sascha, ein Bier für diesen Mann!
    ich: Endlich fragt mal jemand richtig nach!`,`manfred: Zwei. Übereinander. Sascha! Noch ein Bier! Und für mich ein Glas Wasser. Ins Gesicht.`,`manfred: Und eine Kappe. Wie FÜRSORGLICH. Sascha! Noch ein Bier!`,`manfred: Wie BETON! Sascha! NOCH eins! Und eins für den großen Freund!
    ich: Susi! Der Mann interessiert sich für SPORT!
    susi: Ja, Ingo. Für Sport.`][a]);
  f.runden=r+1;f.bier=1;sfx('prost');Spiel.neu('ingo');Spiel.neu('susi');Spiel.schwips(f.runden);redraw();if(f.runden==3&&f.flirt)await R_('twister').muss();else if(f.runden==3)await D(`sascha: Na, Großer? Ich will auch mal mit dir reden.`)},
 async muss(){const f=F();await D(`susi: Ingo, ich muss mal. Seit dem vierten Bier. Und das war in Hinterhausen.
    ich: Da hinten steht "WC" mit einem Fragezeichen.
    susi: Rühr dich nicht vom Fleck. Und geh mit NIEMANDEM irgendwohin.
    ich: Warum sollte ich? Hier gibt es doch alles.`);f.p=1;Spiel.wechsel('susi')},
 async sascha(){const f=F(),n=nr();
  if(n==7){if(S_().ctrl=='susi')return D(`ich: Wo ist hier die Toilette?
     sascha: Hinten durch. Eine der Türen. Immer schön die Hausordnung lesen, Süßer.
     ich: Danke. Wieso SÜSSER?`);
   if(f.p==3)return R_('twister').mixen();
   if(f.flirt)return D(`sascha: Wenn du mal etwas brauchst, IRGENDWAS, ich habe bis sechs Dienst.
     ich: Danke! Salzstangen wären toll!`);
   await D(`sascha: Na, mein Großer? So stark, und ganz allein hier?
     ich: Nein, mit Susi. Der steht da.
     sascha: Ich meine ... hast du jemanden zu Hause, der auf dich wartet?`);await choose([['Mein Handtuch. Das muss ich noch aufhängen.',0],['Nein, die Tür geht von allein zu.',1]]);
   await D(`sascha: Haha! Du bist süß. Weißt du, was ich an Männern mag? Breite Schultern.
     ich: Ja, die sind praktisch. Beim Tragen.
     sascha: Ich könnte dich die ganze Nacht anschauen.
     ich: Ich habe da auch ein Foto. Mit Kappe.
     sascha: *seufz* Du merkst es wirklich nicht, oder?
     ich: Doch, klar. Das Bier ist ein bisschen warm. Aber ich wollte nichts sagen.`);f.flirt=1;if(f.runden>=3)await R_('twister').muss();return}
  if((f.runden||0)<2){f.runden=(f.runden||0)+1;f.bier=1;sfx('prost');Spiel.neu('susi');redraw();Spiel.schwips(f.runden);if(f.runden==1)return D(`ich: Ein Bier, bitte.
     sascha: Dein Freund ist ein bisschen schwer von Begriff.
     ich: Er ist ein bisschen schwer von ALLEM.
     sascha: Ich habe zwei Stunden mit ihm geflirtet. Er hat mir seine Trainingszeiten aufgeschrieben.`);
    Spiel.wackel('ingo');return D(`ich: Und noch eins.
     sascha: Sag mal, kippt er?
     ich: Er schwankt. Das ist der Wind.
     sascha: Wir sind DRINNEN.
     ich: Stimmt. Ich sollte ihn irgendwo hinsetzen. In die Ecke. Ganz vorsichtig. Auf etwas Weiches.`)}
  if(!f.hockt)return D(`sascha: Setz ihn in die Ecke. Aber räum vorher die Handtücher weg. Und mach es ihm gemütlich.`);
  if(!f.eisda){f.eisda=1;give('eis');return D(`ich: Ich will gehen. Wie kriege ich ihn wach?
     sascha: Eis? Eis hilft gegen alles. Außer gegen Herzschmerz.`)}
  if(has('ingohandy')&&!f.kab){f.kab=1;give('kabel');return D(`ich: Hast du ein Ladekabel?
     sascha: Für dich? Nur gegen eine Telefonnummer.
     ich: ... Klar. 0511 ...
     sascha: Das ist doch die von dem Großen!
     ich: Er freut sich über JEDE Nachricht. Glaub mir.
     sascha: Hier ist das Kabel. Und eine Steckdose. Und mein Herz.`)}
  return D(f.vers>=3?`sascha: Vielleicht musst du ihn mit etwas wecken, was er LIEBT.
     ich: Da gibt es nur zwei Dinge. Wasserball und Nachrichten von Frauen.`:`sascha: Hast du schon geklingelt? Oder ihn angeschrien? Ich höre das hier öfter.`)},
 async heinz(){const f=F(),n=nr();
  if(n==8)return D(`heinz: Ein guter Mann. Hat das ganze Glas geschafft.
    ich: Und du? Wieso stehst DU noch?
    heinz: Ich stehe nicht. Ich bin festgeklebt.`);
  if(S_().ctrl=='susi')return D(`ich: Was ist denn da drin?
    heinz: Ja.`);
  if(f.p!=3)return D(`ich: Was trinkst du da?
    heinz: Feierabend.
    ich: Sieht stark aus.
    heinz: Nichts für Kinder. Komm wieder, wenn dein Aufpasser weg ist.`);
  if(f.rezept)return D(`heinz: Klarer zuerst, da ist man noch klar. Grüner zuletzt, denn so sieht man danach aus. Und Brauner und Grüner reden nicht miteinander. Nie nebeneinander!`);
  f.rezept=1;await D(`ich: So ein Glas will ich auch!
    heinz: Den "Feierabend"? Ein halber Liter. Vier Sorten. Alles hart. Den habe ich 1983 erfunden, und seitdem hat ihn keiner mehr ausgetrunken.
    ich: Ich bin Wasserballer. Ich schlucke beruflich.
    heinz: Die REIHENFOLGE ist wichtig, Junge. Klarer zuerst, da ist man noch klar. Grüner zuletzt, denn so sieht man danach aus. Und Brauner und Grüner reden nicht miteinander. Nie nebeneinander!
    heinz: Falsche Reihenfolge, und die Theke muss neu lackiert werden.`)},
 async mixen(){const f=F();if(!f.rezept)return D(`sascha: Was darf es sein?
    ich: Das, was ER da hat.
    sascha: Den "Feierabend"? Den mische ich nur nach Ansage. Frag Heinz nach dem Rezept.`);
  await D(`sascha: Ein "Feierabend"? Sicher? Gut. Sag mir die Reihenfolge.`);const art=['Klarer','Roter','Brauner','Grüner'],wahl=[];while(wahl.length<4){const a=await choose(art.map((t,i)=>['"'+t+'"',i]).filter(o=>!wahl.includes(+o[1])));wahl.push(+a);sfx('schluck');await wait(200)}
  if(wahl.join('')!=='0213'){sfx('gong');Spiel.wackel('sascha');return D(`sascha: Es blubbert. Es ... oh nein. ZURÜCKTRETEN!
     sascha: ... So. Weggekippt. Die Spüle hat jetzt ein Loch.
     heinz: Klarer zuerst. Grüner zuletzt. Brauner NIE neben Grüner. Ist das so schwer?`)}
  f.glas7=1;redraw();await D(`sascha: Er bleibt still. Er leuchtet nur ein bisschen. Bitte sehr, mein Großer.
    manfred: Will er das WIRKLICH trinken?
    ich: Prost! Auf den Wasserball!`);for(let i=0;i<3;i++){sfx('schluck');await wait(450)}
  await D(`ich: Ah. Schmeckt wie Beckenreiniger. Mit einem Hauch von ... Beckenrand.
    heinz: Er steht noch.
    ich: Ich merke GAR nichts. Ich könnte jetzt noch Bahnen schw...`);f.pennt=1;Spiel.neu('ingo');sfx('schnarch');await D(`ich: ... chrrrrrrrrr ...
    manfred: Er schläft. Im STEHEN.
    sascha: Er ist sogar dabei noch schön.`);f.mantel=1;put('susi',880,362,-1);sfx('tuer');await walk('susi',690,368);await D(`susi: INGO! WIR MÜSSEN HIER RAUS! DAS IST EIN ...
    ingo: Chrrrr.
    susi: ... Ingo?`);return ch(8)},
 async tasche(){const f=F();if(nr()==7)return D(`ich: Der bleibt da stehen. Der steht gut.`);if(!f.hockt||f.duo)return R_('twister').ingo();if((f.vers||0)<3)return D(`ich: Tragen? Hundertzehn Kilo? Aus eigener Kraft? Erst versuche ich alles andere.`);if(f.ihandy)return R_('twister').ingo();f.ihandy=1;sfx('plopp');give('ingohandy');await D(`ich: Was hat er denn in der Hosentasche? Sein HANDY! Leer. Kein Wunder nach diesem Abend.
    ich: Wenn das jetzt klingeln würde ... mit einer Nachricht ... von einer FRAU ...`)},
 async ingo(){const f=F();if(nr()==7)return D(`ich: Alles gut, Ingo?
    ingo: Manfred will mal zum Training kommen! Er will in der Umkleide zuschauen!
    ich: ... Ich beeile mich.`);
  if(f.duo)return D(`ingo: Chrrr ... schneller ... chrrr ...`);
  if(f.auf){await unterhaken();Spiel.neu('susi');return D(`ich: Arm hoch ... über meine Schultern ... UFF. Was isst du? BETON?
     ingo: Chrrr ... Leberwurst ... chrrr ...
     ich: Los geht's. Zurück zur Sansibar. Unsere Jacken holen.
     manfred: Kommt bald wieder!
     sascha: Er hat meine Nummer! Ich habe SEINE!`)}
  if(!f.hockt){if((f.runden||0)<2)return D(`ich: Er steht wie eine Eins. Eine schnarchende Eins. Erst mein Bier.`);if(!f.sesselfrei||!f.weich)return D(`ich: Ich muss ihn hinsetzen, bevor er umkippt und eine Tür in den Boden schlägt. Der Sessel in der Ecke wäre gut. Wenn er frei und weich wäre.`);
   await D(`ich: Ganz ... vorsichtig ... wie ein rohes Ei. Ein rohes Ei mit Bizeps ...`);await walk('susi',600,370);remove('ingo');f.hockt=1;put('ingo',736,342,-1);sfx('quietsch');return D(`ingo: Chrrr ... Mama ... chrrr ...
     ich: So. Er sitzt. Er schläft. Er lächelt.
     ich: Und ich will jetzt gehen. Also muss er wieder WACH werden. Ich habe das nicht zu Ende gedacht.`)}
  if((f.vers||0)>=3)return D(`ich: Er wacht nicht auf. Eis nicht, Klingel nicht, Brüllen nicht.
    ich: Worauf hat er den ganzen Abend reagiert? Auf sein HANDY. Wo hat er das denn?`);
  const a=await choose([['"TRAINING FÄNGT AN!"',0],['"DEIN AUTO WIRD ABGESCHLEPPT!"',1],['"FREIBIER!"',2]]);await D([`ich: TRAINING FÄNGT AN!
    ingo: Chrrr ... fünf Minuten noch, Trainer ... chrrr ...`,`ich: DEIN AUTO WIRD ABGESCHLEPPT!
    ingo: Chrrr ... Huuuuup ... chrrr ...`,`ich: FREIBIER!
    manfred: WO?
    ingo: Chrrr ...
    ich: Nicht mal DAS. Es ist ernst.`][a]);if(!f.bruell){f.bruell=1;await versucht()}}
},
/* ================= 7. DER FLUR MIT DEN VIER TÜREN ================= */
twflur:{musik:9,walk:[60,900,344,388],cast:()=>[gast('gerlinde',830,358,-1)],
 async enter(){const f=F();if(f.t1)return;f.t1=1;await D(`ich: Vier Türen. Eine Muschel, eine Palme, ein Anker, ein Kaktus.
   ich: Was ist mit "Damen" und "Herren"? Was ist mit einem kleinen MÄNNCHEN?`)},
 hs:[
  {id:'zur',n:'Zurück zur Bar',r:[26,90,90,212],at:[84,360],dir:-1,d:'use',exit:1,use:()=>D(`ich: Ohne Toilette gehe ich nicht zurück. Ich habe einen Punkt überschritten.`)},
  {id:'ordnung',n:'Hausordnung',r:[330,62,284,34],at:[470,358],d:'look',look:()=>{F().ordnung=1;return ['Hausordnung. In Schönschrift. Und sie REIMT sich.','"Erst das, was sticht und niemals näht. Dann das, was dir vom Meer erzählt.','Dann das, was Schiffe schlafen lässt. Und unterm Schatten steigt das Fest."','Das ist keine Hausordnung. Das ist ein Rätsel mit Handtuch.']},use:()=>antwortOrdnung()},
  ...[['Muschel',0],['Palme',1],['Anker',2],['Kaktus',3]].map(([n,i])=>({id:'t'+i,n:'Tür: '+n,r:[196+150*i,128,84,166],at:[238+150*i,352],d:'use',look:['Eine Muschel. Man hört ein Rauschen. Und jemanden, der "Schachmatt!" ruft.','Eine Palme. Dahinter läuft leise Panflöte.','Ein Anker. Dahinter singt jemand Seemannslieder. Sehr langsam.','Ein Kaktus. Wer malt einen KAKTUS auf eine Tür?'][i],use:()=>R_('twflur').tuer(i)})),
  {a:'gerlinde',at:[750,366],dir:1,d:'talk',look:'Hausdame Gerlinde. Bademantel, Brille, Klemmbrett. Sie hat hier alles im Griff. Auch die Heizung.',talk:()=>R_('twflur').gerlinde()}
 ],
 async gerlinde(){const f=F();if(f.mantel)return D(`gerlinde: Immer schön nach der Hausordnung gehen, mein Junge. Sie hängt da oben. Ich habe sie selbst gedichtet.`);if(has('mantel7'))return D(`gerlinde: Anziehen, nicht tragen. Wir sind hier kein Wäschegeschäft.`);
  await D(`gerlinde: Halt! In STRASSENKLEIDUNG? Bei uns?
    ich: Ich suche nur die Toilette.
    gerlinde: Das sagen beim ersten Mal ALLE.`);const a=await choose([['Ich suche WIRKLICH nur die Toilette.',0],['Beim ersten Mal WOVON?',1]]);await D(a==0?`gerlinde: Natürlich, Schätzchen. Hier, ein Bademantel. Größe L. Für L wie "Lockermachen".`:`gerlinde: Hihi! Hier, ein Bademantel. Das erklärt sich dann von selbst.`);give('mantel7')},
 async tuer(i){const f=F();if(!f.mantel)return D(`gerlinde: Na, na, na! Ohne Bademantel kommt hier keiner durch!`);const z=f.z||0,soll=[3,0,2,1];sfx('tuer');await wait(250);
  if(i!=soll[z]){f.z=0;return D([`ich: Ein Wasserbett. Sechs Leute spielen darauf Scrabble. Das Wort war "Quallen". Falsche Tür!
     ich: Und jetzt bin ich wieder am ANFANG vom Flur. Wie geht das?`,`ich: Ein Gummibaum, ein Mann mit Gurkenscheiben und eine Panflöte. Er sagt: "Bruder, du bist zu FRÜH."
     ich: Wieder am Anfang. Dieses Haus hat keine Architektur, es hat Launen.`,`ich: Ein ganzer Seemannschor. In Bademänteln. "Komm an Bord!" NEIN DANKE.
     ich: Und wieder am Anfang.`,`ich: Drei Damen beim Stricken. "Du warst doch schon mal hier!", sagen sie.
     ich: Wieder am Anfang.`][i])}
  f.z=z+1;sfx('ding');if(z<3)return D([`ich: Kaktus. Drei Damen im Bademantel stricken. "Weiter hinten, Junge!", sagen sie. Das klang richtig.
    ich: Dahinter ist ... noch mal derselbe Flur. Mit denselben Türen. Und derselben Gerlinde?!
    gerlinde: Huhu!`,`ich: Muschel. Vier Männer spielen Mau-Mau. Einer hat nur noch eine Karte. Und nur noch eine Socke.
    ich: Sie nicken mir zu. Weiter.`,`ich: Anker. Es ist eine Dampfsauna. Ich sehe nichts. Ich höre nur: "Ist noch Platz, Horst?" Ich habe es SEHR eilig.`][z]);
  f.p=3;await D(`ich: Palme. Ein Schild, ein Waschbecken, eine ... TOILETTE! Eine echte TOILETTE!`);await card(0,'Eine sehr lange Minute später');await D(`ich: Aaaah. Ich bin ein neuer Mensch.
    ich: Gerlinde, darf ich mal was fragen? Die Bademäntel. Die Handtücher. Die Türen. Was IST das hier für ein Laden?
    gerlinde: Ein Swingerclub, Schätzchen. Seit 1979.
    ich: Swing? Wie die Musik?
    gerlinde: Nein.
    ich: ...
    ich: Wie der Golfschlag?
    gerlinde: NEIN, Schätzchen.
    ich: ... OH.
    ich: Ohhh. OH! Der Vorhang! Die Bademäntel! MANFRED!
    ich: INGO SITZT ALLEIN AN DER BAR!`);
  F().bier=0;S_().ctrl='ingo';F().mantel=0;await go('twister',500,360,1);await D(`ich: Susi ist schon ganz schön lange weg.
    manfred: Mach dir keine Sorgen. Er ist in guten Händen.
    ich: Wie nett. Sag mal, was hat denn der Lange da in seinem Bierglas?`)}
},
/* ================= 10. TREPPENHAUS ================= */
treppe:{musik:0,walk:[60,900,344,390],
 cast:S=>{const f=S.f,l=[];if(!f.duo)l.push(gast('ingo',160,358));if(f.stock==1&&!f.krausweg)l.push(gast('krause',372,350));return l},
 async enter(){const f=F(),e=f.stock||0;if(e==0&&!f.i1){f.i1=1;f.hockt=1;Spiel.neu('ingo');await card(10);await D(`susi: Kein Aufzug. Zweiter Stock. Fünf Uhr morgens.
    susi: Der Taxifahrer hat noch gewunken. Er hat dabei gelacht.
    ingo: Chrrrr.
    susi: Bis hierhin habe ich ihn geschleppt. Aber Treppen? Das schafft meine Schulter nicht. Ich brauche Technik.`)}
  if(e==1&&!f.i2){f.i2=1;sfx('quietsch');await D(`susi: Erster Stock! Noch einer!
    krause: WER QUIETSCHT HIER UM FÜNF UHR MORGENS?!
    susi: Oh nein. Frau Krawuttke.`)}
  if(e==2&&!f.i3){f.i3=1;await D(`susi: Zweiter Stock. Ich sehe meine Tür. Ich weine gleich.
    ingo: Chrrr ... sind wir schon im Trainingslager? ... chrrr ...`)}},
 hs:[
  {id:'links',n:S=>S.f.stock?'Fenster zum Hof':'Haustür',r:[26,90,90,212],at:[84,360],dir:-1,d:'look',look:S=>S.f.stock?'Draußen wird es schon hell. Der Tag meint es nicht gut mit mir.':'Da ist das Taxi weggefahren. Schnell.',use:'Nein. Ich gehe heute nur noch in eine Richtung: hoch.'},
  {id:'licht',n:'Lichtschalter',r:[292,186,28,34],at:[306,356],d:'use',look:'Der Lichtschalter. Zeitschaltuhr. Genau zu kurz für jeden Menschen.',use:async()=>{const f=F();f.licht=1;sfx('plopp');redraw();await D(`ich: Licht. Jetzt sehe ich das ganze Elend.`)}},
  {id:'tuer',n:S=>['Kellertür','Tür von Frau Krawuttke','Susis Wohnungstür'][S.f.stock||0],r:[330,130,84,164],at:S=>S.f.stock==1?[470,362]:[372,354],d:'use',exit:1,look:S=>['Der Keller. Da habe ich seit 2017 einen Heimtrainer. Er trainiert allein.','"Krawuttke. Bitte RUHE." Das Schild ist lauter als der ganze Flur.','Meine Tür. Ich liebe dich, Tür.'][S.f.stock||0],use:()=>R_('treppe').tuer()},
  {id:'karre',n:'Sackkarre',if:S=>!S.f.stock&&!S.f.karre,r:[428,216,54,122],at:[500,362],dir:-1,d:'take',look:'Die Sackkarre vom Hausmeister. "Traglast 120 Kilo." Das wird eng, aber es wird.',...alle(async()=>{const f=F();if(!f.licht)return D(`ich: Da steht irgendetwas. AUA. Mein Schienbein sagt: Metall. Erst mal Licht!`);f.karre=1;sfx('quietsch');give('karre');redraw();await D(`ich: Eine Sackkarre! Der Hausmeister ist ein Engel. Ein schlecht gelaunter Engel.`)})},
  {id:'wagen',n:'Kinderwagen',if:S=>!S.f.stock,r:[190,268,100,72],at:[300,364],dir:-1,d:'take',look:S=>S.f.gurt?'Ein Kinderwagen. Leer und ohne Gurt.':'Ein leerer Kinderwagen. Jemand hat ihn mit einem SPANNGURT gesichert. Hier wohnen Profis.',use:'Ingo in den Kinderwagen? Das hatte ich kurz vor Augen. Das kriege ich nie wieder weg.',take:()=>R_('treppe').gurt(),open:()=>R_('treppe').gurt()},
  {id:'treppe',n:'Treppe nach oben',if:S=>(S.f.stock||0)<2,r:[540,120,270,180],at:[600,362],dir:1,d:'use',exit:1,look:'Achtzehn Stufen pro Stockwerk. Ich habe sie noch nie gezählt. Heute zähle ich sie.',use:()=>R_('treppe').hoch()},
  {id:'netz',n:'Einkaufsnetz',if:S=>S.f.stock==1&&!S.f.oel,r:[414,266,54,70],at:[500,364],dir:-1,d:'take',look:'Frau Krawuttkes Einkäufe. Speiseöl, Zwieback und ein Hammer.',...alle(async()=>{const f=F();if(!f.krausweg)return D(`krause: FINGER WEG VON MEINEM ZWIEBACK!`);f.oel=1;sfx('plopp');give('oel10');redraw();await D(`ich: Das Öl. Nur geliehen. Den Hammer lasse ich lieber hier.`)})},
  {id:'blume',n:'Kaktus im Weg',if:S=>S.f.stock==1&&!S.f.blume,r:[520,270,84,86],at:[500,372],dir:1,d:'take',look:'Ein Kaktus mitten vor der Treppe. Das ist kein Zufall. Das ist eine Alarmanlage.',...alle(async()=>{F().blume=1;sfx('plopp');redraw();await D(`ich: Ganz vorsichtig zur Seite ... AU. Au. Au. Au. So.
     ingo: Chrrr ... nicht drängeln ... chrrr ...`)})},
  {a:'krause',at:[450,366],dir:-1,d:'talk',look:'Frau Krawuttke. Erster Stock links. Sie schläft mit einem offenen Auge und einem offenen Ohr.',talk:()=>R_('treppe').krause()},
  {a:'ingo',at:S=>S.f.duo?null:[250,366],dir:-1,d:'use',look:S=>S.f.duo?'Ingo, festgezurrt auf der Sackkarre. Quadratisch, praktisch, geliefert.':'Er sitzt an der Wand und schläft. Er hat dem Treppengeländer einen Arm umgelegt.',talk:()=>D(`ich: Ingo, kannst du laufen?
     ingo: Chrrr.
     ich: Das heißt Nein auf Ingo.`),use:()=>R_('treppe').laden(),take:()=>R_('treppe').laden(),items:{karreg:()=>R_('treppe').laden(),karre:()=>D(`ich: Ohne Gurt rutscht er mir auf Stufe drei wieder runter. Und dann haben wir einen Ingo-Abdruck im Keller.`),gurt10:()=>D(`ich: Nur festbinden hilft nicht. Er muss auch ROLLEN.`),oel10:async()=>{const f=F();if(!f.duo)return;drop('oel10');f.geoelt=1;sfx('schluck');await D(`ich: Ein Tropfen links, ein Tropfen rechts. Nichts quietscht mehr.
     ingo: Chrrr ... Pommes ... chrrr ...`)}}}
 ],
 async gurt(){const f=F();if(f.gurt)return D(`ich: Mehr ist da nicht. Nur noch ein Schnuller. Den hebe ich mir für Ingo auf. Nein. Doch. Nein.`);f.gurt=1;sfx('plopp');give('gurt10');redraw();await D(`ich: Ein Spanngurt. Orange. Bis 250 Kilo. ENDLICH denkt mal jemand mit.`)},
 async laden(){const f=F();if(f.duo)return D(`ich: Er sitzt fest. Der Gurt singt ein bisschen, aber er hält.`);if(!has('karreg'))return D(`ich: Eins, zwei, HNNNG! ... Nein. Tragen geht nicht mehr. Ich brauche etwas mit Rädern und etwas zum Festzurren.`);
  drop('karreg');f.hockt=0;f.duo=1;f.eng=1;f.aufkarre=1;remove('ingo');const s=Spiel.wo('susi');put('ingo',s.x-64,352,1);sfx('stempel');await D(`ich: Karre drunter ... Gurt rum ... FESTZIEHEN!
    ingo: Chrrr ... Sicherheitsgurt ... Sabine ... chrrr ...
    ich: Geladen und gesichert. Wie ein Klavier. Nur mit Bart.`)},
 async hoch(){const f=F(),e=f.stock||0;if(!f.duo)return D(`ich: Ohne Ingo hochgehen? Mein Rücken sagt Ja. Mein Gewissen sagt: "Frau Krawuttke findet ihn morgen."`);if(e==0&&!f.licht)return D(`ich: Im Dunkeln? Mit einem Klavier namens Ingo? Erst Licht.`);
  if(e==1){if(!f.krausweg)return D(`krause: Hiergeblieben! Erst wird ERKLÄRT!`);if(!f.geoelt)return D(`ich: *QUIIIIETSCH*
      krause: ICH HÖRE DAS!
      ich: Mit diesem Rad komme ich keine Stufe weiter. Das muss geschmiert werden.`);if(!f.blume)return D(`ich: Da steht ein Kaktus mitten im Weg. Den überrollt man nur einmal.`)}
  for(let i=0;i<3;i++){sfx(e?'stempel':'quietsch');Spiel.wackel('ingo');await wait(420)}await D(e?`ich: Eins ... zwei ... drei ... vierzehn ... achtzehn!`:`ich: *RUMMS* Eins. *RUMMS* Zwei. *RUMMS* Noch sechzehn.
    ingo: Chrrr ... Aufzug kaputt ... chrrr ...`);f.stock=e+1;return go('treppe',200,360,1)},
 async krause(){const f=F();await D(`krause: Herr Susi! Was ist DAS da auf der Karre?`);for(;;){const a=await choose([['Das ist Ingo.',0],['Das ist ein Schrank.',1],['Welche Karre?',2]]);if(a==0){await D(`krause: Ein INGO? Um fünf Uhr morgens? Hier werden keine Ingos angeliefert! Hausordnung, Paragraf vier!`);continue}if(a==2){await D(`krause: Ich bin alt, junger Mann, aber nicht aus Glas.`);continue}break}
  await D(`krause: Ein Schrank? Mit BART?
    ich: Echtholz. Rustikal.
    ingo: Chrrrr.
    krause: Der KNARRT ja!
    ich: Er muss sich noch setzen.
    krause: Hm. Solide gebaut. So etwas gibt es heute gar nicht mehr. Aber der quietscht! Wenn der noch EINMAL quietscht, hole ich den HAMMER!`);f.krausweg=1;sfx('tuer');remove('krause');await D(`ich: Sie ist weg. Aber das Rad quietscht immer noch. In ihrem Einkaufsnetz war doch ...`)},
 async tuer(){const f=F(),e=f.stock||0;if(e==0)return D(`ich: In den Keller? Er würde es nicht mal merken. ... Nein, Susi. NEIN.`);if(e==1)return D(f.krausweg?`ich: Schlafende Krawuttkes soll man nicht wecken.`:`krause: Ich stehe HIER, junger Mann!`);
  sfx('tuer');f.duo=0;f.eng=0;f.aufkarre=0;f.jacke=0;f.liegt=78;return go('bett',330,372,1)}
},
/* ================= 10. SCHLAFZIMMER ================= */
bett:{musik:0,walk:S=>S.f.phase==2?[520,520,350,350]:[60,900,356,390],
 cast:S=>[gast('ingo',430,336)],
 async enter(){const f=F();if(f.b1)return;f.b1=1;sfx('stempel');await D(`susi: Und ... HOPP! Er liegt.
   susi: Das Bett ist mein Bett. Es ist das EINZIGE Bett. Die Couch ist beim Tippen eingesackt.
   ingo: Chrrr ... *rollt*
   susi: HALT! Nicht rollen! Wenn der über mich rüberrollt, bin ich ein POSTER!
   susi: Ich baue eine Barrikade. In die Mitte. Schwer, stabil, ingofest.`)},
 hs:[
  {id:'ball',n:'Rugbyball',if:S=>!S.f.ball10&&!S.f.phase,r:[122,336,58,40],at:[215,378],dir:-1,d:'take',look:'Mein Rugbyball. Eiförmig. Er rollt nie dahin, wo man will. Aber er klemmt überall.',...alle(hol('rball','ball10','ich: Komm her, Ei. Du bist jetzt Bauarbeiter.','ich: Habe ich schon.'))},
  {id:'kiste',n:'Getränkekiste',if:S=>!S.f.kiste10&&!S.f.phase,r:[820,282,80,68],at:[780,372],dir:1,d:'take',look:'Eine volle Kiste. Zwanzig Flaschen. Zum ersten Mal sehe ich sie als Baumaterial.',...alle(hol('bkiste','kiste10','ich: Hhhng. Voll. Gut so. Leere Kisten halten keinen Ingo.','ich: Habe ich schon.'))},
  {id:'schrank',n:'Kleiderschrank',if:S=>!S.f.phase,r:[714,94,82,202],at:[740,364],d:'open',look:'Mein Schrank. Darin wohnen das Bügelbrett und ein Anzug, der mir 2009 passte.',...alle(async()=>{const f=F();if(!f.br){f.br=1;sfx('quietsch');give('brett10');return D(`ich: Das BÜGELBRETT! Ich wusste, dass ich es irgendwann brauche. Ich dachte nur, zum Bügeln.`)}if(!f.ki){f.ki=1;sfx('plopp');give('kissen10');return D(`ich: Und hinten: drei Sofakissen. Die letzte Schicht. Damit es ein HUMANER Schutzwall wird.`)}return D(`ich: Jetzt ist nur noch der Anzug drin. Er schaut mich vorwurfsvoll an.`)})},
  {id:'poster',n:'Poster',if:S=>S.f.phase!=2,r:[420,70,130,74],at:[480,362],d:'look',look:'"Rugby ist ein Spiel für harte Kerle." Heute Nacht schläft hier ein harter Kerl mit einem harten Kerl. Und einem Bügelbrett.'},
  {id:'mitte',n:S=>S.f.gebaut?'Freie Bettseite':'Mitte vom Bett',if:S=>!S.f.phase,r:[505,196,180,74],at:[590,370],d:'use',look:S=>S.f.gebaut?'Meine Seite. Dreißig Zentimeter Freiheit.':'Hier muss die Grenze hin. Reihenfolge ist alles. Erst das, was klemmt. Dann das, was wiegt. Dann das, was sperrt. Und obendrauf das, was tröstet.',use:()=>R_('bett').hinlegen(),items:Object.fromEntries(['rball','bkiste','brett10','kissen10'].map(i=>[i,()=>R_('bett').bauen(i)]))},
  {id:'wecker',n:'Wecker',if:S=>1,r:[208,232,30,34],at:S=>S.f.phase==2?null:[290,366],d:'use',look:'04:47. Eine Uhrzeit, die es nur für Bäcker geben sollte.',use:async()=>{if(F().phase!=2)return D(`ich: Den stelle ich auf Montag.`);sfx('alarm');await D(`ich: *PIIIIEP PIIIIEP PIIIIEP* INGO! AUFSTEHEN!`);await enger(`ingo: Chrrr ... mach den Vogel aus, Mäuschen ...`)}},
  {id:'creme',n:'Handcreme',if:S=>1,r:[240,238,20,30],at:S=>S.f.phase==2?null:[290,366],dir:-1,d:'use',look:'Handcreme. Extra gleitfähig. "Zieht nicht ein, bleibt drauf."',...alle(async()=>{const f=F();if(f.phase!=2)return D(`ich: Meine Hände sind noch das Geringste.`);if(f.creme)return D(`ich: Mehr geht nicht. Ich bin jetzt ein Aal.`);f.creme=1;sfx('schluck');await D(`ich: Strecken ... noch ein Stück ... HAB SIE! Und jetzt eincremen. ALLES. Seinen Arm, meinen Arm, uns.
     ich: Er rutscht! ... Und greift nach. ... Er rutscht! ... Und greift WIEDER nach.
     ich: Er sucht etwas zum Festhalten. Etwas Weiches, das nach MIR riecht.`)})},
  {id:'hemd',n:'Shirt am Bettpfosten',if:S=>S.f.phase==2&&!S.f.hemd,r:[676,226,46,70],d:'take',look:'Mein Shirt von heute. Es riecht nach mir. Und nach Nebelmaschine. Und nach Hinterhausen.',...alle(hol('hemd10','hemd','ich: Mit dem Fuß ... mit dem großen Zeh ... GEANGELT! Horst wäre stolz.','ich: Habe ich.'))},
  {id:'kissenb',n:'Kissen der Barrikade',if:S=>S.f.phase==2&&!S.f.kiraus,r:[492,182,146,30],d:'take',look:'Die Kissen haben als Einzige gehalten. Rein emotional.',...alle(async()=>{const f=F();f.kiraus=1;sfx('plopp');give('kissen10');redraw();await D(`ich: Ein Kissen. Weich, rund, wehrt sich nicht. Das Gegenteil von mir.`)})},
  {id:'arm',n:'Ingos Arm',if:S=>S.f.phase==2,r:[430,236,150,46],d:'use',look:'Ein Arm wie ein Baumstamm. Er liegt auf mir. Ich bin jetzt Waldboden.',use:()=>R_('bett').arm(),take:()=>R_('bett').arm(),open:()=>R_('bett').arm(),talk:()=>R_('bett').rufen(),items:{ersatz:()=>R_('bett').tausch(),kissen10:()=>enger(`ich: Hier, nimm das Kissen!
     ingo: Chrrr ... riecht nicht nach Mäuschen ... chrrr ...`),hemd10:()=>enger(`ich: Hier, mein Shirt!
     ingo: Chrrr ... Mäuschen ist so DÜNN geworden ... chrrr ...`)}},
  {a:'ingo',at:S=>S.f.phase==2?null:[330,372],d:'talk',look:'Er schläft wie ein Baby. Ein Baby mit hundertzehn Kilo und Bart.',talk:()=>F().phase==2?R_('bett').rufen():D(`ich: Ingo, bleib auf DEINER Seite.
     ingo: Chrrr ... welche ist das ... chrrr ...`),use:()=>F().phase==2?R_('bett').arm():D(`ich: *schiiieb* Zurück auf deine Seite ... UFF ... Er rollt gleich wieder. Ich brauche die Barrikade.`),take:'Ich habe ihn heute genug getragen. Lebenslang genug.',items:{ersatz:()=>R_('bett').tausch(),rball:()=>D(`ich: Er würde ihn im Schlaf ins Tor werfen. Mein Fenster ist das Tor.`)}}
 ],
 async bauen(i){const f=F(),soll=['rball','bkiste','brett10','kissen10'];f.bau=f.bau||[];const n=f.bau.length;if(i!==soll[n]){const zur=f.bau;f.bau=[];sfx('gong');for(const k of zur)give(k);redraw();Spiel.wackel('ingo');
   return D({bkiste:`ich: Kiste hin ... und sie RUTSCHT. Auf dem Laken hält nichts ohne Keil.`,brett10:n?`ich: Das Bügelbrett kippt um. Es braucht etwas Schweres zum Anlehnen.`:`ich: Das Bügelbrett klappt zusammen. Es braucht etwas Schweres zum Anlehnen. Und das braucht einen Keil.`,kissen10:`ich: Kissen! Er rollt einfach drüber und seufzt. Kissen kommen zuletzt, OBEN drauf.`}[i]+`
     ingo: Chrrr ... *rollt*
     ich: Und alles liegt wieder auf dem Boden. Mitsamt meiner Würde. Noch mal von vorn.`)}
  drop(i);f.bau=[...f.bau,i];sfx('stempel');redraw();if(f.bau.length<4)return D({rball:`ich: Der Ball klemmt genau unter seiner Hüfte. Er rollt ... und bleibt hängen. HA!`,bkiste:`ich: Die Kiste drückt gegen den Ball. Zwanzig Flaschen Statik.
     ingo: Chrrr ... *schieb*
     ich: Sie HÄLT!`,brett10:`ich: Und das Bügelbrett quer davor. Es ist jetzt offiziell eine FESTUNG.`}[i]);
  f.gebaut=1;redraw();await D(`ich: Und obendrauf die Kissen. Für das Auge.
    ich: FERTIG! Die Susinesische Mauer!
    ingo: Chrrr ... *rumms* ... chrrr ...
    ich: Sie hält! SIE HÄLT! Ich lege mich jetzt auf MEINE Seite. Und dann schlafe ich bis Dienstag.`)},
 async hinlegen(){const f=F();if(!f.gebaut)return D(`ich: Jetzt schon hinlegen? Ohne Schutzwall? Dann findet man mich morgen als Tapete.`);
  f.phase=1;f.sliegt=66;f.saugen=1;remove('susi');put('susi',520,350,1);redraw();S_().pos={x:520,y:350,dir:1};await D(`ich: Aaaah. Bett. Ruhe. Frieden.
    ich: Gute Nacht, Ingo.
    ingo: Chrrr.`);await card(0,'Zehn Sekunden später');f.phase=2;f.saugen=0;sfx('gong');redraw();Spiel.neu('susi');Spiel.wackel('susi');await D(`ich: UFF!
    ich: Was ... ist ... DAS?! Ein BALKEN! Die Decke ist runtergekommen!
    ich: Nein. Es ist ein ARM. Er hat einfach ÜBER die Mauer gegriffen!
    ingo: Chrrr ... kuscheln ... chrrr ...
    ich: INGO! LASS LOS! INGOOO!`);await enger(`ingo: Jetzt stell dich nicht so an, Mäuschen.`);await D(`ich: MÄUSCHEN?! Ich bin EINS SECHSUNDACHTZIG!
    ich: Okay. Keine Panik. Ich bin in PANIK. Ich brauche einen Ausweg.`)},
 async arm(){await D(`ich: Hochdrücken ... HNNNNG ... er ist WARM und er ist SCHWER ...`);await enger(`ingo: Jetzt stell dich nicht so an, Mäuschen.`)},
 async rufen(){const a=await choose([['"INGO! ICH BIN ES! SUSI!"',0],['"HILFE! FRAU KRAWUTTKE!"',1],['"Hast du Lust auf etwas Haha-Hihi?"',2]]);if(a==1){await D(`krause: RUHE DA OBEN! ODER ICH HOLE DEN HAMMER!`);return enger(`ingo: Chrrr ... keine Angst, Mäuschen, ich bin ja da ...`)}
  return enger(a==0?`ingo: Chrrr ... Susi ist nicht da, Mäuschen. Wir sind ganz allein ...`:`ingo: JA!
    ich: NEIN! Das war ein FEHLER!`)},
 async tausch(){const f=F();if(!f.creme)return D(`ich: Der Ersatz ist fertig. Aber ich komme hier nicht RAUS. Sein Griff sitzt wie ein Schraubstock.
    ich: Es müsste rutschiger sein. Viel rutschiger.`);
  drop('ersatz');f.griff=0;await D(`ich: Und jetzt ... ausatmen ... drehen ... flutschen ...
    ich: Eins ... zwei ... FLUTSCH!`);sfx('plopp');f.phase=3;f.sliegt=30;remove('susi');put('susi',520,386,1);S_().pos={x:520,y:386,dir:1};redraw();await D(`ingo: Chrrr ... hm? ... Mäuschen?
    ich: ...
    ingo: ... Du bist so WEICH geworden ... chrrr ...
    ich: Er kuschelt mit einem Kissen. In meinem Shirt. Und er ist GLÜCKLICH.
    ich: Und ich liege auf dem Boden. In meiner eigenen Wohnung. Eingecremt.
    ich: Der Boden ist hart. Er ist kalt. Er hat keine Arme.
    ich: Es ist der schönste Boden der Welt.`);f.saugen=1;Spiel.neu('susi');sfx('ring');await D(`ich: Mein Handy. Eine Nachricht. Von Tobi. Um fünf Uhr morgens.
    ich: "Hi, na wie geht's?"
    ich: ... Gute Nacht.`);await card(0,'Das war die Nacht.');return Spiel.abspann()}
}
});
const antwortOrdnung=()=>D(`ich: Lesen reicht. Ich will hier nichts BENUTZEN.`);
/* Jeder Fluchtversuch macht Ingos Griff fester */
async function enger(t){const f=F();f.griff=(f.griff||0)+1;sfx('quietsch');await D(t);Spiel.wackel('susi');redraw();if(f.griff==3)await D(`ich: Je mehr ich mich wehre, desto FESTER hält er. Er ist eine Würgeschlange mit Vereinsausweis.
   ich: Mit Gewalt geht es nicht. Ich brauche etwas RUTSCHIGES. Und einen STELLVERTRETER.`)}
/* Kapitel 8: gescheiterte Weckversuche zählen */
async function versucht(){const f=F();f.vers=(f.vers||0)+1;if(f.vers==1)await D(`ich: Gut. Versuch Nummer eins. Ich habe noch mehr Ideen. Schlechtere.`);if(f.vers==3)await D(`ich: Eis, Klingel, Gebrüll. NICHTS. Was bringt diesen Mann auf die Beine?
   ich: Moment. Sein HANDY. Wenn das gepiept hat, war er den ganzen Abend sofort da. Es muss in seiner Hosentasche sein.`)}

Object.assign(R_('gasse'),{
 async schildszene(){await D(`susi: Frische Luft. Sie riecht nach Fisch. Aber frisch.
   ingo: Mir ist irgendwie kühl.
   susi: Das ist nur der Kreislauf.
   ingo: SUSI. Schau mal da drüben. Es BLINKT.
   susi: "Titty ... Twister".
   ingo: ...
   susi: ...
   ingo: DA WOLLEN WIR REIN!
   susi: DA WOLLEN WIR REIN!`)},
 async taxi0(){await D(`susi: TAXI! Ein echtes TAXI!
   toni: Nabend. Oder Morgen. Wohin soll es gehen?
   susi: Einmal nach Hause für den hier. Er wohnt in ...
   susi: Warte mal, du bist doch gerade erst umgezogen, oder? Wo wohnst du denn?
   ingo: Chrrrr.
   susi: INGO. DEINE ADRESSE.
   ingo: Chrrr ... Beckenrand ... Bahn vier ... chrrr ...
   toni: Bahn vier kenne ich nicht.
   susi: Moment. Ich rufe jemanden an, der das weiß. Tobi! Oder Jonas!`)},
 async toni(){const f=F();if(f.heim)return D(`toni: Einsteigen. Hinten. Und wenn er kleckert, kostet es fünfzig.`);await D(!f.perso?`toni: Schau doch mal auf seinen Ausweis.
    ich: Gute Idee! Hosentasche ... linke Seite ... da!
    ich: "Ingo, 1,78 m, Augen: braun, Wohnort:" ... Das ist seine ALTE Adresse. Da wohnt jetzt eine Zahnärztin.
    toni: Um vier Uhr morgens? Die freut sich.`:`toni: Ohne Adresse fahre ich nicht los. Die Uhr läuft übrigens schon.`);f.perso=1},
 async einsteigen(){const f=F();if(!f.heim)return D(`ich: Einsteigen, klar. Aber WOHIN? Ich habe keine Ahnung, wo Ingo jetzt wohnt. Tobi und Jonas müssten es wissen. Ich habe ja mein Handy.`);
  await D(`toni: Der passt da nicht rein.
   ich: Doch. Man muss ihn nur DREHEN.
   ich: Kopf runter ... Schulter schräg ... noch mal zurück ... wie ein SOFA ...
   toni: Vorsicht, der Türrahmen!
   ich: Er ist drin! Quadratisch, praktisch, QUER.`);sfx('auto');return ch(10)}
});
Object.assign(HANDY,{
 8:async()=>{const f=F();if(f.auf||f.duo)return D(`ich: Besser nicht noch eine Nachricht. Sonst fängt er an zu antworten.`);if(!f.handda)return D(`ich: Ich könnte ihm eine Nachricht schreiben. Aber sein Handy ist nicht an und nicht in seiner Hand.`);
  const a=await choose([['"Wo bist du? Mutti"',0],['"Ihr Paket wurde zugestellt."',1],['"Hast du Lust auf etwas Haha-Hihi?"',2]]);sfx('ring');await wait(500);if(a==0)return D(`ingo: Chrrr ... gleich, Mutti ... chrrr ...
    ich: Knapp daneben.`);if(a==1)return D(`ingo: Chrrr ... beim Nachbarn abgeben ... chrrr ...`);
  f.auf=1;f.hockt=0;remove('ingo');put('ingo',690,360,-1);sfx('gong');await D(`ingo: HAHA-HIHI?!
    manfred: Er STEHT!
    ich: Ingo! Du bist WACH!
    ingo: Chrrrrrr ...
    ich: Er steht. Und er SCHLÄFT. Der Körper hat geantwortet, der Rest ist noch offline.
    ich: Egal. Er steht. Ich nehme seinen Arm, werfe ihn mir über die Schultern, und dann RAUS hier.`)},
 9:async()=>{const f=F();if(S_().scene!='gasse')return D(`ich: Vier Uhr morgens. Wen soll ich anrufen? Die Feuerwehr? "Hallo, ich habe hier einen Schrank"?`);if(f.heim)return D(`ich: Es geht keiner ran. Es ist vorbei. Wir fahren zu mir.`);
  const a=await choose([['Tobi anrufen',0],['Jonas anrufen',1]]);sfx('ring');await wait(700);sfx('ring');await wait(500);
  if(a==0){f.at=1;await D(`mailbox: Hallo, hier ist Tobi. Ich kann gerade nicht. Meine Waschmaschine hat Geburtstag. *Piep.*
    ich: ER HAT DAS AUFGESPROCHEN?!
    ich: Tobi! Es ist vier Uhr! Wo WOHNT Ingo?!`)}
  else{f.aj=1;await D(`mailbox: Jonas hier. Wenn ihr mich nachts anruft, geht es um Ingo. Die Antwort ist Nein. *Piep.*
    ich: ... Er ist gut vorbereitet.`)}
  if(f.at&&f.aj){f.heim=1;await D(`ich: Keiner geht ran. KEINER.
    ingo: Chrrr ...
    ich: Gut, dann schläfst du halt bei mir, aber die Finger bleiben bei dir.
    ingo: Chrrr ... klar ... Mäuschen ... chrrr ...
    ich: Was hast du gerade gesagt?`)}}
});
Object.assign(KOMBI,{
 'ingohandy+kabel':async()=>{drop('kabel');drop('ingohandy');sfx('ding');give('ingohandyv');await D(`ich: Einstecken ... warten ... ein Prozent ... zwei ... DREI! Das reicht!
   ich: 47 gesendete Nachrichten. Alle fangen gleich an.`)},
 'gurt10+karre':async()=>{drop('gurt10');drop('karre');sfx('stempel');give('karreg');await D(`ich: Gurt an Karre. Der Ingo-Transporter ist fertig. Fehlt nur noch die Fracht.`)},
 'karreg+oel10':'Erst muss die Fracht drauf.',
 'hemd10+kissen10':async()=>{drop('hemd10');drop('kissen10');sfx('plopp');give('ersatz');await D(`ich: Kissen ins Shirt ... Ärmel zuknoten ... fertig. Eine zweite Susi.
   ich: Hallo, Susi. Du hast jetzt Dienst.`)},
 'bkiste+brett10':'Nicht auf dem Boden bauen. Im BETT. Zwischen ihm und mir.','bkiste+rball':'Im Bett, nicht hier. Und zuerst kommt der Keil.',
 'kassette+knitter':'Den Schein mit der Kuh bügeln? Die Kuh ist dafür nicht schwer genug.','leerglaeser+marke':'Die Marke ins Glas? Dann trinke ich sie aus Versehen.',
 'ingohandy+susihandy':'Susis Handy kann Ingos Handy nicht aufladen. Sie verstehen sich nicht mal.','eis+kissen8':'Dann ist das Kissen nass. Und keiner glaubt mir, warum.'
});
Object.assign(SELBST,{
 mantel7:async()=>{const f=F();drop('mantel7');f.mantel=1;sfx('plopp');Spiel.neu('susi');await D(`ich: Über die Jeans. Auf keinen Fall OHNE Jeans. So.
   gerlinde: Schick! Jetzt gehörst du dazu!
   ich: WOZU?`)},
 kassette:async()=>{const f=F();if(nr()!=6)return D(`ich: In mein Ohr? NIEMALS.`);if(f.etikett)return D(`ich: Das Etikett ist ab. Jetzt ist sie anonym und gefährlich.`);if(f.p!=3)return D(`ich: Die Kassette behalte ich in der Tasche. Für den Ernstfall.`);f.etikett=1;sfx('quietsch');await D(`ich: Mit dem Fingernagel das Etikett abkratzen ... "Volksmu..." ... weg! Keine Beweise mehr.`)},
 knitter:'Ich habe schon versucht, ihn auf dem Oberschenkel zu glätten. Mein Oberschenkel ist nicht schwer genug.',glatt:'Er ist so glatt, ich traue mich kaum, ihn anzufassen.',biere6:'Allein trinken? Eins ist für Ingo. Sonst weint er.',marke:'66. Oder 99. Ich kann sie drehen, wie ich will.',
 pelz:async()=>{sfx('plopp');await D(`ich: Nur mal kurz ... Oh. Das ist aber FLAUSCHIG.
   moni: Steht dir.
   ich: Sag das KEINEM.`)},jacken:'Erst Ingo. Dann die Jacken an. Sonst schwitze ich beim Schleppen.',leerglaeser:'Leer. Ich habe nachgeschaut. Zweimal.',pfandgeld:'Zwei Euro. Ich bin reich.',
 eis:'Mir ist schon kalt genug. Innerlich.',kissen8:'Nur ganz kurz den Kopf ... NEIN. Dann schlafen wir hier BEIDE.',kabel:'Ich bin auch leer. Aber mein Stecker passt nicht.',ingohandy:'Tot. Es hat bis zum letzten Prozent gekämpft.',ingohandyv:'Ich lese seine Nachrichten nicht. Doch. Oh Gott. Nein.',
 karreg:'Wenn ich mich selbst drauflege, zieht mich keiner.',gurt10:'Ich halte mich noch von allein.',oel10:'Ich bin noch geschmeidig genug.',rball:'*drück* Beruhigt. Aber er muss ins Bett. Als Keil.',bkiste:'Eins würde noch gehen ... NEIN. Baumaterial.',brett10:'Ich bügele nicht. Das ist ein Lebensmotto.',kissen10:'Weich. Hält aber keinen Ingo auf.',hemd10:'Ausgezogen ist ausgezogen. Da kann nur noch jemand anderes rein.',ersatz:'Wir sehen uns wirklich ähnlich. Sie hat die besseren Nerven.'
});

/* ---------- Zusätze zu Kleidung und Kulissen in Kapitel 10 ---------- */
{const k=KLEID.ingo;KLEID.ingo=S=>{const o=k(S);if(S.f.aufkarre){o.vorn='<path d="M-36 -108Q2 -92 36 -106M-34 -88Q2 -74 34 -86" fill="none" stroke="#f2801f" stroke-width="8"/><path d="M-6 -104h16v14H-6z" fill="#c9ced6" stroke="#22222a" stroke-width="1.500"/><path d="M-38 -150V-2H34" fill="none" stroke="#160c1f" stroke-width="9" stroke-linecap="round"/><path d="M-38 -150V-2H34" fill="none" stroke="#c8323c" stroke-width="5" stroke-linecap="round"/><circle cx="-38" cy="-6" r="9" fill="#22222a"/>';o.lehnt=-8}return o};
 const s=KLEID.susi;KLEID.susi=S=>{const o=s(S);if(S.f.phase)o.oben='#7fb0b8';return o};
 const b=DEKO.bett;DEKO.bett=S=>{const f=S.f,l=b(S);if(f.phase==2){const g=Math.min(5,f.griff||0)*3;
   l.push({y:352,s:`<g transform="translate(0 ${g})">`+P('M400 226Q450 206 500 224L560 244Q584 250 582 268Q576 284 552 278L486 262Q440 262 408 262Z','#dc9d74','stroke="#2a1c17" stroke-width="2"')+P('M392 222Q424 204 458 212L462 262Q424 270 396 264Z','#f6c81e',O)+P('M560 250q12 4 10 14M548 252q12 6 8 18','none','stroke="#8a5236" stroke-width="2"')+'</g>'})}
  if(f.phase&&!f.hemd)l.push({y:352,s:P('M684 230l-10 10 4 14 8-4v44h30v-44l8 4 4-14-12-10q-16 8-32 0z','#1f1e26',O)});
  if(f.phase==3)l.push({y:352,s:P('M440 232q50-16 92 4v42q-46 12-92 0z','#1f1e26',O)+P('M446 226q-14 4-16 20 4 14 16 14z','#e8b23c',O)+P('M396 224Q440 206 480 226L520 242Q532 252 520 262L470 256 404 262Z','#dc9d74','stroke="#2a1c17" stroke-width="2"')});return l}}

TIPPS[6]=(f,h,S)=>{if(S.scene=='gasse')return ['In den Titty Twister gehen','Geh durch die Tür unter dem blinkenden Schild.'];if(f.leer)return ['Mit Ingo weiterziehen','Geh hinaus auf die Straße.'];
 if(f.jacke)return ['Die Jacken abgeben',h('kleing6')?'Gib Moni in der Garderobe das Wechselgeld.':h('glatt')?'Benutze den glatten Schein mit dem Wechselautomaten.':h('knitter')?'Der Automat will einen glatten Schein. Leg ihn auf den Sessel, Ingo bügelt ihn.':'Ingo hat noch Geld. Rede mit Ingo.'];
 if(!f.prost)return ['Ein Bier trinken',h('biere6')?'Gib Ingo ein Bier.':'Rede mit Rocko an der Bar.'];if(!f.p)return ['Tanzen','Benutze die Tanzfläche.'];
 if(f.p==2)return ['Alle Frauen aus den Chats erkennen','Sabine fragt nach Pferden, Mandy hat ihr Internet gekündigt, Nicole kennt das Foto mit der Kappe.'];
 return ['Ingo von der Tanzfläche holen',f.etikett?'Gib DJ Donner die Kassette.':'Volksmusik vertreibt jeden. Aber das Etikett muss ab: Benutze die Kassette mit Susi selbst.']};
TIPPS[7]=(f,h,S)=>{if(S.ctrl=='susi')return ['Die Toilette finden',S.scene!='twflur'?'Geh durch die Tür mit dem Fragezeichen.':!f.mantel?(h('mantel7')?'Zieh den Bademantel an.':'Rede mit Gerlinde.'):'Die Hausordnung verrät die Reihenfolge: Kaktus, Muschel, Anker, Palme.'];
 if(f.p==3)return ['Auch so ein Riesenglas trinken',f.rezept?'Bestell bei Sascha: Klarer, Brauner, Roter, Grüner.':'Frag Heinz nach dem Rezept.'];
 return ['Nette Leute kennenlernen',(f.runden||0)<3?'Rede mit Manfred, bis er drei Bier ausgegeben hat.':'Rede mit Sascha.']};
TIPPS[8]=(f,h)=>{if((f.runden||0)<2)return ['Zwei Bier trinken','Rede mit Sascha. Zweimal.'];if(f.duo)return ['Zurück zur Sansibar','Geh zum Ausgang.'];if(f.auf)return ['Ingo mitnehmen','Benutze Ingo.'];
 if(!f.hockt)return ['Ingo vorsichtig in die Ecke setzen',!f.sesselfrei?'Räum die Handtücher vom Sessel.':f.weich?'Benutze Ingo.':h('kissen8')?'Leg das Samtkissen auf den Sessel.':'Im Séparée gibt es Kissen.'];
 if((f.vers||0)<3)return ['Ingo wecken',!f.eis?(h('eis')?'Benutze das Eis mit Ingo.':'Sascha hat eine Idee. Rede mit ihm.'):!f.bim?'Benutze die Thekenklingel.':'Rede mit Ingo. Laut.'];
 return ['Ingo mit einer Nachricht wecken',f.handda?'Benutze Susis Handy mit Susi selbst und stell Ingos Lieblingsfrage.':h('ingohandyv')?'Gib Ingo sein Handy.':h('kabel')?'Benutze das Kabel mit Ingos Handy.':h('ingohandy')?'Sascha hat ein Ladekabel.':'Nimm Ingo sein Handy aus der Tasche: Verb "Nimm", dann Ingo.']};
TIPPS[9]=(f,h,S)=>{if(S.scene=='gasse')return ['Ingo nach Hause bringen',f.heim?'Steig in das Taxi.':'Benutze Susis Handy mit Susi selbst und ruf Tobi und Jonas an.'];if(f.fertig)return ['Zum Taxi','Schlepp Ingo auf die Straße.'];
 if(!f.unter)return ['Ingo irgendwo abstellen','Setz ihn in den Ledersessel.'];if(!f.wach)return ['Die Jacken holen',h('pelz')?'Gib Moni die rosa Jacken zurück.':'Gib Moni unten in der Garderobe die Marke.'];
 if(f.wach==1)return f.i2?['Die Jacken wieder wegbringen','Ingo will noch tanzen. Gib Moni die Jacken zurück.']:['Zurück zu Ingo','Geh wieder nach oben.'];
 if(!f.bier9)return ['Die Verzweiflung bekämpfen','Rede oben mit Rocko.'];if(h('jacken'))return ['Ingo mitnehmen','Benutze Ingo.'];if(!f.versuch)return ['Ingo wecken','Rede mit Ingo.'];
 return ['Die Jacken noch einmal holen',h('pfandgeld')?'Gib Moni das Pfandgeld.':h('leerglaeser')?'Bring Rocko die leeren Gläser.':f.teuer?'Sammle die leeren Gläser von der Bar.':'Rede mit Moni.']};
TIPPS[10]=(f,h,S)=>{if(S.scene=='treppe'){if(f.stock==2)return ['Ins Bett','Öffne Susis Wohnungstür.'];if(!f.duo)return ['Ingo die Treppe hochbringen',h('karreg')?'Benutze die Sackkarre mit Ingo.':!f.licht?'Mach das Licht an.':h('karre')&&h('gurt10')?'Benutze den Spanngurt mit der Sackkarre.':'Du brauchst die Sackkarre und den Spanngurt vom Kinderwagen.'];
  if(!f.stock)return ['Ingo die Treppe hochbringen',f.licht?'Benutze die Treppe.':'Mach das Licht an.'];return ['An Frau Krawuttke vorbeikommen',!f.krausweg?'Rede mit Frau Krawuttke. Ingo ist ein Schrank.':!f.geoelt?(h('oel10')?'Benutze das Öl mit Ingo.':'Das Öl ist im Einkaufsnetz.'):!f.blume?'Räum den Kaktus weg.':'Benutze die Treppe.']}
 if(!f.gebaut)return ['Eine Barrikade bauen','Benutze alles mit der Mitte vom Bett: erst der Rugbyball, dann die Kiste, das Bügelbrett und die Kissen. Brett und Kissen sind im Schrank.'];if(!f.phase)return ['Schlafen','Benutze die freie Bettseite.'];
 return ['Aus Ingos Griff entkommen',!f.creme?'Benutze die Handcreme.':h('ersatz')?'Gib Ingos Arm den Ersatz.':h('hemd10')&&h('kissen10')?'Benutze das Shirt mit dem Kissen.':'Nimm das Kissen der Barrikade und das Shirt am Bettpfosten.']};
