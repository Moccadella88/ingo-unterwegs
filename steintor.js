/* WELT 1: Steintor. Eine lange Nacht mit Ingo, Susi und Tobi in zehn Kapiteln.
   Hier: Anmeldung der Welt und Kapitel 1 bis 5. Kapitel 6 bis 10 stehen in steintor2.js.
   TIPPS[n](f,h,S) liefert [Ziel, Lösung] für Kapitel n. h('ding') = im Inventar. */
const TIPPS={}, R_=n=>RAEUME[n];
/* Ingo tippt: Buchstabe, prüfender Blick auf den Monitor, nächster Buchstabe */
async function tippen(t,langsam){const z=[...tr(t)],k=Spiel.klasse;for(let i=0;i<z.length;i++){const e=document.querySelector('#tippzeile');if(e)e.textContent=z.slice(0,i+1).join('');if(z[i]===' ')continue;
  sfx('tipp');k('ingo','guckt',0);k('ingo','tippt',1);await wait(langsam?150:55);k('ingo','tippt',0);k('ingo','guckt',1);await wait(langsam?260:45)}
 k('ingo','guckt',0);await wait(250)}
const blase=(w,t)=>{F().chat=[...(F().chat||[]),w+t];redraw()};
/* Ein Chat: i = Ingo tippt, f = Frau antwortet, x = Hinweis des Computers, s = Zwischenruf "figur: Text" */
async function chat(name,zeilen,langsam){const f=F();f.frau=name;f.chat=[];redraw();for(const z of zeilen){const w=z[0],t=z.slice(1);
  if(w=='i'){await tippen(t,langsam&&z===zeilen[0]);sfx('plopp');blase('i',t);await wait(500)}
  else if(w=='f'){blase('f',t);sfx('ding');await say('frau',t,{frau:name})}
  else if(w=='x'){sfx('alarm');blase('x',t);await say('pc',t)}
  else await D(t)}}

WELT({t:'Steintor',ende:['Das war die Nacht.','Ingo hat hervorragend geschlafen. Susi hat jetzt Rücken. Tobis Waschmaschine wurde zehn.'],
 kapitel:[
  LEVEL('Hi, na wie geht\'s?','bude','ingo',[],445,340,1,{sitzt:1}),
  LEVEL('Die Fahrt in die Kammer','auto','ingo',[],600,372,1),
  LEVEL('In der Kammer','kammer','susi',['susihandy'],500,364,1),
  LEVEL('Die Bahnfahrt','gleis','susi',['schein','deckel4'],620,358,-1,{duo:1,jacke:1,leg:0}),
  LEVEL('Am Steintor','steintor','susi',['leerfl'],470,356,1,{duo:1,jacke:1}),
  LEVEL('Sansibar','sansibar','susi',['kassette'],200,358,1,{duo:1,jacke:1}),
  LEVEL('Titty Twister','twister','ingo',[],480,358,-1),
  LEVEL('Ingo, wach auf!','twister','susi',['susihandy'],370,360,1,{pennt:1}),
  LEVEL('Unsere Jacken','sansibar','susi',['susihandy','marke'],200,358,1,{duo:1,eng:1,pennt:1}),
  LEVEL('Mäuschen','treppe','susi',[],290,358,1,{pennt:1,jacke:1})
 ],
 tipp:(S,n)=>TIPPS[n](S.f,i=>S.inv.includes(i),S),
 raeume:{
/* ================= 1. BEI SUSI ================= */
bude:{musik:3,walk:[60,900,338,390],
 cast:S=>[{id:'susi',x:232,y:328,dir:1},{id:'tobi',x:S.f.tobiauf?372:330,y:S.f.tobiauf?356:328,dir:1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(1);
  await D(`susi: Freitagabend. Kaltes Bier. Und wir schauen Ingo beim Tippen zu.
   tobi: Das ist besser als Fernsehen. Es ist nur langsamer.
   ingo: Ruhe da hinten. Das hier ist Hochleistungssport.
   susi: Dein Hochleistungssport ist Wasserball.
   ingo: Eben. Und das erzähle ich jetzt jeder Frau in Niedersachsen. Einzeln.
   pc: Bitte Passwort eingeben.
   ingo: Susi, dein Computer will was von mir. Endlich mal einer.
   susi: Das Passwort steht als Tipp drunter. Mehr verrate ich nicht. Ich habe Feierabend.`);f.sitzt=0;Spiel.neu('ingo')},
 hs:[
  {id:'pc',n:S=>S.f.pw?'HerzKlick':'Computer',r:[478,88,222,190],at:[445,340],dir:1,d:'use',look:S=>S.f.pw?'HerzKlick. "Finde die Eine." Ich nehme erst mal alle.':'Passwort-Tipp: "Getränk + Rückennummer". Also von Susi. Das Getränk weiß jeder.',use:()=>R_('bude').pc(),talk:'Hi, na wie geht\'s? ... Nein. Bei Computern klappt es auch nicht.',
   items:{taste:'Einfach reindrücken? Sie springt sofort wieder raus. Die braucht Halt. Wie wir alle.',tape:'Was soll ich festkleben? Die Taste ist doch WEG.',tastet:()=>R_('bude').reparieren(),bierauf:'Bier in die Tastatur? Das hat Susi schon 2019 ausprobiert.',kappe:'Der PC braucht keinen Ohrenschutz. Bei meinen Chats vielleicht doch.'}},
  {id:'trikot',n:'Gerahmtes Trikot',r:[188,72,78,92],at:[270,352],d:'look',look:['Susis Rugbytrikot. Die Nummer 8. Hinter Glas, weil es sonst von allein weglaufen würde.','Acht. Merken. Das ist mehr als sieben und weniger als mein Brötchenkonsum.'],take:'Das Trikot passt mir nicht. Das Trikot passt nicht mal um meinen Arm.'},
  {id:'pokal',n:'Pokal',r:[308,74,50,52],at:[340,352],d:'look',look:'"Fairster Spieler 2014." Der Henkel ist verbogen. Er hat sich gewehrt.',take:'Der bleibt hier. Aber der Henkel hat genau die richtige Form für einen Kronkorken.',use:'Der Henkel sieht aus wie ein Flaschenöffner. Jetzt fehlt nur noch die Flasche.',
   items:{bierzu:async()=>{sfx('plopp');drop('bierzu');give('bierauf');await D(`ich: Kante ansetzen, kurz am Lat ziehen ... *PLOPP*
     susi: Mein FAIRNESSPOKAL!
     ich: Er hat fair mitgemacht.`)},bierauf:'Offen ist offen.'}},
  {id:'fenster',n:'Fenster',r:[406,74,66,90],at:[440,344],d:'look',look:'Draußen ist Nacht. Drinnen ist Internet. Beides dunkel und voller Fremder.'},
  {id:'kuehl',n:'Kühlschrank',r:[714,130,82,166],at:[750,350],d:'open',look:'Susis Kühlschrank. Oben Bier, unten Bier, in der Mitte eine Leberwurst als Schiedsrichter.',use:()=>R_('bude').kuehl(),open:()=>R_('bude').kuehl(),take:()=>R_('bude').kuehl()},
  {id:'lampe',n:'Stehlampe',r:[804,108,50,196],at:[790,356],dir:1,d:'use',look:S=>S.f.lampe?'An. Jetzt sieht man alles. Auch den Teppich. Leider.':'Eine Stehlampe. Aus. Wie die meisten meiner Chats.',use:async()=>{const f=F();f.lampe=f.lampe?0:1;sfx('plopp');redraw();await D(f.lampe?`ich: Licht! Jetzt glänzt mein Bizeps in Full HD.`:`ich: Aus. Geheimnisvoll. Aber dann erkennt mich keine.`)}},
  {id:'wtasche',n:'Ingos Sporttasche',r:[828,318,104,50],at:[800,372],dir:1,d:'open',look:'Meine Sporttasche. Sie ist noch feucht. Sie ist IMMER noch feucht.',...alle(hol('kappe','kap',`ich: Handtuch, nass. Badehose, nass. Banane, auch nass. Und meine KAPPE! Nummer 2!
    tobi: Mach die Tasche zu. Bitte. Ich habe eine Familie.`,`ich: Der Rest bleibt drin. Der Rest lebt vielleicht schon.`))},
  {id:'rtasche',n:'Susis Sporttasche',r:[96,314,98,46],at:[210,372],dir:-1,d:'open',look:'Susis Rugbytasche. Da drin sind Zähne. Nicht alle davon gehören Susi.',...alle(async()=>{const f=F();if(f.tape)return D(`ich: Mehr nehme ich nicht. Da liegt ein Mundschutz, der hat mich gerade angeschaut.`);
    if(!f.tapeok)return D(`susi: Finger weg von meiner Tasche!
     ich: Ich will doch nur gucken.
     susi: Das schreibst du jeder Frau. Sag erst, wofür.`);f.tape=1;sfx('plopp');give('tape');await D(`ich: Rugby-Tape! Damit klebt man Ohren an.
     susi: Das ist das GUTE Tape. Das nimmt man nur für Ohren, die man noch braucht.`)})},
  {id:'ritze',n:'Sofaritze',if:S=>S.f.tobiauf&&!S.f.taste&&S.f.h==1,r:[296,262,72,44],at:[322,352],d:'take',look:'Da, wo eben noch Tobi war, blinkt etwas zwischen Krümeln. Ein H!',...alle(async()=>{const f=F();f.taste=1;sfx('plopp');give('taste');redraw();await D(`ich: Ein Kugelschreiber. Zwei Chips. Eine Socke von 2016. Und mein H!
    tobi: Ich habe die ganze Zeit auf dem H gesessen?
    susi: Der Prinz auf der Taste.`)})},
  {id:'raus',n:'Wohnungstür',r:[26,90,92,212],at:[86,354],dir:-1,d:'use',exit:1,look:'Da geht es raus in die echte Welt. Dort muss man SPRECHEN statt tippen. Geht aber schneller.',use:()=>R_('bude').raus()},
  {a:'susi',at:[250,356],dir:-1,d:'talk',look:'Susi. Zweites Bier, erste Halbzeit. Er heißt eigentlich anders, aber den Namen nennt niemand. Auch er nicht.',take:'Den trage ich heute bestimmt nicht. Eher trägt der mich.',talk:()=>R_('bude').susi(),items:{taste:async()=>{F().tapeok=1;await D(`ich: Susi, mein H hält nicht mehr.
     susi: Was wackelt, wird getapet. Regel eins im Rugby. Und Regel zwei bis zwölf.
     susi: Nimm mein Tape aus der Tasche. Aber nur einen Streifen!`)},bierzu:()=>D(`susi: Ich habe noch. Gib Tobi eins, der sitzt schon seit einer Stunde auf dem Trockenen.`),bierauf:()=>D(`susi: Ich habe noch. Und Tobi guckt wie ein Hund vor der Metzgerei.`),kappe:()=>D(`susi: Nein danke. Meine Ohren sind schon kaputt.`)}},
  {a:'tobi',at:S=>S.f.tobiauf?[450,362]:[352,356],dir:-1,d:'talk',look:'Tobi. Spielt mit mir Wasserball. Trägt im Wasser keine Brille und hält dann jeden für einen Gegner.',talk:()=>R_('bude').tobi(),take:'Der ist schwerer, als er aussieht. Das liegt am Sofa. Er ist damit verwachsen.',
   items:{bierzu:()=>D(`tobi: Zu? Ingo. Ich bin Wasserballer, kein Biber. Mach es bitte vorher auf.`),bierauf:async()=>{const f=F();drop('bierauf');f.tobibier=1;f.tobiauf=1;const t=Spiel.wo('tobi');Spiel.neu('tobi');await walk('tobi',372,356);sfx('prost');await D(`tobi: Darauf stoßen wir an! Im STEHEN! Wie sich das gehört!
     susi: Prost! Ich bleibe sitzen. Ich gehöre mir.`);if(f.h==1)await D(`ich: Moment. Da blinkt etwas in der Sofaritze.`)},taste:()=>D(`tobi: Kein Wunder, dass es im Rücken gezwickt hat.`),kappe:()=>D(`tobi: Ich habe meine eigene. Die Nummer 7. Sie liegt seit März im Kofferraum. Sie bewegt sich inzwischen.`)}}
 ],
 async pc(){const f=F();
  if(f.fertig)return D(`ich: Genug geschrieben. Meine Fingerkuppen haben Muskelkater.`);
  if(!f.pw){const a=await choose([['"Wasser4"',0],['"Bier4"',0],['"Bier8"',1],['"Sekt8"',2],['Ich überlege noch.',3]]);
   if(a==3)return D(`susi: Lass dir Zeit. Die Frauen in Niedersachsen laufen nicht weg. Noch nicht.`);
   if(a==0)return D(`pc: Falsches Passwort.
     ich: Vielleicht stimmt die Nummer nicht. Die Rückennummer von Susi ... hängt hier nicht irgendwo ein Trikot?`);
   if(a==2)return D(`pc: Falsches Passwort.
     susi: SEKT? Kennen wir uns?`);
   f.pw=1;sfx('ding');redraw();await D(`pc: Willkommen zurück, Rugbygott88.
     tobi: Rugbygott88?
     susi: Rugbygott87 war schon vergeben.`)}
  if(f.h==1)return D(`ich: Die Taste H fehlt. Ohne H bin ich nur "i, na wie get's?". So schreiben Leute, denen man nicht antwortet.
    susi: Dir antwortet auch MIT H keiner.`);
  if(f.foto==1&&!(f.kappe&&f.lampe))return D(!f.kappe?`ich: Nicole will ein Foto. Aber ohne meine Wasserballkappe glaubt sie mir den Sport nicht.`:`ich: Kappe sitzt. Aber es ist zu dunkel. Auf der Kamera sehe ich aus wie ein Schrank im Keller. Ich brauche mehr Licht.`);
  f.sitzt=1;f.kappe&&f.foto==1||0;Spiel.neu('ingo');
  if(!f.c1){await chat('Sabine',['iHi, na wie geht\'s?','ssusi: Er ist beim zweiten Wort. Tobi, stopp die Zeit.','fGut, danke! Und dir?','iAch ganz gut, ich komme gerade vom Training','fOh! Was für ein Training?','iWasserball','fSpannend! Mit Pferden?','iHast du Lust auf etwas Haha-Hihi?','xSabine hat den Chat verlassen.'],1);
   f.c1=1;await D(`ich: Komisch. Schlechte Verbindung bestimmt.
     tobi: Du hast nach jedem Buchstaben auf den Monitor geschaut, ob er da ist.
     ich: Vertrauen ist gut. H ist besser.`);sfx('quietsch');f.h=1;redraw();await D(`ich: Oh. Das H ist rausgesprungen.
     susi: Überlastung. Du hast "Haha-Hihi" geschrieben. Das sind vier H in einem Satzteil. Dafür ist die Tastatur nicht zugelassen.
     ich: Es ist Richtung Sofa geflogen!`)}
  else if(!f.c2){await chat('Mandy',['iHi, na wie geht\'s?','fMüde. Selbst?','iAch ganz gut, ich komme gerade vom Training','fAha.','stobi: Sie fragt nicht.\nich: Sie fragt nicht! Dann Plan B.','iIch spiele übrigens Wasserball!','fDas habe ich nicht gefragt.','iHast du Lust auf etwas Haha-Hihi?','xMandy hat ihr Profil gelöscht. Und ihr Internet gekündigt.']);
   f.c2=1;await D(`ich: Sie war bestimmt nur schüchtern.
     susi: Sie ist UMGEZOGEN, Ingo. Während du getippt hast.`)}
  else if(!f.foto){await chat('Nicole',['iHi, na wie geht\'s?','fGeht so. Und dir?','iAch ganz gut, ich komme gerade vom Training','fKlar. Das sagen sie alle. Schick mal ein Foto!']);f.foto=1;
   await D(`ich: Ein FOTO! Sie will ein FOTO! Jungs, das ist noch nie passiert!
     susi: Dann muss es sitzen. Mit Kappe. Und mit Licht.
     ich: Meine Kappe ist in der Sporttasche!`)}
  else{sfx('ring');await D(`ich: Lächeln ... Brust raus ... nein, WEITER raus geht nicht ... KLICK!`);blase('i','[Foto: Ingo, Kappe, sehr viel Brust]');await wait(600);
   for(const z of ['Wer ist der mit dem Bier dahinter?'])  {blase('f',z);sfx('ding');await say('frau',z,{frau:'Nicole'})}
   await tippen('Susi');blase('i','Susi');await wait(400);blase('f','Ist Susi Single?');sfx('ding');await say('frau','Ist Susi Single?',{frau:'Nicole'});
   await D(`susi: Sag ihr, ich bin gerade im Gespräch mit einem Bier.`);await tippen('Hast du Lust auf etwas Haha-Hihi?');blase('i','Hast du Lust auf etwas Haha-Hihi?');await wait(500);sfx('alarm');blase('x','Nicole hat den Chat verlassen.');await say('pc','Nicole hat den Chat verlassen.');
   for(const n of ['Birgit','Steffi','Anke']){f.frau=n;f.chat=['iHi, na wie geht\'s?','iAch ganz gut, ich komme gerade vom Training','iHast du Lust auf etwas Haha-Hihi?'];redraw();sfx('tipp');await wait(900);sfx('alarm');blase('x',`${n} hat den Chat verlassen.`);await wait(900)}
   f.kappe=0;f.fertig=1;f.los=1;f.sitzt=0;f.tobiauf=1;Spiel.neu('ingo');put('susi',240,356,1);Spiel.neu('susi');put('tobi',345,354,1);Spiel.neu('tobi');
   await D(`tobi: Sechs Frauen in einer Stunde. Das ist Vereinsrekord.
     ich: Und keine hat Nein gesagt!
     susi: Sie haben GAR nichts mehr gesagt.
     susi: Schluss jetzt. Mein Bier ist leer, und mein Mitleid auch. Wir gehen in die Kneipe.
     ich: Saubere Idee, ab in die Schrumpelkammer, ich fahre!
     tobi: Und wo ist dein Schlüssel?
     ich: ... Den habe ich vorhin an einen SEHR sicheren Ort gelegt.
     susi: Du hast vorhin nur zwei Dinge gemacht. Getippt und Leberwurst gegessen.`);return}
  f.sitzt=0;Spiel.neu('ingo')},
 async reparieren(){const f=F();drop('tastet');f.h=2;sfx('stempel');redraw();await D(`ich: Taste rein. Tape fest. Hhhhhhhh. Läuft!
   susi: Jetzt hält sie. Und wenn sie noch mal rausfliegt, tape ich dir die FINGER.
   ich: Weiter geht's! Die Nächste, bitte!`)},
 async kuehl(){const f=F();if(f.los){if(has('autoschl'))return D(`ich: Die Leberwurst darf weiterschlafen.`);give('autoschl');return D(`ich: Da! Mein Schlüssel! Neben der Leberwurst!
    tobi: Und wo ist die andere Hälfte der Leberwurst?
    ich: In Sicherheit.`)}
  if(has('bierzu')||has('bierauf')||f.tobibier)return D(`ich: Noch eins? Ich bin der Fahrer. Ich darf nur gucken.`);sfx('plopp');give('bierzu');await D(`ich: Ein kaltes Bier. Zu. Für mich ist das nichts, ich fahre heute noch.
    susi: Wohin denn?
    ich: Das weiß ich noch nicht. Aber ich bin vorbereitet.`)},
 async susi(){const f=F();if(f.los)return D(`susi: Schlüssel, Jacke, Kneipe. In der Reihenfolge.`);
  if(f.h==1&&has('taste')&&!f.tapeok){f.tapeok=1;return D(`ich: Susi, mein H hält nicht mehr.
    susi: Was wackelt, wird getapet. Regel eins im Rugby. Und Regel zwei bis zwölf.
    susi: Nimm mein Tape aus der Tasche. Aber nur einen Streifen!`)}
  const a=await choose([['Wie lautet dein Passwort?',0],['Warum heißt du eigentlich Susi?',1],['Was mache ich beim Schreiben falsch?',2],['Trink ruhig weiter.',3]]);
  await D(a==0?`susi: Mein Lieblingsgetränk und meine Rückennummer.
    ich: Und was ist dein Lieblingsgetränk?
    susi: Ich tue so, als hätte ich das nicht gehört.`:a==1?`susi: Lange Geschichte.
    ich: Wir haben Zeit.
    tobi: Er hat einen richtigen Namen. Er steht irgendwo auf einem Amt.
    susi: Und da soll er auch bleiben.`:a==2?`susi: Willst du die Liste alphabetisch oder nach Schmerz sortiert?
    ich: Am Wasserball kann es nicht liegen.
    susi: Es liegt am Haha. Und am Hihi. Und am Weg dazwischen.`:`susi: Das war nie in Gefahr.`)},
 async tobi(){const f=F();if(f.los)return D(`tobi: Ich sitze hinten. Hinten ist die Überlebenschance besser.`);
  if(f.h==1&&!f.tobiauf)return D(`ich: Tobi, steh mal auf. Mein H ist unter dir.
    tobi: Unmöglich. Ich spüre nichts. Ich spüre seit zwanzig Minuten nichts mehr.
    ich: Tobi. AUFSTEHEN.
    tobi: Ich stehe nur auf, wenn es etwas zum Anstoßen gibt. Das ist ein Prinzip. Ich habe nur das eine.`);
  if(f.h==1)return D(`tobi: Ich stehe. Ich trinke. Ich kann beides gleichzeitig.`);
  const a=await choose([['Wie war ich heute beim Training?',0],['Schreibst du auch mit Frauen?',1],['Schon gut.',2]]);
  await D(a==0?`tobi: Du hast vier Tore geworfen und den Beckenrand verbogen.
    ich: Der stand im Weg.
    tobi: Jens und Jockel suchen immer noch die Kachel.`:a==1?`tobi: Ich habe einmal "Hallo" geschrieben. Wir sind seit drei Jahren zusammen.
    ich: Nur "Hallo"? Ohne Wasserball?
    tobi: Ohne Wasserball.
    ich: ... Verrückt. Das wäre mir zu riskant.`:`tobi: Ich habe gar nichts gesagt. Ich bin nur Publikum.`)},
 raus(){const f=F();if(!f.los)return D(f.c1?`ich: Jetzt gehen? Da draußen warten noch Tausende Frauen. Im Computer, meine ich.`:`ich: Erst muss ich ein paar Damen schreiben. Das ist gleich erledigt.
   susi: "Gleich", sagt er. Er braucht für ein Komma vier Minuten.`);
  if(!has('autoschl'))return D(`ich: Ohne Schlüssel fährt nichts. Der sichere Ort ... kalt war er. Und es roch nach Leberwurst.`);return ch(2)}
},
/* ================= 2. DIE FAHRT ================= */
auto:{musik:2,walk:[600,600,372,372],
 cast:S=>[{id:'tobi',x:330,y:366,dir:1},{id:'susi',x:475,y:368,dir:1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(2);await D(`tobi: Warum riecht es hier nach Chlor?
   ich: Das ist der Duftbaum. "Beckenrand".
   susi: Und warum läuft hier VOLKSMUSIK?
   radio: Holladiooo, die Kuh steht auf der Aaaalm ...
   ich: Die Kassette klemmt seit 2009. Man gewöhnt sich dran.
   tobi: Tut man nicht.
   ich: Anschnallen! Der Kapitän startet die Maschine!`)},
 hs:[
  {id:'zuend',n:'Zündschloss',r:[640,338,42,30],d:'use',look:'Das Zündschloss. Man muss drehen, beten und leicht aufs Gas tippen. In dieser Reihenfolge.',use:()=>R_('auto').start()},
  {id:'radio',n:'Kassettenradio',r:[664,268,48,28],d:'use',look:S=>S.f.kassette?'Stille. Man hört den Motor. Ich nehme alles zurück, die Kuh war besser.':'Die Kassette steckt fest. Vol. 7 von 24.',use:()=>F().kassette?D(`ich: Es ist leer. Und zum ersten Mal ist Frieden.`):D(`radio: Joho-di-lioooo ...
    ich: Der Knopf klemmt. Man müsste mit etwas Flachem unter die Kassette kommen.`),take:()=>R_('auto').hs[1].use(),talk:'Bitte, Kuh. Geh einmal von der Alm.',items:{eiskratzer:async()=>{const f=F();if(f.kassette)return D(`ich: Da ist nichts mehr zum Kratzen.`);f.kassette=1;sfx('quietsch');redraw();give('kassette');await D(`ich: Vorsichtig drunter ... hebeln ...
     radio: Holla-di-WRRRRZZZ ... *klack*
     tobi: Hört ihr das?
     susi: Ich höre nichts.
     tobi: GENAU!`)}}},
  {id:'fach',n:'Handschuhfach',r:[664,302,48,38],d:'open',look:S=>S.f.fach?'Offen. Drin sind noch ein Strafzettel und ein Handschuh. Einer.':'Das Handschuhfach. Dahinter wohnt mein Eiskratzer.',...alle(()=>R_('auto').fach())},
  {id:'becher',n:'Becherhalter',r:[514,300,46,46],d:'take',look:S=>S.f.becher?(S.f.knie?'Susis Bier passt perfekt. Als wäre das Auto drumherum gebaut worden.':'Endlich leer. Und nur ein bisschen klebrig.'):'Voller Kleingeld. Es klebt seit einem Unfall mit einem Hustenbonbon.',...alle(async()=>{const f=F();if(f.becher)return D(`ich: Der ist jetzt für Getränke da. Wie im Prospekt.`);f.becher=1;sfx('kasse');give('kleingeld');redraw();await D(`ich: Hhhng ... *KRACK* ... so! Das ganze Kleingeld, in einem Stück!`)})},
  {id:'fenster',n:'Seitenfenster',r:[646,184,54,72],d:'use',look:S=>S.f.fenster?'Offen! Frische Luft und freie Rede!':'Zu. Die Kurbel fehlt. Da ist nur noch so ein trauriger Stummel.',use:()=>D(F().fenster?`ich: Offen ist offen.`:`ich: Ohne Kurbel kein Fenster. Und mit den Fingern komme ich nicht dran, die sind zu ... praktisch.`),open:()=>R_('auto').hs[4].use(),items:{kurbel:async()=>{const f=F();drop('kurbel');f.fenster=1;sfx('quietsch');redraw();await D(`ich: Aufstecken ... kurbeln ... kurbeln ... das ist mein Trizepstraining ...
     ich: OFFEN! So. Jetzt hört man mich.`)},eiskratzer:'Das Fenster ist nicht vereist. Es ist nur stur.'}},
  {id:'paar',n:'Knutschendes Pärchen',if:S=>S.f.stopp==1,r:[792,132,110,132],d:'talk',look:'Sie knutschen. An einer HALTESTELLE. Seit drei Bahnen! Da muss doch mal jemand etwas sagen.',talk:()=>R_('auto').rufen(),use:()=>R_('auto').rufen()},
  {id:'hupe',n:'Hupe',r:[612,234,52,84],d:'use',look:'Meine Hupe. Sie hat zwei Einstellungen: aus und Weltuntergang.',use:()=>R_('auto').hupe(),items:{eiskratzer:()=>R_('auto').dauer(),kleingeld:'Das Kleingeld rutscht ab. Der Bonbon hält nur auf Kleingeld, nicht auf Hupen.',kassette:'Zu breit. Die Kuh hat schon genug gelitten.'}},
  {a:'susi',d:'talk',look:'Susi balanciert ein Bier auf den Knien. In MEINEM Auto. Wie ein Zirkuspferd.',talk:()=>R_('auto').susi(),items:{kleingeld:()=>D(`susi: Danke, ich nehme nur Geld, das man einzeln ausgeben kann.`),kassette:()=>D(`susi: Wenn du die wieder reinsteckst, steige ich aus. Bei voller Fahrt.`),eiskratzer:()=>D(`susi: Es ist MAI.`)}},
  {a:'tobi',d:'talk',look:'Tobi sitzt hinten und kratzt sich mit irgendetwas am Rücken. Mit irgendetwas aus meinem Auto.',talk:()=>R_('auto').tobi(),items:{kassette:async()=>{const f=F();drop('kassette');give('kurbel');await D(`tobi: Du ... du schenkst mir die Freiheit?
     ich: Im Tausch gegen meine Fensterkurbel.
     tobi: Hier. Sie war der beste Rückenkratzer meines Lebens.
     tobi: Susi, steck du die Kassette ein. Ich traue mir nicht. Ich würde sie essen, damit sie nie wieder spielt.
     susi: Kommt in meine Hosentasche. Wer weiß, wofür man eine biologische Waffe mal braucht.`)},kleingeld:()=>D(`tobi: Danke, ich habe schon gegessen.`),eiskratzer:()=>D(`tobi: Als Rückenkratzer? Zu scharf. Ich bleibe bei meinem.`)}}
 ],
 async start(){const f=F();if(f.an&&!f.stopp)return D(`ich: Der läuft schon. Man hört es nur nicht vor lauter Klappern.`);
  if(f.stopp==1)return D(`ich: Ampel ist rot. Und ich habe hier noch etwas zu erledigen. Diese zwei da drüben ...`);if(f.stopp==2)return D(`ich: Erst wird GEHUPT.`);
  sfx('auto');await D(`ich: Drehen ... beten ... Gas ...`);f.an=1;redraw();await wait(1600);await D(`susi: Er fährt!
    ich: Natürlich fährt er. Er ist Baujahr 1994. Das waren die guten Jahre.
    tobi: Da war noch Mauer im Beton.`);await wait(1200);f.stopp=1;redraw();sfx('quietsch');await D(`ich: Rote Ampel. Und was ist DAS da an der Haltestelle?
    susi: Ein Pärchen. Es knutscht.
    ich: In der ÖFFENTLICHKEIT? Um diese UHRZEIT?
    tobi: Es ist halb zehn.
    ich: Denen muss ich etwas zurufen. Als Bürger. Aber das Fenster ist zu!`)},
 async fach(){const f=F();if(f.fach)return D(`ich: Da ist nur noch der Handschuh. Er wartet auf seinen Partner. Ich fühle mit ihm.`);
  if(!f.knie)return D(`ich: Geht nicht auf. Da ist etwas davor.
    susi: Das sind meine Knie.
    ich: Kannst du die wegnehmen?
    susi: Auf den Knien steht mein Bier. Wo soll das denn hin?`);f.fach=1;sfx('plopp');give('eiskratzer');redraw();await D(`ich: Mein Eiskratzer! Hallo, alter Freund!
    tobi: Wir haben Mai.
    ich: Und ist hier irgendwo Eis? Nein. Gern geschehen.`)},
 async susi(){const f=F();if(f.becher&&!f.knie){f.knie=1;redraw();sfx('plopp');return D(`ich: Susi, der Becherhalter ist frei.
    susi: Wirklich? Das ist ja wie Business Class.
    susi: Bier rein ... Knie runter. So. Jetzt kommst du an alles dran. An das Handschuhfach, meine ich.`)}
  if(f.stopp==2)return D(`susi: HAHAHA! Er hat dich GESCHNITTEN! Mit einem KLEINWAGEN!`);
  const a=await choose([['Nimm bitte die Knie weg.',0],['Bist du gut angeschnallt?',1],['Wie findest du mein Auto?',2]]);
  await D(a==0?(f.knie?`susi: Sind schon weg. Ich sitze wie eine Eins. Eine sehr lange Eins.`:`susi: Dann kippt mein Bier. Und dann weine ich. Und dann musst du mich trösten.
    ich: Und der Becherhalter?
    susi: Da klebt deine Altersvorsorge drin.`):a==1?`susi: Der Gurt geht nur bis zum Bauchnabel.
    ich: Das reicht. Der Rest von dir ist Rugby.`:`susi: Es hat Charakter. Und Rost. Vor allem hat der Rost Charakter.`)},
 async tobi(){const f=F();if(f.stopp==2)return D(`tobi: Ich ... HAHA ... ich kann nicht ... HAHAHA ... mein Bauch!`);if(f.fenster)return D(`tobi: Endlich Luft! Jetzt riecht es nach Chlor UND Autobahn.`);
  if(has('kassette'))return D(`tobi: Ist sie das? Ist sie wirklich draußen? Zeig her! GIB SIE MIR!`);
  await D(`ich: Tobi, womit kratzt du dich da?
    tobi: Lag hier auf der Rückbank. So ein Metallding mit Knauf. Herrlich.
    ich: Das ist meine FENSTERKURBEL!
    tobi: Dann hättest du sie nicht so gemütlich bauen sollen.
    tobi: Du bekommst sie wieder, sobald diese KUH aufhört zu jodeln.`);f.kurbelw=1},
 async rufen(){const f=F();if(!f.fenster)return D(`ich: He! HE! ... Die hören mich nicht. Das Fenster ist zu.
    susi: Du hast nur die Scheibe angespuckt.`);
  for(;;){const a=await choose([['"Schönen guten Abend, die Herrschaften!"',0],['"Ich spiele übrigens Wasserball!"',1],['"Sucht euch ein Zimmer, ihr Lümmel!"',2]]);
   if(a==0){await D(`ich: Schönen guten Abend, die Herrschaften!
     paar: Guten Abend!
     tobi: Das war zu freundlich. Jetzt winken sie.
     susi: Mit mehr GEFÜHL, Ingo.`);continue}
   if(a==1){await D(`ich: Ich spiele übrigens WASSERBALL!
     paar: ... Mit Pferden?
     ich: Warum fragen das ALLE?`);continue}break}
  await D(`ich: SUCHT EUCH EIN ZIMMER, IHR LÜMMEL!`);sfx('gong');await D(`paar: Selber Lümmel! Wir warten hier auf den BUS!
    susi: HAHAHA! "Lümmel"! Wer SAGT denn das?
    ich: Leute mit Anstand. Grün! Weiter geht's!`);
  f.stopp=0;redraw();sfx('auto');await wait(1700);f.stopp=2;redraw();sfx('quietsch');Spiel.wackel('ingo');Spiel.wackel('susi');Spiel.wackel('tobi');await D(`ich: HE! HAST DU DAS GESEHEN?! Der hat mich GESCHNITTEN!
    drossel: Fahr doch zu, du Schrankwand!
    ich: SCHRANKWAND?! Na warte. Jetzt wird gehupt.`)},
 async hupe(){const f=F();sfx('hupe');await wait(700);if(f.stopp!=2)return D(`susi: Wen hupst du an?
    ich: Niemanden. Ich halte sie nur warm.`);f.hup=(f.hup||0)+1;await D(f.hup==1?`ich: So! Das hat gesessen!
    tobi: Er ist schon zwei Straßen weiter.
    ich: Dann muss ich LÄNGER hupen. Bis zur Kammer. DURCHGÄNGIG.`:`ich: Hhhhng ... mein Daumen krampft. Vier Tore und dann das.
    susi: Du brauchst etwas, das für dich drückt.
    ich: Etwas Langes, Flaches, das ich zwischen Lenkrad und Hupe klemmen kann.`)},
 async dauer(){const f=F();if(f.stopp!=2)return D(`ich: Dauerhupen ohne Grund? Ich bin doch kein Unmensch. Ich brauche einen Anlass.`);drop('eiskratzer');f.stopp=0;f.dauer=1;redraw();
  const t=setInterval(()=>F().dauer?sfx('hupe'):clearInterval(t),1050);sfx('hupe');Spiel.klasse('susi','lacht',1);Spiel.klasse('tobi','lacht',1);
  await D(`ich: Eiskratzer rein ... und LOS!
    ich: HUUUUUUUUUUUUUUUUP!
    susi: HAHAHAHA! Er ist doch schon WEG, Ingo!
    ich: DAS IST MIR EGAL! ES GEHT UMS PRINZIP!
    tobi: HAHA ... da winkt eine Oma ... HAHAHA ... sie denkt, wir HEIRATEN!
    susi: Ich kriege keine Luft! HAHAHA!
    ich: HUUUUUUUUUUUUUUUUP!
    tobi: Noch drei Kilometer!
    ich: DANN HUPE ICH NOCH DREI KILOMETER!`);f.dauer=0;clearInterval(t);await wait(400);await D(`ich: So. Schrumpelkammer. Wir sind da.
    susi: Ich höre nur noch ein Piepen.
    tobi: Das bleibt jetzt.`);return ch(3)}
},
/* ================= 3. IN DER KAMMER ================= */
kammer:{musik:S=>S.f.musik?10:4,schwips:1,walk:[60,920,350,392],
 cast:S=>[{id:'gumo',x:430,y:322,dir:1},{id:'tobi',x:310,y:362,dir:1},{id:'ingo',x:S.f.traegt?200:780,y:358,dir:-1}],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(3);await D(`gumo: Ah, die drei Musketiere. Der Dicke, der Lange und der Schlaue.
   ingo: Wer ist der Dicke?
   tobi: Wer ist der Schlaue?
   gumo: Ich habe euch schon vor zehn Minuten gehört. Ganz Laatzen hat euch gehört.
   susi: Gumo! Drei Bier! Und danach drei Bier!
   gumo: Tja. Da gibt es ein Problem.
   susi: Klemmt der Zapfhahn wieder?
   gumo: Der Zapfhahn ist repariert. Aber das Fass ist leer. Das neue steht da vorn. Fünfzig Liter. Und ich habe Rücken.`)},
 hs:[
  {id:'fass',n:'Volles Fass',if:S=>!S.f.fass,r:[112,256,76,80],at:[215,364],dir:-1,d:'take',look:'Fünfzig Liter Bier in einer Metallhose. Wunderschön.',...alle(()=>D(`ich: Hhhhng! ... Nein. Ich bin fürs UMWERFEN ausgebildet, nicht fürs Tragen.
    ich: Dafür haben wir Ingo.`)),talk:'Bald, mein Schatz. Bald.'},
  {id:'dart',n:'Dartscheibe',r:[158,86,94,96],at:[220,364],dir:-1,d:'look',look:'Dartscheibe ohne Pfeile. Gumo hat alle eingesammelt. "Nach dem Vorfall", sagt er immer. Mehr sagt er nicht.',use:'Mit bloßen Händen zählt nicht.',items:{deckel:()=>R_('kammer').wurf()}},
  {id:'stapel',n:'Bierdeckelstapel',r:[316,190,60,34],at:[352,366],d:'take',look:'Bierdeckel. Das Papier der Denker.',...alle(async()=>{if(has('deckel')||F().wette)return D(`ich: Einer reicht. Ich will werfen, nicht tapezieren.`);sfx('plopp');give('deckel');await D(`ich: Ein Bierdeckel. Leicht, rund an den Ecken, aerodynamisch wie Tobi.`)})},
  {id:'zapf',n:'Zapfhahn',r:[632,152,54,64],at:[620,364],d:'use',look:S=>S.f.fass?'Er läuft und läuft und läuft.':'Trocken. Ein Zapfhahn ohne Fass ist nur ein Haken mit Träumen.',use:()=>F().fass?R_('kammer').runde():D(`ich: *pffft* ... Nur Luft. Und eine kleine Fliege, die auch enttäuscht ist.`)},
  {id:'bier',n:'Bier',if:S=>S.f.fass,r:[520,166,92,60],at:[560,364],d:'use',look:'Goldgelb. Mit Schaumkrone. Ich habe extra drei Kapitel darauf gewartet.',take:()=>R_('kammer').runde(),use:()=>R_('kammer').runde(),talk:'Du verstehst mich.'},
  {id:'tv',n:'Fernseher',r:[710,56,90,82],at:[700,366],dir:1,d:'look',look:'Wasserball. Zweite Liga. Man sieht nur Kappen und Verzweiflung. Ingo weint leise.'},
  {id:'juke',n:'Jukebox',r:[850,120,100,182],at:[890,368],d:'use',look:S=>S.f.musik?'Sie spielt "Muskeln aus Beton". Zum vierten Mal.':'Eine Jukebox. "1 Lied, 1 Euro. Kein Wechselgeld, kein Mitleid."',use:()=>R_('kammer').juke(),talk:'Spiel mir das Lied vom Fass.',items:{euro:async()=>{const f=F();drop('euro');f.klemmt=1;sfx('kasse');await D(`ich: Euro rein. "Muskeln aus Beton", bitte. Nummer B12.
     ich: ... Nichts. Sie hat den Euro geschluckt und tut so, als wäre nichts.
     gumo: Die braucht manchmal einen Klaps.`)}}},
  {id:'schl',n:'Ingos Autoschlüssel',if:S=>S.f.schl==1,r:[700,346,46,30],at:[690,376],dir:1,d:'take',look:'Der Schlüssel! Auf dem Boden! Und Ingo hat es nicht gemerkt!',...alle(async()=>{F().schl=2;sfx('plopp');give('autoschl');redraw();await D(`ich: Habe ihn. Ganz leise. Ingo merkt nichts. Ingo wartet auf Antwort.`)})},
  {id:'raus',n:'Tür',r:[26,90,90,212],at:[80,360],dir:-1,d:'use',exit:1,look:'Der Ausgang. In jeder Kneipe die schwierigste Stelle.',use:()=>R_('kammer').raus()},
  {a:'gumo',at:[446,364],dir:-1,d:'talk',look:'Gumo, der Kellner und Wirt der Schrumpelkammer. Kurze Hose, T-Shirt, Glatze. Auch im Winter. Die Kälte hat Respekt vor ihm.',talk:()=>R_('kammer').gumo(),items:{deckel:()=>D(`gumo: Leg ihn unter ein Glas. Dafür ist er geboren.`),euro:()=>D(`gumo: Für einen Euro bekommst du bei mir einen guten Rat. Trink Wasser zwischendurch.
     ich: Wechselgeld, bitte.`),autoschl:()=>D(`gumo: Kluge Idee. Aber ich verliere hier sogar Gäste. Gib ihn jemandem, der nach Hause geht.`)}},
  {a:'tobi',at:[400,366],dir:-1,d:'talk',look:'Tobi. Er schaut auf die Uhr. Er schaut schon wieder auf die Uhr.',talk:()=>R_('kammer').tobi(),items:{deckel:()=>D(`tobi: Ich wette, du triffst damit nicht mal die Dartscheibe.`),euro:()=>D(`tobi: Quäl mich nicht.`),autoschl:()=>R_('kammer').abgabe()}},
  {a:'ingo',at:[690,366],dir:1,d:'talk',look:S=>S.f.runden>=3&&!S.f.schl?'Ingo. Er grinst, und seine rechte Faust ist fest geschlossen. Da ist der Schlüssel drin.':'Ingo. Quadratisch, praktisch, durstig.',talk:()=>R_('kammer').ingo(),take:'Ich trage heute keinen Ingo. Merkt euch diesen Satz.',use:()=>R_('kammer').ingo(),items:{euro:()=>D(`ingo: Ein Euro? Dafür hebe ich nicht mal eine Augenbraue.`),susihandy:()=>D(`ich: Wenn ich es ihm gebe, tippt er bis Sonntag. Ich muss ihm SCHREIBEN. Heimlich.`),deckel:()=>D(`ingo: Danke, ich trinke ohne.`)}}
 ],
 async wurf(){const f=F();if(!f.wettok)return D(`ich: Einfach so werfen? Da muss es um etwas gehen. Ruhm. Ehre. Geld von Tobi.`);
  drop('deckel');f.wette=1;await D(`ich: Ruhige Hand ... Rugbyblick ... und ...`);sfx('stempel');redraw();give('euro');await D(`tobi: Das GIBT es nicht!
    gumo: Mitten rein! Seit 1990 hat das keiner geschafft!
    ich: Ein Euro, bitte.
    tobi: Der war für den Parkschein.`)},
 async juke(){const f=F();if(f.musik)return D(`ich: Sie läuft. Man soll eine Jukebox nie unterbrechen, wenn sie glücklich ist.`);if(!f.klemmt)return D(`ich: Sie will einen Euro. Ich habe nur ein Handy und gute Laune.`);
  await D(`ich: Ein Klaps, sagt Gumo. Ich bin Rugbyspieler. Bei uns heißt das TACKLE.`);sfx('stempel');Spiel.wackel('susi');await wait(500);f.musik=1;redraw();Spiel.musik(10);await D(`gumo: Ein KLAPS, habe ich gesagt!
    ich: Sie spielt doch!
    ingo: "MUSKELN AUS BETON"! Das ist mein LIED!`)},
 async ingo(){const f=F();
  if(!f.fass){if(!f.musik)return D(`ich: Ingo, trägst du mal eben das Fass?
     ingo: Fünfzig Liter? Kalt? Ohne Aufwärmen?
     ingo: Ich hebe nur mit Musik. Meine Muskeln brauchen Rhythmus.
     ich: Und welche Musik?
     ingo: "Muskeln aus Beton". Die Jukebox hat das. B12. Ich frage jedes Mal.`);
   await D(`ich: Ingo! Dein Lied läuft! Das FASS!
     ingo: Zur Seite. Kinder und Brillenträger zurücktreten.`);await walk('ingo',205,362);f.fass=1;redraw();sfx('stempel');await D(`ingo: HHHHHNNNG! ... leicht.`);await walk('ingo',600,362);sfx('stempel');await D(`ingo: Fass sitzt. Anstich mit der FAUST. *BUMM*
     gumo: Dafür gibt es einen Hammer.
     ingo: Den hattest du mir nicht gegeben.
     gumo: Es LÄUFT! Tagay, Freunde! Ein Glas geht herum, und keiner geht nach Hause!`);await walk('ingo',780,358);face('ingo',-1);return}
  if((f.runden||0)<3)return D(`ingo: Schreib ich der mit dem Pferd noch mal? Oder ist das zu viel?
    ich: Trink dein Bier, Ingo.`);
  if(!f.ausrede)return D(`ingo: Feiern! In der STADT! Ich fahre!
    ich: Du fährst heute nur noch mit dem Finger über die Speisekarte.`);
  if(!f.schl)return D(`ich: Gib Tobi deinen Schlüssel. Du hast getrunken.
    ingo: Welchen Schlüssel?
    ich: Den in deiner Faust.
    ingo: Welche Faust?
    ich: ... Die bekommt man nicht auf. Da muss schon etwas passieren, wofür er BEIDE Hände braucht.
    ich: Zum Beispiel zum Tippen.`);
  await D(`ingo: Psst. "Unbekannte Schönheit" schreibt gerade ...`)},
 async gumo(){const f=F();const a=await choose([['Wo kommt das neue Fass hin?',0],['Was hältst du von Ingo?',1],['Hast du etwas zu essen?',2],['Prost, Gumo.',3]]);
  await D(a==0?(f.fass?`gumo: Es steht genau richtig. Unter dem Zapfhahn und über meinem Rückenleiden.`:`gumo: Unter den Zapfhahn. Trag es mit Liebe. Oder mit Ingo.`):a==1?`gumo: Er hat mir letzte Woche geholfen, das Klavier umzustellen.
    ich: Du hast doch gar kein Klavier.
    gumo: Nicht mehr.`:a==2?`gumo: Adobo. Nach dem Rezept meiner Lola. Das heißt Oma.
    ich: Ist es scharf?
    gumo: Ingo hat einmal probiert. Er hat danach auf Latein geniest.`:f.fass?`gumo: Tagay!`:`gumo: Prost womit? Erst das Fass!`)},
 async runde(){const f=F();if(f.runden>=3)return D(`ich: Wir wollten doch feiern gehen! Bier gibt es unterwegs auch.`);f.runden=(f.runden||0)+1;const n=f.runden;sfx('prost');Spiel.schwips(n);redraw();await wait(500);
  if(n==1)return D(`ingo: Auf den Wasserball!
    susi: Auf Rugby!
    tobi: Auf den Bus um elf!
    susi: Was für ein Bus?
    tobi: Nichts. Prost.`);
  if(n==2)return D(`susi: Auf Nicole!
    ingo: Auf Sabine! Und Mandy! Und die mit dem Pferd!
    tobi: Das WAR Sabine.
    ingo: Dann auf das Pferd!`);
  f.idee=1;await D(`ingo: Jungsss. Ich habe eine IDEE.
    susi: Ich habe dieselbe. Sag du.
    ingo: FEIERN! In der Stadt! Am STEINTOR!
    susi: Das war nicht dieselbe. Meine war Pommes. Aber deine ist besser!
    tobi: Oh. Äh. Hm. So spät noch?`)},
 async tobi(){const f=F();
  if(!f.wettok&&!f.wette){f.wettok=1;return D(`ich: Tobi, hast du Kleingeld?
     tobi: Einen Euro. Den verleihe ich nicht.
     ich: Und wenn ich ihn GEWINNE?
     tobi: Na gut. Triff die Dartscheibe. Aber Pfeile gibt es hier nicht mehr. Du müsstest also ... keine Ahnung, einen BIERDECKEL werfen. Hahaha.
     ich: Hahaha. Ja. Hahaha.`)}
  if(!f.idee)return D(f.wette&&!f.fass?`tobi: Mein Euro. Mein schöner Euro.`:`tobi: Ich trinke nur eins. Oder drei. Ich muss morgen ... Dinge.`);
  if(!f.ausrede){await D(`susi: Komm, Tobi, wir gehen feiern!
     tobi: Ich würde ja SO gern. Aber ich muss nach Hause. Meine ... Waschmaschine hat Geburtstag.`);
   await choose([['Deine Waschmaschine hat GEBURTSTAG?',0],['Wie alt wird sie denn?',1]]);
   await D(`tobi: Zehn! Das ist ein runder! Außerdem muss ich ... meinen Goldfisch ... zum Elternabend bringen.`);
   await choose([['Du hast gar keinen Goldfisch.',0],['Um diese Uhrzeit?',1]]);
   await D(`tobi: Eben! DESWEGEN muss ich ja hin! Um das zu klären!
     tobi: Und ich ... habe den Backofen im Wasserhahn vergessen. Ich meine umgekehrt. Ich meine: TSCHÜSS.
     ingo: Klingt logisch.
     ich: Nichts davon klingt logisch.
     tobi: Aber eins noch! Ingo fährt heute nicht mehr. Ich nehme seinen Schlüssel mit. Holt ihn euch, dann bin ich weg.`);f.ausrede=1;return}
  await D(f.schl==2?`tobi: Hast du ihn? Gib her! Der Goldfisch wartet!`:`tobi: Ohne Ingos Schlüssel gehe ich nicht. Einer muss hier vernünftig sein. Und dann SCHNELL weg.`)},
 async abgabe(){const f=F();drop('autoschl');f.tobiweg=1;await D(`tobi: Perfekt. Morgen kriegt er ihn wieder. Gegen Vorlage eines Pulses.
    ich: Tobi. Was hast du WIRKLICH vor?
    tobi: Waschmaschine. Goldfisch. Backofen. Ich habe es dir doch erklärt.
    tobi: Viel Spaß, Männer! Und nehmt die BAHN!`);sfx('tuer');await walk('tobi',70,362);remove('tobi');await D(`gumo: Er hat drei Ausreden benutzt. Normal ist eine.
    ich: Der hat etwas vor.
    ingo: Klar. Den Elternabend.
    ich: ... Jacke an, Ingo. Wir nehmen die U-Bahn. Was soll da schon schiefgehen?`);return ch(4)},
 raus(){const f=F();return D(!f.fass?`ich: Gehen? Ohne ein einziges Bier? Das wäre mein erstes Mal.`:!f.idee?`ich: Da steht noch Bier. Man lässt niemanden zurück.`:`ich: Erst muss Ingos Schlüssel zu Tobi. Sonst fährt der Quadratische noch selbst.`)}
},
/* ================= 4. DIE BAHNFAHRT ================= */
gleis:{musik:1,walk:[60,900,346,390],
 cast:S=>{const f=S.f;return [[{id:'rosi',x:421,y:314,dir:1}],[{id:'fahrer',x:850,y:340,dir:-1}],[{id:'braut',x:440,y:350,dir:-1}],[{id:'musiker',x:400,y:350,dir:-1}],[{id:'angler',x:340,y:352,dir:1}],[]][f.leg||0]},
 async enter(){const f=F(),n=f.leg||0;if(f['i'+n])return;f['i'+n]=1;if(n==0){await card(4);await D(`susi: So. U-Bahn. Zum Steintor sind es fünf Stationen. Ein Kinderspiel.
    ingo: Ich fahre SONST ja immer Auto.
    susi: Wir brauchen zwei Dinge. Eine Fahrkarte und Wegbier. Ohne Wegbier ist es nur öffentlicher Nahverkehr.`)}
  if(n==1)await D(`ansage: Rübenfeld. Endstation. Bitte alle aussteigen. Wirklich alle.
    ingo: Ist das die Innenstadt?
    susi: Das ist ein FELD, Ingo.
    ingo: Aber die Rüben sehen nett aus.
    susi: Wir sind in die falsche Richtung gefahren. Und das Bier ist auch leer. Eine Tragödie in zwei Akten.`);
  if(n==2)await D(`ansage: Nordzipfel.
    susi: Wir sind am Steintor VORBEIGEFAHREN! Drei Stationen!
    ingo: Weil du gesungen hast.
    susi: Weil DU gesungen hast!
    ingo: Aber schön.`);
  if(n==3)await D(`ansage: Kreuzstraße. Umsteigemöglichkeit zu allem.
    susi: So. Hier müssen wir umsteigen. Nur EINMAL richtig umsteigen.
    ingo: Da stehen vier Buchstaben und ein Fragezeichen.
    susi: Und unser Bier ist alle.`);
  if(n==4){f.zugweg=1;redraw();await D(`ansage: Hinterhausen. Hier ist nichts. Auf Wiedersehen.
    susi: Wir sind in die falsche Richtung umgestiegen.
    ingo: Ich dachte, C heißt Centrum.
    susi: C hieß CAMPINGPLATZ.
    ingo: Kein Kiosk. Kein Automat. Susi ... KEIN BIER.
    susi: Ganz ruhig. Atmen. Da hinten sitzt ein Mann. Wo ein Mann nachts allein sitzt, da ist Bier.`)}
  if(n==5){await D(`ansage: Opernplatz.
    ingo: Haben wir ...?
    susi: Eine Station zu weit. EINE.
    ingo: Wir könnten zurückfahren.
    susi: NEIN! Nie wieder! Wir GEHEN! Zu FUSS! Wie unsere Vorfahren!
    ingo: Die sind auch mit der Bahn gefahren. Meine kommen aus Laatzen.
    susi: Komm jetzt. Immer an den Gleisen entlang.`);return ch(5)}},
 hs:[
  ...[['karte0',0,{n:'Fahrkartenautomat',r:[178,146,80,176],at:[260,358],dir:-1,d:'use',look:'Ein Fahrkartenautomat. Er kann vier Sprachen und versteht keine.',use:()=>D(has('fahrkarte')?`ich: Wir haben eine Karte. Mehr Bürokratie braucht die Nacht nicht.`:`ich: Er will Geld. Ich habe einen Fünfer.`),items:{schein:()=>R_('gleis').automat(),deckel4:'"Bierdeckel werden nicht akzeptiert." Das steht da wirklich. Ich war wohl nicht der Erste.'}}],
   ['kiosk0',0,{n:'Rosis Kiosk',r:[334,138,176,46],at:[440,358],d:'look',look:'"Rosis Kiosk. Geöffnet von wann bis weg."',use:()=>R_('gleis').rosi()}],
   ['bierauto',1,{n:'Bier-o-Mat',r:[298,136,92,182],at:[345,360],d:'use',look:'Ein BIER-O-MAT! Mitten im Nichts! Die Menschheit ist doch nicht verloren!',use:()=>D(F().b?`ich: Er hat gegeben, was er konnte.`:`ich: "Zwei Bier gegen zwei leere Flaschen. NUR SAUBERE FLASCHEN." Ein Automat mit Ansprüchen.`),items:{leergut:async()=>{sfx('alarm');await D(`ansage: Flasche nicht erkannt. Flasche klebt. Bitte schämen Sie sich.
      ich: Er hat recht. Die kleben wie Ingos Kleingeld.`)},leersauber:async()=>{const f=F();drop('leersauber');f.sauber=1;f.b=1;f.bier=1;sfx('kasse');redraw();Spiel.neu('susi');Spiel.neu('ingo');await D(`ansage: Flasche erkannt. Mensch auch. Prost.
      ingo: Er hat uns erkannt!`)}}}],
   ['brunnen',1,{n:'Trinkbrunnen',r:[412,246,76,78],at:[450,362],d:'look',look:'Ein Trinkbrunnen. Kostenloses Wasser. Ingo hat ihn noch gar nicht bemerkt.',use:'Wasser? Von innen? Ich bin im Einsatz.',items:{leergut:async()=>{drop('leergut');give('leersauber');sfx('schluck');await D(`ich: Schrubben ... rubbeln ... Etikett bleibt dran ... sauber!
      ingo: Du spülst?
      ich: Sag das KEINEM.`)}}}],
   ['uhr',1,{n:'Bahnhofsuhr',r:[488,108,54,60],at:[515,362],d:'look',look:S=>S.f.uhr?'Zwölf nach zwölf. Behaupte ich.':'Zehn vor zwölf. Der Fahrer sagt, er fährt erst um zwölf.',use:()=>R_('gleis').uhr(),take:()=>R_('gleis').uhr()}],
   ['plakat',2,{n:'Plakat "Blaue Stunde"',r:[194,128,92,114],at:[240,358],d:'look',look:'"Blaue Stunde. Tango für Fortgeschrittene." Das Plakat ist wirklich SEHR blau.',...alle(async()=>{const f=F();if(f.riss)return D(`ich: Den Rest lasse ich hängen. Für die Kultur.`);f.riss=1;sfx('plopp');give('blau');redraw();await D(`ich: *ratsch* Ups. Das war der Wind. Der Wind hat große Hände.`)})}],
   ['saeule',2,{n:'Info-Säule',r:[298,148,40,172],at:[330,360],d:'use',look:'Eine Info-Säule. Sie leuchtet grün. Das heißt, sie hat auch keine Ahnung.',use:()=>R_('gleis').saeule(),talk:()=>R_('gleis').saeule()}],
   ['treppe',3,{n:'Treppe zu A, B, C, D, ?',r:[172,116,150,204],at:[270,358],dir:-1,d:'use',look:'Gleis A, B, C, D und "?". Der Architekt war auf dem Weg zu einer Feier.',use:()=>R_('gleis').treppe()}],
   ['kuehlbox',3,{n:'Kühlbox',r:[464,330,78,38],at:[575,366],dir:-1,d:'open',look:'Eine Kühlbox. Es klimpert darin. In C-Dur.',...alle(()=>R_('gleis').box())}],
   ['eimer',4,{n:'Anglereimer',r:[188,312,64,46],at:[230,372],d:'look',look:'Leer. Horst angelt seit 1998 hier. In 1998 war ein Fisch drin.',use:'Da ist nur Hoffnung drin. Und die ist nass.'}],
   ['teich',4,{n:'Teich',r:[540,262,20,30],at:[530,356],d:'look',look:'Ein Teich. Oder eine sehr ehrgeizige Pfütze.'}]
  ].map(([id,n,h])=>({id,...h,if:S=>(S.f.leg||0)==n})),
  {id:'schild',n:'Stationsschild',r:[340,60,250,42],at:[560,360],d:'look',look:S=>['Kammerweg. Hier fing alles an.','Rübenfeld. Endstation. Für Züge und Hoffnungen.','Nordzipfel. Klingt kalt. Ist es auch.','Kreuzstraße. Hier kreuzt sich alles, nur nicht unser Weg.','Hinterhausen. Sogar das Schild will hier weg.','Opernplatz. Zu fein für uns.'][S.f.leg||0]},
  {id:'zug',n:'Bahn',if:S=>!S.f.zugweg,r:[672,122,92,172],at:[718,352],d:'use',exit:1,look:'Die Bahn. Sie fährt irgendwohin. Das ist ja das Problem.',use:()=>R_('gleis').rein()},
  {a:'rosi',at:[430,358],d:'talk',look:'Kiosk-Rosi. Sie hat schon Bier verkauft, da gab es noch gar keine Bahn.',talk:()=>R_('gleis').rosi(),items:{schein:()=>D(`rosi: Fünf Euro? Jungchen, ich habe kein Wechselgeld. Seit 1987 nicht. Lass den Automaten wechseln.`),muenzen:async()=>{const f=F();drop('muenzen');f.b=1;f.bier=1;sfx('kasse');Spiel.neu('susi');Spiel.neu('ingo');await D(`rosi: Passend! Dass ich das noch erleben darf. Zwei Kalte, bitte schön.
     ingo: Hi, na wie geht's?
     rosi: Ich bin dreiundsiebzig, mein Bester.
     ingo: Ich spiele übrigens Wasserball!`)},deckel4:()=>D(`rosi: Den kannst du behalten. Der hat ja schon Charakter.`)}},
  {a:'fahrer',at:[780,360],dir:1,d:'talk',look:S=>S.f.uhr?'Uwe. Hellwach und zu spät. Glaubt er.':'Der Fahrer schläft im Stehen. Das muss man können. Ingo schaut ihm fasziniert zu.',talk:()=>D(F().uhr?`fahrer: Einsteigen! EINSTEIGEN! Ich bin schon zwölf Minuten drüber!`:`ich: Hallo? Fahren Sie zum Steintor?
     fahrer: Chrrr ... Pause bis Mitternacht ... steht im Vertrag ... chrrr ...
     ich: Er fährt erst um zwölf. Nach DIESER Uhr da.`),items:{leergut:'Der braucht kein Leergut. Der braucht einen Kalender.'}},
  {a:'braut',at:[520,362],dir:-1,d:'talk',look:'Eine Braut mit Bauchladen und Krone. Sie hat ihren Junggesellinnenabschied verloren. Also die Gruppe.',talk:()=>R_('gleis').braut(),items:{blau:async()=>{const f=F();drop('blau');f.b=1;f.bier=1;sfx('ding');Spiel.neu('susi');Spiel.neu('ingo');await D(`braut: "Blaue Stunde"! Etwas Altes, etwas Neues, etwas Geborgtes, etwas BLAUES! Ich habe alles!
     ich: Was ist denn das Geborgte?
     braut: Der Bräutigam. Hier, zwei Bier! Ihr seid SCHÄTZE!`)},deckel4:()=>D(`braut: Etwas Altes habe ich schon. Meine Tante.`)}},
  {a:'musiker',at:[480,372],dir:-1,d:'talk',look:'Klampfen-Klaus. Er spielt Luftgitarre. Auf einer echten Gitarre.',talk:()=>R_('gleis').klaus(),items:{plektrum:async()=>{const f=F();drop('plektrum');f.klaus=1;sfx('prost');Spiel.tanz(['ingo','musiker'],1);await D(`musiker: Bierpappe! Das wärmste Plektrum der Welt! Hört zu!
     musiker: "Ohhh, die Bahn, die fährt nach Norden, und mein Bier ist warm geworden ..."
     ingo: Das ist UNSER Lied!`);Spiel.tanz(['ingo','musiker'],0);sfx('quietsch');give('saite');await D(`musiker: *PLING* Oh. Die hohe E. Die war immer schwierig. Nehmt sie. Als Andenken.
     musiker: Und bedient euch an der Kühlbox. Künstler teilen.`)},deckel4:()=>D(`musiker: Ein ganzer Deckel? Zu groß. Ich bräuchte nur eine Ecke davon.`)}},
  {a:'angler',at:[440,366],dir:-1,d:'talk',look:'Nachtangler Horst. Er sitzt so still, dass eine Schnecke ihn überholt hat. Zweimal.',talk:()=>R_('gleis').horst(),items:{blinker:()=>R_('gleis').fang(),korken:()=>D(`angler: Glänzt schön. Aber wie soll ich den festmachen? Mir fehlt eine feste Schnur.`),saite:()=>D(`angler: Gute Schnur. Hohes E? Aber es hängt nichts dran, was glänzt.`)}},
  {a:'ingo',d:'talk',look:'Ingo. Er hält sein Bier wie einen Wasserball. Mit einer Hand und viel Gefühl.',take:'Noch läuft er selbst. Genießen wir es.',talk:()=>R_('gleis').ingo(),items:{schein:()=>D(`ingo: Fünf Euro? Dafür kriegst du in Laatzen eine Wohnung.`)}}
 ],
 async automat(){const a=await choose([['Kurzstrecke für 1 Person',0],['Gruppenkarte Nacht',1],['Kreuzfahrt',2]]);
  if(a==0)return D(`ansage: Kurzstrecke gilt für drei Stationen.
    ich: Uns reichen fünf. Und ich habe so ein Gefühl, dass es mehr werden.`);
  if(a==2)return D(`ansage: Bitte legen Sie 1.899 Euro ein.
    ingo: Mit Balkon?`);
  drop('schein');give('fahrkarte');give('muenzen');sfx('kasse');await D(`ansage: Gruppenkarte. Bis fünf Personen. Oder ein ... *surr* ... Ingo.
    ingo: Woher kennt der meinen Namen?
    ich: Und Wechselgeld! In MÜNZEN!`)},
 async rosi(){const f=F();if(f.b)return D(`rosi: Gute Fahrt, ihr zwei! Und merkt euch: Gleis 1 fährt rechts, Gleis 2 fährt links, und heute ist es umgekehrt.
    ich: Was?
    rosi: Gute Fahrt!`);await D(`ich: Zwei Wegbier, bitte!
    rosi: Zwei Euro fünfundsiebzig pro Flasche? Nein. Für euch 3,50 zusammen. Aber PASSEND. Ich habe kein Wechselgeld.
    ingo: Seit wann?
    rosi: Seit Schmidt.`)},
 async uhr(){const f=F();if(f.uhr)return D(`ich: Die Zeit ist schon genug gedehnt.`);if(!f.uhrw){f.uhrw=1;return D(`ich: Wenn die Uhr ZWÖLF zeigt, fährt er. Man müsste den Zeiger nur ein kleines bisschen ... motivieren.
    ich: Zu hoch. Ich bin eins sechsundachtzig. Mir fehlt genau ein Ingo.`)}
  if(!f.leiter)return D(`ich: Ohne Räuberleiter komme ich da nicht dran. Ingo könnte mich hochheben, wenn ich ihn nett bitte.`);
  await D(`ich: Ingo! Räuberleiter!
    ingo: Hepp!`);sfx('quietsch');f.uhr=1;redraw();Spiel.neu('fahrer');await D(`ich: Ein bisschen drehen ... noch ein bisschen ... zwölf nach zwölf!
    fahrer: ... chrrr ... HÄ? ZWÖLF NACH ZWÖLF?! ICH BIN ZU SPÄT!
    fahrer: Alles einsteigen! Das kostet mich mein Fleißsternchen!`)},
 async saeule(){const f=F();if(f.info)return D(`ansage: Kreuzstraße umsteigen. Ich sage es NICHT noch mal.`);await D(`ansage: Willkommen. Wohin möchten Sie?`);const a=await choose([['Zum Steintor!',0],['Nach Hause.',1],['Haha-Hihi?',2]]);
  if(a==1)return D(`ansage: Eine weise Entscheidung. Leider sind Sie dafür zu betrunken.`);if(a==2)return D(`ansage: Der Ingo-Filter wurde aktiviert.
    ingo: Die KENNT mich?!`);
  f.info=1;await D(`ansage: Zum Steintor: Fahren Sie zurück bis Kreuzstraße. Dort steigen Sie um. Dann ... *krrrzzz* ... Gleis ... *krrrz* ... auf KEINEN Fall Gleis ... *piep*.
    ich: Auf keinen Fall Gleis WAS?
    ansage: Danke für Ihren Besuch.`)},
 async braut(){const f=F();if(f.b)return D(`braut: Kommt doch zur Hochzeit! Samstag! Bringt den Quadratischen mit!`);await D(`ingo: Hi, na wie geht's?
    braut: Super! Ich heirate am Samstag!
    ingo: Ach ganz gut, ich komme gerade vom Training.
    ich: Ingo. Sie hat eine KRONE auf. Da steht "Braut".
    ingo: Hast du Lust auf ...
    ich: INGO.`);await D(`ich: Verkaufst du das Bier im Bauchladen?
    braut: Nein, ich TAUSCHE! Mir fehlt noch etwas BLAUES für die Hochzeit. Das bringt Glück!
    ich: Wir sind blau. Zählt das?
    braut: Es muss in die Handtasche passen.`)},
 async klaus(){const f=F();if(f.klaus)return D(`musiker: Zum Steintor? Da wollte ich 2011 auch hin. Ich glaube, es war Gleis C. Oder D-Moll.`);await D(`ich: Schöne Gitarre. Warum hört man nichts?
    musiker: Mein Plektrum ist in den Gleisschacht gefallen. Jetzt spiele ich nur noch innerlich.
    ich: Und was ist in der Kühlbox?
    musiker: Bier. Aber das gibt es nur für Publikum. Und Publikum gibt es nur mit Musik. Und Musik nur mit Plektrum.
    ingo: Das ist ein Teufelskreis!
    ich: Es müsste etwas Kleines, Festes, Flaches sein. Eine ECKE von irgendwas.`)},
 async box(){const f=F();if(f.b)return D(`ich: Zwei sind genug. Der Rest ist Altersvorsorge für Klaus.`);if(!f.klaus)return D(`musiker: Na, na! Erst die Kunst, dann der Durst!`);f.b=1;f.bier=1;sfx('plopp');give('korken');Spiel.neu('susi');Spiel.neu('ingo');await D(`ich: Zwei Bier! Und den Kronkorken behalte ich. Man weiß nie.
    ingo: Du klingst wie meine Mutter.`)},
 async treppe(){const f=F();if(f.gleisw)return D(`ich: Gleis C. Wir haben abgestimmt. Zwei Stimmen, null Ahnung.`);const a=await choose([['Gleis A',0],['Gleis B',1],['Gleis C',2],['Gleis D',3],['Gleis ?',4]]);
  if(a==4)return D(`ich: Gleis Fragezeichen. Da kommt gerade jemand heraus. Er trägt eine Tunika. Nein.`);
  if(a!=2)return D([`ich: Gleis A. "A wie Ausflugsverkehr. Nur im Mai."`,`ich: Gleis B ist ein Fahrradkeller.`,0,`ich: Gleis D. "Wegen Umbau in ein Restaurant verwandelt."`][a]);
  f.gleisw=1;await D(`ich: Gleis C!
    ingo: C wie Centrum!
    ich: Ingo, das ist BRILLANT!`)},
 async horst(){const f=F();if(f.b)return D(`angler: Ein Stiefel. Nach all den Jahren. Ich rufe meine Frau an.`);await D(`ich: Guten Abend. Beißen sie?
    angler: Psst.
    ich: Haben Sie vielleicht Bier?
    angler: Im Teich. Zum Kühlen. In einem Stiefel. Er ist 2006 von der Schnur gerutscht.
    ingo: Da unten liegt BIER?! Seit 2006?
    angler: Gut gelagert. Aber es beißt nichts mehr an. Mein Köder ist weg. Ich brauche etwas GLÄNZENDES an einer guten Schnur.`)},
 async fang(){const f=F();drop('blinker');sfx('plopp');await D(`angler: Ein Kronkorken an der hohen E? Das ist Handwerk. Achtung ...`);sfx('schluck');Spiel.wackel('angler');await wait(700);await D(`angler: Er zieht! ER ZIEHT!
    ingo: Lass mich! Wasser ist MEIN Element!
    angler: Mein STIEFEL! Und beide Flaschen sind noch drin!
    ich: Jahrgang 2006. Ein großer Jahrgang.
    angler: Nehmt sie. Ich wollte nur den Stiefel zurück. Der andere war so einsam.`);f.b=1;f.bier=1;Spiel.neu('susi');Spiel.neu('ingo');f.zugweg=0;sfx('zug');redraw();await D(`ansage: Der Zug nach Steintor fährt ein. Ja, wirklich. Uns hat das auch überrascht.`)},
 async ingo(){const f=F(),n=f.leg||0;if(n==1&&f.uhrw&&!f.leiter){f.leiter=1;return D(`ich: Ingo, du müsstest mich mal hochheben.
    ingo: Wie im Tanzfilm?
    ich: Wie im Bauhof.
    ingo: Hundert Kilo? Das ist mein Aufwärmsatz. Sag einfach Bescheid, wenn du an der Uhr stehst.`)}
  await D([`ingo: Ich habe Sabine gerade geschrieben, dass ich Bahn fahre. Sie schreibt nicht zurück. Bestimmt beeindruckt.`,`ingo: Eine Rübe hat mir gerade zugenickt.`,`ingo: Wir müssen da lang. Oder da lang. Mein Bauch sagt beides. Mein Bauch ist groß.`,`ingo: Fünf Gleise. In Laatzen haben wir eins. Da weiß man, was man hat.`,`ingo: Wenn wir hier sterben, sag Mandy, dass ich Wasserball spiele.`,`ingo: Fuß. Ganz altes Verkehrsmittel.`][n])},
 async rein(){const f=F(),n=f.leg||0;
  if(n==0&&!has('fahrkarte'))return D(`ich: Ohne Fahrkarte? Ich kenne da eine Geschichte von einem Lorenzo. Nein danke.`);
  if(n==1&&!f.uhr)return D(`ich: Die Bahn steht. Der Fahrer schläft. Das nennt man hier "Taktverkehr".`);
  if(!f.b)return D(`ich: Ohne frisches Bier steige ich nicht ein. Man muss Prinzipien haben. Das ist meins.`);
  if(n==2&&!f.info)return D(`ich: Diesmal fragen wir VORHER nach dem Weg. Da steht eine Info-Säule.`);
  if(n==3&&!f.gleisw)return D(`ich: Erst müssen wir herausfinden, von welchem Gleis. Da drüben ist die Treppe.`);
  if(n==0){const a=await choose([['Gleis 1. Rosi hat rechts gesagt.',0],['Gleis 2. Rosi hat umgekehrt gesagt.',1],['Ingo, entscheide du.',2]]);await D(a==2?`ingo: Links. Ich spüre das im Nacken.
    ich: Dein Nacken ist breiter als der Bahnsteig. Dem vertraue ich.`:`ingo: Bist du sicher?
    ich: Ich war mir noch nie so sicher.`)}
  sfx('zug');return go('bahn',360,356,1)}
},
bahn:{musik:2,walk:[80,880,344,386],hs:[{id:'innen',n:'Haltestangen',r:[0,56,960,60],d:'look',look:'Festhalten.'}],
 async enter(){const f=F(),n=f.leg||0,an=t=>{f.anz=t;redraw()};an(['Nächster Halt: Rübenacker','Nächster Halt: Steintor','Nächster Halt: Kreuzstraße','Nächster Halt: Campingplatz','Nächster Halt: STEINTOR'][n]);await wait(700);sfx('prost');
  if(n==0)await D(`susi: Prost, Ingo. Auf die kurze, direkte, unkomplizierte Fahrt.
    ingo: Prost!
    ingo: Du, Susi? Werden die Häuser weniger?
    susi: Das ist die Altstadt. Da ist alles kleiner.
    ingo: Da steht eine Kuh.
    susi: ... Streetart.
    ansage: Nächster Halt: Rübenacker. Danach: noch mehr Rübenacker.
    susi: Trink aus. Wir haben ein Problem.`);
  if(n==1){await D(`susi: RICHTIGE Richtung! Prost! Diesmal passen wir auf!
    ingo: Ich passe auf wie ein Torwart.
    susi: Weißt du noch, das Lied vom Trainingslager?
    ingo: OB ICH DAS NOCH WEISS?`);Spiel.tanz(['ingo','susi'],1);await D(`ingo: WIR SIND DIE JUNGS VOM BECKENRAND!
    susi: WIR HABEN CHLOR IN JEDER HAND!
    ansage: Steintor. Steintor. Ausstieg links.
    ingo: UND GEHT DER BALL MAL NICHT INS TOR ...
    susi: DANN SINGEN WIR EUCH NOCH EINS VOR!
    ansage: Steintor war das eben. Ich habe es ZWEIMAL gesagt.`);Spiel.tanz(['ingo','susi'],0);an('Nächster Halt: Zu spät');await D(`susi: Hat da gerade jemand "Steintor" gesagt?
    ingo: Nur im Hintergrund.`)}
  if(n==2)await D(`susi: Prost! Auf Jenny und ihren geborgten Bräutigam!
    ingo: Susi, was machen wir, wenn wir ankommen?
    susi: Tanzen. Trinken. Würde bewahren.
    ingo: Such dir zwei aus.
    ansage: Nächster Halt: Kreuzstraße. Umsteigen, meine Herren. UMSTEIGEN.
    susi: Danke! Endlich mal jemand mit klarer Ansprache!`);
  if(n==3)await D(`ingo: C wie Centrum! Prost!
    susi: Prost! Schau mal, da steigen Leute mit Luftmatratzen ein.
    ingo: Nachtschwärmer.
    susi: Und einer mit einem Zelt.
    ingo: Die Mode wird immer verrückter.
    susi: Und einer mit einem Grill. Ingo ... wofür steht das C?
    ansage: Nächster Halt: Campingplatz. Danach: Hinterhausen. Danach: nichts.`);
  if(n==4){await D(`susi: Richtige Bahn. Richtige Richtung. Bier von 2006. Jetzt kann NICHTS mehr passieren.
    ingo: Schmeckt nach Teich. Ich mag Teich.
    ansage: Steintor! Meine Herren, STEINTOR! Ich halte extra lange!
    susi: AUFSTEHEN! RAUS! LOS!
    ingo: Moment. Ich hänge fest.
    susi: WAS?
    ingo: Mein Arm. In der Halteschlaufe. Der Bizeps passt rein, aber nicht mehr raus.
    susi: LOCKER LASSEN!
    ingo: Das IST locker!
    ansage: Zurückbleiben, bitte. Es tut mir so leid.`);sfx('zug');await D(`susi: ...
    ingo: Jetzt ist er draußen.`)}
  f.bier=0;f.b=0;f.leg=n+1;if(n==0)give('leergut');if(n==4)drop('fahrkarte');sfx('quietsch');return go('gleis',620,358,-1)}
},
/* ================= 5. AM STEINTOR ================= */
steintor:{musik:5,walk:[50,910,340,388],
 cast:S=>[{id:'guenni',x:236,y:346,dir:1},{id:'chantal',x:662,y:352,dir:-1},...(S.f.teddyda?[]:[{id:'kralle',x:902,y:358,dir:-1}])],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(5);await D(`ingo: STEINTOR! Wir haben es geschafft! Ich küsse den Boden!
   susi: Lass das. Du weißt nicht, wer den Boden heute schon geküsst hat.
   susi: So. Wir suchen die SANSIBAR. Rock, Bier, klebriger Fußboden. Da gehören wir hin.
   ingo: Und wo ist die?
   susi: Irgendwo hier. Fragen wir die Einheimischen.`)},
 hs:[
  {id:'kneipe',n:'Kneipe "Zur Ecke"',r:[140,176,84,124],at:[320,354],dir:-1,d:'use',exit:1,look:'Rosa Licht, volle Gläser. Hier war ich noch nie. Seit gestern.',use:'Geschlossene Gesellschaft. Und die Gesellschaft sind nicht wir.'},
  {id:'fenster',n:'Kneipenfenster',r:[22,178,104,86],at:[90,356],d:'look',look:'Drei Bier. Und keiner kümmert sich um sie. Ich muss wegschauen.'},
  {id:'kiosk',n:'Kiosk',r:[298,118,182,180],at:[388,354],d:'look',look:'"Zu. Rosi." Sie hat ZWEI Kioske. Rosi ist ein Imperium.',use:'Zu. Alle Rollläden unten. Man hört Rosi trotzdem leise "PASSEND!" rufen.'},
  {id:'hydrant',n:'Hydrant',r:[512,258,58,68],at:[490,362],dir:1,d:'use',look:'Ein Hydrant. Er tropft. Er hat auch schon einen langen Abend hinter sich.',use:'Ich will ja kein Bad. Ich bräuchte nur ein bisschen Wasser. In einer Flasche zum Beispiel.',items:{leerfl:async()=>{drop('leerfl');sfx('quietsch');await D(`ich: Ingo, dreh mal ganz VORSICHTIG auf.
     ingo: *KRRRK*`);sfx('schluck');give('wasserfl');await D(`ich: ... Danke. Flasche voll. Hose auch.
     ingo: Wasserdruck kann ich.`)}}},
  {id:'schild',n:'Haltestelle Steintor',r:[498,76,88,82],at:[490,358],dir:1,d:'look',look:'Haltestelle Steintor. Hier hätten wir vor drei Stunden aussteigen können. Zweimal.'},
  {id:'teddy',n:S=>S.f.weiss?'Teddy auf dem Dach':'Etwas Braunes auf dem Dach',if:S=>!S.f.teddy,r:[620,100,42,42],at:[590,362],dir:1,d:'look',look:S=>S.f.weiss?'Knochenbrecher! Er sitzt da oben und hat alles gesehen.':'Auf dem Dach der Haltestelle sitzt etwas Pelziges. Ich hoffe, es ist ein Teddy.',...alle(async()=>{const f=F();if(!f.weiss)return D(`ich: Ein Stofftier auf dem Dach. Süß. Aber was soll ich damit? Ich habe schon Ingo.`);
    await D(`ich: Ingo! Räuberleiter! Zweiter Teil!
     ingo: Hepp! Du bist schwerer geworden.
     ich: Das ist das Bier von 2006.`);f.teddy=1;sfx('plopp');give('teddy');redraw();await D(`ich: Habe ihn! "Knochenbrecher. Bitte nur Handwäsche."`)})},
  {id:'bank',n:'Wartebank',r:[572,150,50,164],at:[540,360],d:'look',look:'Eine Bank für zwei. Oder für einen Ingo.',use:'Wenn wir uns jetzt setzen, stehen wir nie wieder auf.'},
  {id:'imbiss',n:'Detlefs Imbiss',r:[738,146,110,124],at:[800,356],d:'talk',look:'Detlefs Imbiss. Der Spieß dreht sich seit 1996. Es ist derselbe.',talk:()=>R_('steintor').detlef(),use:()=>R_('steintor').detlef(),items:{gurkenauf:async()=>{const f=F();drop('gurkenauf');give('pommes');sfx('kasse');await say('detlef','OFFEN! Es ist OFFEN! Seit NOVEMBER!',{});await D(`detlef: Hier! Pommes Spezial! Mit allem! Mit GURKE! Aufs Haus!
     ingo: Und wo ist der Deckel?
     detlef: Er ist noch nicht wieder gelandet.`)}}},
  {id:'gasse',n:'In die Gasse',if:S=>S.f.teddyda,r:[872,250,88,130],at:[890,360],dir:1,d:'use',exit:1,look:'Eine dunkle Gasse. Am Ende leuchtet es orange. Entweder ist das die Sansibar oder es brennt.',use:()=>go('gasse',800,358,-1)},
  {a:'guenni',at:[320,362],dir:-1,d:'talk',look:S=>S.f.nuechtern?'Günni. Wieder unter uns. Die Laterne vermisst ihn schon.':'Ein Mann im Anzug umarmt eine Laterne. Sie erwidert es nicht.',talk:()=>R_('steintor').guenni(),items:{wasserfl:async()=>{const f=F();if(!f.fragl)return D(`ich: Er sieht glücklich aus mit seiner Laterne. Warum sollte ich ihn stören?`);drop('wasserfl');f.nuechtern=1;sfx('schluck');Spiel.neu('guenni');await D(`guenni: Gluck ... gluck ... WAS IST DAS?!
     ich: Wasser.
     guenni: Widerlich! ... Oh. Ich kann wieder geradeaus gucken. Das ist ja eine LATERNE!
     guenni: Das Losungswort? Klar, das weiß ich. Rock 'n' ROLF.
     ich: Rock 'n' ROLL.
     guenni: Nein. ROLF. Der Laden gehört Rolf.`);f.losung=1},leerfl:()=>D(`guenni: Leer ... wie mein Herz ... Gisela!`),pommes:()=>D(`guenni: Gisela isst keine Pommes. Gisela isst Strom.`)}},
  {a:'chantal',at:[740,364],dir:-1,d:'talk',look:'Chantal. Sie arbeitet hier. Plüschkragen, Adleraugen, Feierabend um fünf. Sie kennt jeden, und jeder benimmt sich.',talk:()=>R_('steintor').chantal(),items:{pommes:async()=>{const f=F();drop('pommes');f.chantal=1;f.weiss=1;f.fragl=1;await D(`chantal: Heiß! Fettig! Mit GURKE! Schätzchen, du bist der erste Mann heute, der gehalten hat, was er verspricht.
     chantal: Also. Zur Sansibar geht es durch die Gasse da rechts. Aber da steht Kralle, und Kralle hat heute schlechte Laune.
     ich: Warum?
     chantal: Weil irgendein Witzbold seinen TEDDY aufs Haltestellendach geworfen hat. Knochenbrecher. Ohne den schläft er nicht. Das hast du nicht von mir.
     chantal: Und an der Tür brauchst du das Losungswort. Das weiß nur Günni. Der mit der Laterne. Gib ihm was zum Nüchternwerden.`)},gurkenglas:()=>D(`chantal: Schätzchen, meine Nägel haben mehr gekostet als dein Handy.`),teddy:()=>D(`chantal: Nicht mir. IHM. Und lach nicht dabei.`)}},
  {a:'kralle',at:[800,366],dir:1,d:'talk',look:'Ein Rocker. Er ist so breit wie Ingo und einen Kopf höher. Er schluchzt ein bisschen.',talk:()=>R_('steintor').kralle(),items:{teddy:async()=>{const f=F();drop('teddy');f.teddyda=1;Spiel.neu('kralle');await D(`kralle: KNOCHENBRECHER! Mein kleiner Knochenbrecher! Hat dir jemand wehgetan?
     ich: Wir haben nichts gesehen.
     kralle: Ihr habt ALLES gesehen. Und ihr sagt es KEINEM.
     ingo: Meiner heißt Seepferdchen.
     kralle: ... Du bist in Ordnung, Würfel. Geht durch.`);await walk('kralle',985,358);remove('kralle')},pommes:()=>D(`kralle: Ich habe keinen Hunger. Ich habe KUMMER.`),wasserfl:()=>D(`kralle: Sehe ich aus wie eine Blume?`),gurkenglas:()=>D(`kralle: Heute kriege ich nichts auf. Nicht mal mein Herz.`)}},
  {a:'ingo',d:'talk',look:'Ingo. Er winkt allen zu. Alle weichen aus.',take:'Noch läuft er.',talk:()=>D(F().gurke&&has('gurkenglas')?`ingo: Ist das ein GURKENGLAS? Gib her. Gläser sind meine zweite Liebe.`:`ingo: Susi, die Dame da hinten hat mich "Schätzchen" genannt! Ich glaube, das wird was!
     ich: Ingo. Sie nennt den Hydranten auch so.`),items:{gurkenglas:async()=>{drop('gurkenglas');await D(`ingo: Zurücktreten. Gurkengläser sind wie Torhüter. Man muss sie ANSCHAUEN.
     ingo: HNNNNG!`);sfx('plopp');sfx('gong');give('gurkenauf');await D(`ingo: Offen.
     ich: Wo ist der Deckel hin?
     ingo: Er hatte einen Termin.`)},wasserfl:()=>D(`ingo: Wasser? Da SPIELE ich drin. Das trinkt man doch nicht.`),pommes:()=>D(`ich: Nein, Ingo. Die sind für Chantal. ... Ingo. Nimm die Hand weg. INGO.`),teddy:()=>D(`ingo: Der sieht aus wie Jockel.`)}}
 ],
 async detlef(){const f=F();if(f.gurke)return D(has('pommes')||f.chantal?`detlef: Ich mache mir jetzt eine Gurke. Oder zwei. Es ist ein Fest.`:`detlef: Und? Ist es auf? Sag, dass es auf ist!`);
  await D(`ich: Einmal Pommes, bitte.
    detlef: Mit Gurke?
    ich: Muss nicht.
    detlef: Bei mir MUSS. Pommes ohne Gurke verkaufe ich nicht. Und das Gurkenglas geht nicht auf. Seit NOVEMBER.`);give('gurkenglas');f.gurke=1;await D(`detlef: Ich habe alles versucht. Heißes Wasser. Zange. Beten. Wer es aufbekommt, isst umsonst.`)},
 async guenni(){const f=F();if(f.nuechtern)return D(`guenni: Rock 'n' ROLF. Und sag Rolf, er schuldet mir noch eine Gisela.`);await D(f.fragl?`ich: Günni! Wie heißt das Losungswort für die Sansibar?
    guenni: Isss ... isss wasss mit Rock ... und einem ... Hund? Frag Gisela. Sie leuchtet mir den Weg.
    ich: Er braucht dringend etwas ohne Alkohol. Wasser.`:`guenni: Gisela! Du bissst so SCHLANK geworden!
    ich: Das ist eine Laterne.
    guenni: Pssst. Sie wird sonst rot.`)},
 async chantal(){const f=F();if(f.chantal)return D(`chantal: Gasse rechts, Teddy vom Dach, Losungswort von Günni. Soll ich es dir auf den Arm schreiben?`);
  if(!f.chat1){f.chat1=1;await D(`ingo: Hi, na wie geht's?
     chantal: Schätzchen, ich arbeite.
     ingo: Ach ganz gut, ich komme gerade vom Training.
     chantal: Das sehe ich. Wer so gebaut ist, kommt IMMER gerade vom Training.
     ingo: SUSI! Sie hat es VERSTANDEN! Hast du Lust auf etwas Haha-
     ich: WIR SUCHEN DIE SANSIBAR.`)}
  await D(`chantal: Die Sansibar? Weiß ich. Sage ich aber nicht umsonst.
    ich: Was kostet das?
    chantal: Pommes. Ich stehe hier seit sechs Stunden in diesen Schuhen. Bring mir was Heißes, Fettiges von Detlef, und ich erzähle dir ALLES.`)},
 async kralle(){const f=F();if(f.weiss)return D(`ich: Wir ... äh ... suchen deinen Freund.
    kralle: Welchen Freund?
    ich: Den kleinen. Mit Weste.
    kralle: ... Kein Wort. Zu NIEMANDEM. Und beeil dich.`);await D(`kralle: Hier geht keiner durch.
    ingo: Schöne Weste. Gibt es die auch in quadratisch?
    kralle: HIER. GEHT. KEINER. DURCH.
    ich: Ist etwas passiert?
    kralle: Mir ist nur was ins Auge geflogen. In beide. Seit gestern.`)}
},
gasse:{musik:5,walk:[60,900,340,386],
 cast:S=>{const n=nr(S);return n==5?[{id:'bulle',x:236,y:350,dir:1}]:n==9?[{id:'toni',x:850,y:356,dir:-1}]:[]},
 async enter(){const f=F(),n=nr();if(f.ga)return;f.ga=1;if(n==5)return D(`ingo: Da! SANSIBAR! Es leuchtet!
    susi: Und davor steht ein Kleiderschrank mit Knopf im Ohr.`);if(n==6)return R_('gasse').schildszene();if(n==9)return R_('gasse').taxi0()},
 hs:[
  {id:'zurueck5',n:'Zurück zum Steintor',if:S=>nr(S)==5,r:[900,200,60,150],at:[880,360],dir:1,d:'use',exit:1,use:()=>go('steintor',860,358,-1)},
  {id:'sdoor',n:'Sansibar',r:[20,118,244,180],at:S=>nr(S)==5?[330,360]:[150,352],dir:-1,d:'use',exit:1,look:'Die Sansibar. Der Bass kommt schon durch die Wand. Die Wand hat aufgegeben.',use:()=>nr()==5?R_('gasse').bernd():nr()==6?D(`ich: Da waren wir gerade. Und da ist jetzt Jodelmusik.`):D(`ich: Nein. NEIN. Ich gehe da nicht noch mal rein. Ich habe die Jacken. Ich habe Ingo. Ich habe gewonnen.`)},
  {id:'laterne',n:'Laterne',r:[402,48,36,252],at:[470,354],d:'look',look:'Eine Laterne. Günni würde sie Brigitte nennen.'},
  {id:'tschild',n:'Kaputtes Schild',if:S=>nr(S)==5,r:[596,88,288,66],at:[700,356],d:'look',look:'"(Schild defekt)". Gut zu wissen. Oder schlecht. Wir werden es nie erfahren.'},
  {id:'twister',n:'Titty Twister',if:S=>nr(S)>5,r:[596,88,288,212],at:S=>nr(S)==9?[640,366]:[735,352],d:'use',exit:1,look:'Es blinkt. Es ist pink. Es hat einen Blitz. Mein Verstand sagt Nein, aber der ist schon im Bett.',use:()=>nr()==6?D(`ingo: "Titty Twister"! Das ist bestimmt so ein Drehspiel! Mit Farben auf dem Boden!
    ich: ... Ja, Ingo. Bestimmt.
    ingo: DA WOLLEN WIR REIN!
    ich: Auf ein Bier. EINS. Was soll da schon schiefgehen?`).then(()=>ch(7)):D(`ich: Da kriegen mich keine zehn Pferde mehr rein. Auch nicht Sabines.`)},
  {id:'muell',n:'Container',r:[830,212,74,88],at:[800,358],dir:1,if:S=>nr(S)!=9,d:'look',look:'Ein Container. Er riecht nach Freiheit und Fisch.'},
  {id:'taxi',n:'Taxi',if:S=>nr(S)==9,r:[524,222,250,122],at:[500,366],dir:1,d:'use',look:'Ein Taxi. Gelb, warm, weich. Ich könnte es heiraten.',use:()=>R_('gasse').einsteigen()},
  {a:'bulle',at:[330,362],dir:-1,d:'talk',look:'Der Türsteher. Auf seinem Namensschild steht Bernd. Es traut sich keiner, das vorzulesen.',talk:()=>R_('gasse').bernd()},
  {a:'toni',at:[770,368],dir:1,d:'talk',look:'Taxi-Toni. Er hat schon Schlimmeres gefahren. Er sagt aber nicht, was.',talk:()=>R_('gasse').toni()},
  {a:'ingo',d:'talk',look:S=>nr(S)==9?'Er schläft. Im Gehen. Mit einem Lächeln.':'Ingo. Bereit für alles. Ahnung von nichts.',talk:()=>D(nr()==9?`ingo: Chrrr ... Wasserball ... chrrr ...`:nr()==6?`ingo: Hast du das Schild gesehen? Es BLINKT!`:`ingo: Lass mich reden. Türsteher sind auch nur Torhüter.`),take:'Ich habe ihn ja schon.'}
 ],
 async bernd(){const f=F();await D(`bulle: Losungswort.`);const o=[['Rock \'n\' Roll?',0],['Hi, na wie geht\'s?',1],['Bitte.',2]];if(f.losung)o.push(['Rock \'n\' ROLF.',3]);const a=await choose(o);
  if(a==0)return D(`bulle: Falsch. Aber knapp. Es sagen alle.`);if(a==1)return D(`bulle: Müde. Und selbst?
    ingo: Ach ganz gut, ich komme gerade vom Training.
    bulle: ... Netter Versuch.`);if(a==2)return D(`bulle: Höflich. Das hatten wir hier noch nie. Trotzdem nein.`);
  await D(`bulle: Korrekt. Name?
    ich: Susi.
    bulle: Haha. Und der richtige?
    ingo: Den nennt NIEMAND.
    bulle: ... Verstehe. Zeugenschutz. Und du, Würfel?
    ingo: Ingo. Eins achtundsiebzig hoch. Eins achtundsiebzig breit.
    bulle: Seitlich rein, bitte. Die Tür ist alt.`);sfx('tuer');return ch(6)}
}
 }});

/* ---------- Kombinationen, Gegenstände an sich selbst, Tipps: Kapitel 1 bis 5 ---------- */
FIGUREN.detlef={name:'Imbiss-Detlef',farbe:'#a0ffd0',unsichtbar:1};
Object.assign(KOMBI,{
 'tape+taste':async()=>{drop('tape');drop('taste');sfx('quietsch');give('tastet');await D(`ich: Einmal links rum, einmal rechts rum, einmal durch die Zähne ... fertig!
   susi: Ein STREIFEN, habe ich gesagt! Das war die halbe Rolle!`)},
 'bierzu+tape':'Das Bier ist schon zu. Noch mehr zu braucht es nicht.','kappe+tape':'Die Kappe hält von allein. Mein Kopf ist sehr formschlüssig.',
 'korken+saite':async()=>{drop('korken');drop('saite');sfx('ding');give('blinker');await D(`ich: Loch rein, Saite durch, Knoten. Ein Köder!
   ingo: Du kannst BASTELN?
   ich: Ich war drei Jahre im Kindergarten.`)},
 'eiskratzer+kassette':'Kassette und Kratzer haben sich nichts mehr zu sagen.','kassette+kleingeld':'Volksmusik mit Hustenbonbon. Das wäre dann Vol. 8.',
 'deckel+euro':'Euro unterlegen? Der wackelt nicht. Der gehört jetzt mir.'
});
Object.assign(SELBST,{
 kappe:async()=>{const f=F();if(f.foto!=1)return D(`ich: Jetzt schon? Die Kappe setze ich nur zu besonderen Anlässen auf. Training. Spiele. Fotos für Frauen.`);drop('kappe');f.kappe=1;sfx('plopp');Spiel.neu('ingo');await D(`ich: Sitzt! Ohren fest, Kinnband zu, Würde unverändert.
   tobi: Du siehst aus wie ein sehr starkes Baby.`)},
 bierauf:'Nein. Ich fahre. Wer fährt, trinkt nicht. Da bin ich quadratisch.',bierzu:'Ich fahre heute noch. Das ist für die Kollegen.',tape:'Bei mir wackelt nichts. Bei mir ist alles tragende Wand.',autoschl:'Den brauche ich fürs Auto.',
 eiskratzer:'Meine Haut ist nicht vereist. Sie ist nur gespannt.',kleingeld:'Ich klebe schon.',kurbel:'Ah ... Tobi hat recht. Das ist WIRKLICH ein guter Rückenkratzer.',kassette:'In mein Ohr? NIEMALS.',
 deckel4:async()=>{if(F().leg!=3)return D(`ich: Den hebe ich auf. Ein Bierdeckel ist wie ein Taschenmesser, nur weicher.`);drop('deckel4');give('plektrum');sfx('plopp');await D(`ich: Eine Ecke abreißen ... so! Ein Plektrum aus der Schrumpelkammer. Vintage.`)},
 wasserfl:'Ich trinke doch kein Wasser. Das ist für Notfälle. Ich bin noch keiner.',pommes:'Eine einzige ... nein. Chantal zählt nach.',teddy:'Nur kurz drücken ... So. Keiner hat das gesehen.',gurkenglas:'Hhhhng! Nein. Das Glas gewinnt.',
 susihandy:()=>handy()
});
/* Susis Handy: in jedem Kapitel für etwas anderes gut */
async function handy(){const f=F(),n=nr();
 if(n==3){if(!f.ausrede)return D(`ich: Keine Nachrichten. Nur Ingo, der fragt, ob ich auch hier bin. Er sitzt neben mir.`);if(f.schl)return D(`ich: Er antwortet mir gerade. Er schreibt seit vier Minuten an "Hi".`);
  await D(`ich: Unbekannte Nummer einstellen. An Ingo. Was schreibe ich?`);const a=await choose([['"Ihr Auto brennt."',0],['"Hier ist Mutti."',1],['"Hi, na wie geht\'s?"',2]]);sfx('ring');
  if(a==0)return D(`ingo: Oh, mein Auto brennt. Dann ist es wenigstens warm, wenn wir losfahren.`);if(a==1)return D(`ingo: Mutti schreibt! Der antworte ich morgen. Mit einer Hand.`);
  await D(`ingo: Eine FRAU! Eine Frau schreibt MIR! Und sie fängt genauso an wie ICH!
    ingo: Das ist SCHICKSAL! Beide Hände! Ich brauche BEIDE HÄNDE!`);sfx('ding');f.schl=1;redraw();return D(`ich: *klimper* Und da fällt der Schlüssel.
    gumo: Das war das Gemeinste und Schönste, was ich je gesehen habe.`)}
 return HANDY[n]?HANDY[n]():D(`ich: Kein Empfang. Und keine Kraft.`)}
const HANDY={};
/* Der Schlüssel am Boden der Kammer */
{const alt=DEKO.kammer;DEKO.kammer=S=>[...alt(S),...(S.f.schl==1?[{y:370,s:`<circle cx="712" cy="362" r="6" fill="none" stroke="#e8ecf4" stroke-width="3"/>`+P('M718 364l20 5M732 368l-2 6','none','stroke="#e8ecf4" stroke-width="4"')+R(700,364,9,10,'#2c4fa3',O)}]:[])]}

TIPPS[1]=(f,h)=>{if(f.los)return ['In die Schrumpelkammer fahren',h('autoschl')?'Ab durch die Wohnungstür.':'Der Schlüssel liegt an einem kalten Ort neben der Leberwurst. Öffne den Kühlschrank.'];
 if(!f.pw)return ['Susis Computer entsperren','Das Trikot an der Wand verrät die Rückennummer: Nimm das Passwort "Bier8".'];
 if(!f.c1)return ['Eine Frau anschreiben','Benutze den Computer.'];
 if(f.h==1)return ['Die Taste H reparieren',h('tastet')?'Benutze die getapte Taste mit dem Computer.':h('taste')?(h('tape')?'Benutze das Tape mit der Taste H.':f.tapeok?'Susis Tape ist in Susis Sporttasche.':'Zeig Susi die Taste H.'):f.tobiauf?'Schau in die Sofaritze.':h('bierauf')?'Gib Tobi das offene Bier, dann steht er auf.':h('bierzu')?'Der Henkel vom Pokal öffnet Flaschen.':'Tobi sitzt auf der Taste. Er steht nur für ein Bier auf. Schau in den Kühlschrank.'];
 if(f.foto==1)return ['Ein Foto für Nicole machen',f.kappe?(f.lampe?'Benutze den Computer.':'Mach die Stehlampe an.'):h('kappe')?'Setz die Kappe auf: Kappe antippen, dann Ingo antippen.':'Die Wasserballkappe ist in Ingos Sporttasche.'];
 return ['Die nächste Frau anschreiben','Benutze den Computer.']};
TIPPS[2]=(f,h)=>{if(!f.an)return ['Losfahren','Benutze das Zündschloss.'];
 if(f.stopp==2)return ['Durchgängig hupen',f.hup?'Klemm den Eiskratzer in die Hupe.':'Benutze die Hupe.'];
 if(f.fenster)return ['Dem Pärchen die Meinung sagen','Rede mit dem Pärchen. Das Wort "Lümmel" sollte vorkommen.'];
 return ['Das Fenster öffnen',h('kurbel')?'Benutze die Kurbel mit dem Seitenfenster.':h('kassette')?'Gib Tobi die Kassette. Er hat die Kurbel.':h('eiskratzer')?'Hol mit dem Eiskratzer die Kassette aus dem Radio.':f.knie?'Öffne das Handschuhfach.':f.becher?'Rede mit Susi: Sein Bier passt jetzt in den Becherhalter.':'Tobi gibt die Kurbel erst her, wenn die Musik aus ist. Im Handschuhfach liegt Werkzeug, aber Susis Knie sind davor. Mach den Becherhalter leer.']};
TIPPS[3]=(f,h)=>{if(!f.fass)return ['Das Fass anschließen',f.musik?'Rede mit Ingo, sein Lied läuft.':f.klemmt?'Die Jukebox braucht einen Klaps. Benutze sie noch mal.':h('euro')?'Benutze den Euro mit der Jukebox.':!f.wettok?'Ingo hebt nur mit Musik. Die Jukebox kostet einen Euro. Rede mit Tobi.':h('deckel')?'Wirf den Bierdeckel auf die Dartscheibe.':'Nimm einen Bierdeckel vom Tresen.'];
 if(!f.idee)return ['Viel Bier trinken','Benutze das Bier. Mehrmals.'];if(!f.ausrede)return ['Tobi zum Mitkommen überreden','Rede mit Tobi.'];
 return ['Ingos Schlüssel an Tobi geben',h('autoschl')?'Gib Tobi den Autoschlüssel.':f.schl==1?'Der Schlüssel liegt vor Ingo auf dem Boden.':'Ingo öffnet die Faust nur zum Tippen. Benutze Susis Handy mit Susi selbst und schreib ihm seinen eigenen Spruch.']};
TIPPS[4]=(f,h)=>{const n=f.leg||0,z='Steig in die Bahn ein.';
 if(n==0)return ['Fahrkarte und Wegbier besorgen',!h('fahrkarte')?'Benutze den Fünfer mit dem Automaten. Die Gruppenkarte ist die richtige.':f.b?z:'Gib Rosi das Wechselgeld.'];
 if(n==1)return ['Zurück in die Stadt',!f.b?(h('leersauber')?'Benutze die sauberen Flaschen mit dem Bier-o-Mat.':'Der Automat will saubere Flaschen. Spül sie im Trinkbrunnen.'):f.uhr?z:!f.uhrw?'Der Fahrer wartet auf Mitternacht. Benutze die Bahnhofsuhr.':f.leiter?'Benutze die Bahnhofsuhr noch einmal.':'Bitte Ingo um eine Räuberleiter.'];
 if(n==2)return ['Den Weg zum Steintor finden',!f.b?(h('blau')?'Gib Jenny den blauen Fetzen.':'Die Braut braucht etwas Blaues. Das Plakat ist sehr blau.'):f.info?z:'Frag die Info-Säule nach dem Steintor.'];
 if(n==3)return ['Umsteigen',!f.klaus?(h('plektrum')?'Gib Klaus das Plektrum.':'Klaus braucht ein Plektrum. Benutze den alten Bierdeckel mit Susi selbst.'):!f.b?'Öffne die Kühlbox.':f.gleisw?z:'Schau dir die Treppe an und wähle Gleis C. C wie Centrum.'];
 return ['Bier in Hinterhausen finden',f.b?z:h('blinker')?'Gib Horst den Köder.':'Horst braucht etwas Glänzendes an einer Schnur. Benutze den Kronkorken mit der Gitarrensaite.']};
TIPPS[5]=(f,h,S)=>{if(S.scene=='gasse')return ['An Bernd vorbeikommen',f.losung?'Das Losungswort ist "Rock \'n\' Rolf".':'Das Losungswort weiß Günni am Steintor. Gib ihm Wasser.'];
 if(!f.chantal)return ['Den Weg zur Sansibar herausfinden',h('pommes')?'Gib Chantal die Pommes.':h('gurkenauf')?'Bring Detlef das offene Gurkenglas.':h('gurkenglas')?'Gib Ingo das Gurkenglas.':f.chat1?'Chantal will Pommes. Rede mit Detlef im Imbiss.':'Rede mit Chantal.'];
 if(!f.losung)return ['Das Losungswort herausfinden',h('wasserfl')?'Gib Günni das Wasser.':'Günni muss nüchtern werden. Füll die leere Flasche am Hydranten.'];
 if(!f.teddyda)return ['An Kralle vorbeikommen',h('teddy')?'Gib Kralle seinen Teddy.':'Der Teddy sitzt auf dem Dach der Haltestelle. Nimm ihn.'];return ['Zur Sansibar gehen','Geh rechts in die Gasse.']};
