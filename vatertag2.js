/* WELT 2: Vatertag. Kapitel 6 bis 10 und die Anmeldung der Welt. */

/* ================= 6. FÜNFMAL MIT ALLEM ================= */
const WUNSCH=[['"Für den Hunger"','Cocktailsoße',`ingo: Der ERSTE ist für den HUNGER. Der muss freundlich sein. Rosa. Cocktailsoße.`],
 ['"Für den Durst"','Scharfe Soße',`ingo: Der ZWEITE ist für den DURST. Der muss brennen! Sonst habe ich ja keinen Durst. Also SCHARF.`],
 ['"Für den Sport"','Kräutersoße',`ingo: Der DRITTE ist für den SPORT. Kräuter! Das ist praktisch Salat. Und Salat ist praktisch Training.`],
 ['"Für die Liebe"','Ganz ohne Soße',`ingo: Der VIERTE ist für die LIEBE. Falls ich heute noch jemanden treffe. Der darf nicht kleckern. Also OHNE Soße.`],
 ['"Für danach"','Knoblauchsoße',`ingo: Und der FÜNFTE ist für DANACH. Wenn ich meine Ruhe will. KNOBLAUCH. Viel. Dann setzt sich keiner mehr neben mich.`]];
RAUM2.baer={musik:11,walk:[70,900,352,392],cast:S=>[{id:'cem',x:340,y:348,dir:1},{id:'ingo',x:400,y:352,dir:-1},{id:'jens',x:640,y:352,dir:1},...(S.f.bestellt?[{id:'schlips',x:140,y:352,dir:1}]:[])],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`jens: Der Schwarze Bär! Und darunter der beste Döner der Stadt!
   ich: Und von den anderen keine Spur.
   ingo: Die holen wir ein. Nach EINEM Döner.
   cem: Guten Tag, die Herren! Ganz in Weiß! Kommt ihr vom Tennis?
   ingo: Wir sind die drei Weißen.
   cem: Und was darf es sein?
   ingo: Fünf Döner.
   ich: Wir sind nur zu dritt.
   ingo: Ja? Wollt ihr auch welche?
   cem: Fünf gleiche?
   ingo: Cem. Sehe ich aus wie ein Mann, der fünf GLEICHE Döner isst? Jeder hat eine AUFGABE.
   jens: Susi, das dauert. Hast du noch eine für mich?
   ich: Nummer neun. Und stell dich da rüber zum Bären.`);feuer();await D(`cem: Hier raucht nur das Fleisch, Freunde.
   jens: Ich stehe ja schon beim Bären. Den stört das nicht.`)},
 hs:[
  {id:'spiess',n:'Dönerspieß',r:[238,146,50,90],at:[300,366],dir:-1,d:'look',look:'Er dreht sich. Ingo dreht sich innerlich mit.',take:'Ingo hat auch schon gefragt, was der ganze Spieß kostet.'},
  {id:'kuehl',n:'Kühlschrank',r:[548,138,92,160],at:[590,372],d:'open',look:'Ayran und Limo. Kein Bier. Ich habe zweimal geschaut. Ingo fünfmal.',...alle(async()=>{const f=F();if(f.ayran)return D(`ich: Ein Ayran reicht. Ich will Jens retten, nicht ertränken.`);f.ayran=1;sfx('plopp');give('ayran');redraw();await D(`ich: Ein kalter Ayran. Cem, schreibst du den mit auf?
    cem: Der Zettel ist schon so lang, da merkt man das nicht mehr.`)})},
  {id:'statue',n:'Der Schwarze Bär',r:[744,140,112,194],at:[760,374],dir:1,d:'look',look:S=>S.f.krone?'Der Bär. Jetzt ohne Krone. Er trägt es mit Fassung.':'Der Schwarze Bär. Jemand hat ihm eine Krone aus ALUFOLIE gebastelt. Viel Alufolie. Die sitzt ganz schön hoch.',...alle(()=>F().krone?D(`ich: Der Bär hat genug gegeben.`):D(`ich: Da komme ich nicht ran. Die Krone ist auf drei Metern. Ich bräuchte einen Kletterer.
    ich: Ingo geht nicht weg vom Spieß. Aber Jens ... Jens hat gerade viel Platz im Bauch. Der müsste leicht sein.`)),talk:'Na, Bär? Auch schon so lange hier?'},
  {id:'strasse',n:'Weiter zur Ihme',r:[886,180,64,170],at:[880,372],dir:1,d:'use',exit:1,look:'Da geht es weiter. Irgendwo da hinten sind die anderen. Und unser Bier.',use:()=>D(`ich: Ohne Ingo? Ohne fünf Döner? Ich kenne Männer, die für weniger geweint haben.`)},
  {a:'cem',at:[330,366],d:'talk',look:'Cem. Zwei Messer, ein Lächeln, null Eile.',talk:()=>RAUM2.baer.cem(),items:{ayran:()=>D(`cem: Den habe ich dir gerade verkauft.`),folie:()=>RAUM2.baer.fertig()}},
  {a:'ingo',at:[456,374],dir:-1,d:'talk',look:'Ingo steht am Tresen wie ein Kind vor dem Aquarium. Nur dass er die Fische essen will.',talk:()=>RAUM2.baer.wunsch(),items:{ayran:()=>D(`ingo: Das ist Milch. Ich bin doch kein Kalb.`),folie:()=>D(`ingo: Kann man das essen?`)}},
  {a:'jens',at:[590,378],dir:1,d:'talk',look:'Jens. Blass unter der Mütze. Aber glücklich.',talk:()=>D(F().krone?`jens: Ich war oben! Ich habe die IHME gesehen! Und einen Mann, der seine Hecke anschreit!`:`jens: Mir geht es super. Ich bin nur leer. Komplett leer. Mir fehlt etwas Kaltes, Weißes, das den Magen streichelt.`),items:{ayran:async()=>{const f=F();drop('ayran');f.jfit=1;sfx('schluck');await D(`jens: *gluck gluck gluck* ... Ahhhh. Jetzt bin ich innen und außen weiß.
     ich: Kannst du klettern?
     jens: Nach einem Ayran kann ich ALLES.`);if(!f.fehlt)return D(`ich: Gut zu wissen. Falls wir mal etwas von ganz oben brauchen.`);return RAUM2.baer.klettern()}}},
  {a:'schlips',at:[200,376],dir:-1,d:'talk',look:'Ein Mann mit Krawatte. Er hatte Mittagspause. Hatte.',talk:()=>D(`schlips: Ich stehe hier seit vierzig Minuten. Ich will EINEN Döner. EINEN.
     ich: Es tut mir leid. Er braucht fünf.
     schlips: Meine Pause ist vorbei. Meine Kollegen denken, ich habe gekündigt.`)}
 ],
 async wunsch(){const f=F();if(f.bestellt)return D(`ingo: Sind sie fertig? Sind sie JETZT fertig? Und jetzt?`);for(;;){const a=await choose([...WUNSCH.map((w,i)=>['Nummer '+(i+1)+' noch mal, bitte.',i]),['Alles klar.',9]]);if(a==9)return D(`ich: Ich glaube, ich habe es. Ich brauche nur kurz einen Stift. Und eine Ausbildung.`);f.gehoert=1;await D(WUNSCH[a][2])}},
 async cem(){const f=F();if(f.fehlt)return f.krone?RAUM2.baer.fertig():D(`cem: Fünf Döner, und keine Alufolie mehr. So kann ich sie nicht rausgeben. Das wäre fahrlässig.`);
  if(!f.gehoert)return D(`cem: Welche Soßen sollen es denn sein?
    ich: Das weiß nur Ingo. Ich frage ihn lieber einzeln.`);
  await D(`cem: Also. Ich schreibe mit. Von eins bis fünf. Aber wenn eine Soße falsch ist, fangen wir von vorne an. Mein Block hat kein Radiergummi.`);
  let ok=1;for(let i=0;i<5;i++){const a=await choose([['Kräutersoße',0],['Knoblauchsoße',1],['Scharfe Soße',2],['Cocktailsoße',3],['Ganz ohne Soße',4]]);if(['Kräutersoße','Knoblauchsoße','Scharfe Soße','Cocktailsoße','Ganz ohne Soße'][a]!==WUNSCH[i][1])ok=0;sfx('klopf2');if(i<4)await D([`cem: Nummer eins, notiert. Und der zweite?`,`cem: Nummer zwei. Und der dritte?`,`cem: Nummer drei. Meine Hand wird müde. Und der vierte?`,`cem: Nummer vier. Und der fünfte? Bitte sag, dass es der letzte ist.`][i])}
  if(!ok)return D(`ingo: STOPP! FALSCH! Da stimmt eine Soße nicht! Das ist ein ganz anderer Döner! Der hat eine andere AUFGABE!
    cem: Also von vorne.
    ich: Cem, es tut mir so leid.`);
  f.bestellt=1;sfx('kasse');await D(`ingo: PERFEKT. Jeder einzelne. Ich bin gerührt.
    cem: Fünf Döner. Das dauert ein bisschen.`);await card(0,'Vierzig Minuten später');put('schlips',60,366,1);await walk('schlips',140,352);f.fehlt=1;await D(`cem: So! Fünf Döner! Nur noch einpacken und ... oh.
    cem: Die Alufolie ist alle.
    ingo: NEIN.
    cem: Ohne Folie kann ich sie nicht mitgeben. Da fällt ja alles raus.
    ich: Woher bekommen wir jetzt Alufolie? Am Feiertag?`);if(f.jfit)return D(`jens: Also ich könnte ja mal auf den Bären klettern.
    ich: Gleich. Sag mir einfach Bescheid. Oder ich dir.`)},
 async klettern(){const f=F();await D(`ich: Da oben. Die Krone vom Bären. Die ist aus Alufolie.
    jens: Ich soll einem BÄREN die Krone klauen?
    ich: Für Ingo.
    jens: Für Ingo.`);await walk('jens',740,344);Spiel.klasse('jens','geht',1);for(let i=1;i<7;i++){put('jens',740+i*6,344-i*22,1);await wait(160)}Spiel.klasse('jens','geht',0);f.krone=1;redraw();sfx('quietsch');await D(`jens: HAB SIE! Entschuldigung, Majestät! Und Entschuldigung für die Asche!`);put('jens',740,346,-1);sfx('stempel');give('folie');await walk('jens',640,352);await D(`jens: Und dabei habe ich gar nichts verschüttet. Es war ja nichts mehr drin.`)},
 async fertig(){const f=F();if(!has('folie'))return;drop('folie');sfx('treffer');await D(`cem: Eine Krone? Aus Alufolie? Die reicht genau für fünf!
   cem: So. Hunger, Durst, Sport, Liebe, Danach. Guten Appetit!`);f.mampf=1;Spiel.neu('ingo');for(let i=0;i<4;i++){sfx('mampf');Spiel.wackel('ingo');await wait(450)}f.mampf=0;Spiel.neu('ingo');await D(`ingo: Der Hunger war gut. Der Durst war gut. Der Sport war anstrengend. Und die Liebe ... war trocken.
   ich: Das waren vier. In zwei Minuten. Und Nummer fünf?
   ingo: Den hebe ich auf. Trag du ihn. Ich traue mir nicht.
   schlips: Könnte ich jetzt BITTE ...
   cem: Tut mir leid. Das Fleisch ist alle.
   schlips: ...
   jens: Wir gehen jetzt besser. Schnell.`);return ch(7)}
};
/* Jens klettert auch, wenn er den Ayran schon vorher getrunken hat */
{const j=RAUM2.baer.hs.find(h=>h.a==='jens'),alt=j.talk;j.talk=()=>F().jfit&&F().fehlt&&!F().krone?RAUM2.baer.klettern():alt()}
TIPPS2[6]=(f,h)=>!f.bestellt?['Ingos fünf Döner bestellen',!f.gehoert?'Frag Ingo nach jedem einzelnen Döner.':'Rede mit Cem. Die Reihenfolge: Cocktail, scharf, Kräuter, ohne Soße, Knoblauch.']:['Alufolie für die Döner besorgen',h('folie')?'Gib Cem die Krone.':f.jfit?'Rede mit Jens. Er klettert auf den Bären.':h('ayran')?'Gib Jens den Ayran.':'Der Bär trägt eine Krone aus Alufolie. Jens könnte klettern, aber er braucht erst einen Ayran aus dem Kühlschrank.'];

/* ================= 7. KIOSK, KIOSK, KIOSK ================= */
RAUM2.limmer={musik:11,walk:[60,900,346,392],cast:S=>{const f=S.f;return [{id:'ayse',x:118,y:348,dir:1},{id:'manni',x:322,y:348,dir:1},{id:'olga',x:526,y:348,dir:1},{id:'susi',x:620,y:362,dir:-1},{id:'ingo',x:f.frei?560:770,y:f.frei?374:362,dir:f.frei?-1:1},{id:'fahrer',x:880,y:350,dir:-1}]},
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`susi: Das ist die Limmerstraße. Der Garten liegt am Fluss. Der Fluss ist DA. Und wir sind HIER.
   ich: Das ist kein Umweg. Das ist ein Versorgungsweg. Alle zwei Häuser ein Kiosk!
   susi: Der Wagen ist weg, und wir haben seit dem Maschsee nichts getrunken.
   ich: Genau. Drei Mann, drei Bier. Das kann ja nicht so schwer sein.
   bahn7: *BIMMEL BIMMEL*
   ingo: NEIN! MIT DIR REDE ICH NICHT MEHR!
   fahrer: Junger Mann, gehen Sie bitte von den Schienen!
   ingo: Letztes Mal hast du mich nach RÜBENFELD gefahren! Um MITTERNACHT! Ich steige NIE WIEDER ein!
   fahrer: Sie sollen ja gar nicht einsteigen. Sie sollen WEGGEHEN.
   ich: Das kann dauern. Susi, hast du mal eine?
   susi: Jens. Du stehst vor DREI Kiosken. Jeder davon verkauft Zigaretten.
   ich: Dann wäre ich ja Raucher.
   susi: Nummer elf.`);feuer()},
 hs:[
  {id:'bahn',n:'Stadtbahn',r:[676,92,226,110],at:[800,384],d:'look',look:S=>S.f.frei?'Die Zehn. Sie ist weg, sobald der Fahrer seinen Atem wiedergefunden hat.':'Die Linie 10. Dahinter stehen schon die Neun, die Elf und ein Postauto.',use:'Einsteigen? Ingo würde mir das nie verzeihen. Er hat eine schlimme Geschichte mit Bahnen.'},
  {id:'weg',n:'Zurück zur Ihme',r:[4,180,38,170],at:[80,372],dir:-1,d:'use',exit:1,look:'Da geht es zurück zum Fluss. Mit Bier wäre es ein schöner Weg.',use:()=>RAUM2.limmer.weg()},
  {a:'ayse',at:[130,360],d:'talk',look:'Kiosk-Ayse. Sie sieht jeden Wunsch, bevor man ihn sagt. Und dann sagt sie Nein.',talk:()=>RAUM2.limmer.ayse(),items:{fuenfzig:()=>D(`ayse: Fünfzig? Sehe ich aus wie eine Bank? Drei Euro. In Münzen. Passend.`),vierzig:()=>D(`ayse: Papier. Schon wieder Papier. Ich brauche Münzen!`),schneekugel:()=>D(`ayse: Schön. Ich habe davon vier. Die Leute versuchen damit zu bezahlen.`),muenz7:async()=>{const f=F();drop('muenz7');f.b2=1;sfx('kasse');give('bier7b');await D(`ayse: Drei Münzen! Passend! Du bist heute der Erste, der mich versteht!
     ayse: Hier, mein letztes Bier. Es ist eiskalt.`)}}},
  {a:'manni',at:[310,360],d:'talk',look:'Kiosk-Manni. Er sitzt zwischen Zeitschriften von 2004 und hofft auf ein Wunder.',talk:()=>RAUM2.limmer.manni(),items:{fuenfzig:()=>RAUM2.limmer.tausch(),vierzig:()=>D(`manni: Noch etwas? Ich hätte da noch einen Kalender von 2016. Die Wochentage stimmen alle elf Jahre.`),schneekugel:()=>D(`manni: Nein, nein. Gekauft ist gekauft. Die kommt mir nicht wieder ins Haus.`)}},
  {a:'olga',at:[500,360],d:'talk',look:'Kiosk-Olga. Frisur: hoch. Laune: auch. Hinter ihr steht ein ganzes Regal voller Schneekugeln.',talk:()=>RAUM2.limmer.olga(),items:{schneekugel:async()=>{const f=F();drop('schneekugel');f.b1=1;sfx('kasse');await D(`olga: HANNOVER! Im Schnee! Das ist die EINZIGE, die mir fehlt!
     olga: Paris habe ich. Rom habe ich. Delmenhorst habe ich DOPPELT. Aber Hannover!
     olga: Nimm! Nimm mein letztes Bier! Und drei Euro aus der Trinkgelddose!`);give('bier7a');give('muenz7')},fuenfzig:()=>D(`olga: Schätzchen, das kann ich nicht wechseln. Ich habe mein ganzes Geld in Schneekugeln angelegt.`),vierzig:()=>D(`olga: Ich will kein Geld. Ich will SCHNEE.`)}},
  {a:'fahrer',at:[846,376],dir:1,d:'talk',look:'Fahrer Uwe! Den kennen wir doch! Der hat bei der Arbeit geschlafen. Jetzt ist er sehr wach.',talk:()=>RAUM2.limmer.uwe(),items:{bier7a:()=>D(`fahrer: Ich bin im Dienst! ... Gib es lieber DEM da. Dann geht er vielleicht weg.`),bier7b:()=>D(`fahrer: Ich bin im Dienst! ... Gib es lieber DEM da. Dann geht er vielleicht weg.`)}},
  {a:'ingo',at:[710,378],dir:1,d:'talk',look:S=>S.f.frei?'Ingo. Auf dem Gehweg. Mit Bier. Die Welt ist wieder in Ordnung.':'Ingo steht auf den Schienen, Arme verschränkt. Gegen eine Bahn. Ich würde auf Ingo wetten.',talk:()=>RAUM2.limmer.ingo(),use:()=>RAUM2.limmer.ingo(),take:'Den bewegt keiner. Die Bahn hat es schon versucht.',items:{bier7a:()=>RAUM2.limmer.locken('bier7a'),bier7b:()=>RAUM2.limmer.locken('bier7b'),vierzig:()=>D(`ingo: Ich bin nicht käuflich! Nicht für Geld!`),schneekugel:()=>D(`ingo: Schnee? Im Sommer? Willst du mich verwirren?`)}},
  {a:'susi',at:[580,380],dir:1,d:'talk',look:'Susi. Er trägt Ingos letzten Döner. Er hält ihn sehr weit von sich weg.',talk:()=>D(F().frei?`susi: Jeder ein Bier, dann gehen wir. So war der Plan.`:`susi: Dir gehört das Portemonnaie, mir gehört der Knoblauchdöner. Ich weiß nicht, wer es besser hat.
     ich: Ich habe nur einen Fünfziger.
     susi: Dann viel Spaß. Ein Kiosk wechselt dir am Feiertag alles. Außer Geld.`),items:{bier7a:()=>D(`susi: Erst Ingo. Sonst überfährt ihn die Bahn. Oder er sie.`),bier7b:()=>D(`susi: Erst Ingo. Sonst überfährt ihn die Bahn. Oder er sie.`)}}
 ],
 async ayse(){const f=F();if(f.b2)return D(`ayse: Alles ausverkauft. Ich habe noch Wasser. Aber ihr seht nicht so aus.`);await D(`ich: Hallo! Ein Bier, bitte!
    ayse: Eins habe ich noch. Drei Euro. Aber nur passend, in Münzen. Mein Wechselgeld ist seit elf Uhr alle.
    ich: Ich habe fünfzig.
    ayse: Dafür gebe ich dir Zigaretten. Drei Schachteln, und der Rest ist für mich.
    ich: Nein danke. Ich rauche nicht.
    ayse: Du hast eine im MUND.
    ich: Die gehört Susi.
    ayse: Und ich habe Feiertag. Wir haben beide Probleme.`)},
 async manni(){const f=F();if(f.kugel7)return D(`manni: Ich habe die Schneekugel VERKAUFT. Nach zwölf Jahren. Ich rufe gleich meine Mutter an.`);await D(`ich: Können Sie einen Fünfziger wechseln?
    manni: Nur, wenn du etwas kaufst.
    ich: Dann ein Bier.
    manni: Bier ist alle. Ich habe Zeitschriften, Haargummis und eine SCHNEEKUGEL.
    manni: Die Schneekugel kostet zehn Euro. Sie steht da seit zwölf Jahren. Sie schaut mich nachts an.`)},
 async tausch(){const f=F();drop('fuenfzig');f.kugel7=1;sfx('kasse');give('schneekugel');give('vierzig');await D(`ich: Einmal die Schneekugel, bitte.
    manni: WIRKLICH? Ist das ein Scherz? Bist du vom Fernsehen?
    manni: Zehn Euro, und vierzig zurück. In Scheinen. Münzen habe ich auch keine.
    ich: Jetzt habe ich weniger Geld, keinen Schluck Bier und Schnee. Läuft.`)},
 async olga(){const f=F();if(f.b1)return D(`olga: Schau, wie es SCHNEIT! Auf den Maschsee! Siehst du das winzige Rathaus?`);await D(`olga: Willkommen im Kiosk Olga, Schätzchen! Ich habe noch genau ein Bier.
    ich: Ich nehme es!
    olga: Das ist unverkäuflich. Das tausche ich nur. Ich sammle nämlich Schneekugeln.
    ich: Was habe ich auch erwartet.`)},
 async uwe(){const f=F();if(f.frei)return D(`fahrer: Sie haben mir den Feiertag gerettet. Grüßen Sie Ihren Freund. Aus der Ferne.`);await D(`fahrer: Ich habe schon elf Minuten Verspätung! Wegen IHM! Er sagt, die Bahn soll sich ENTSCHULDIGEN!
    ich: Kann sie das?
    fahrer: Sie kann nur bimmeln!
    fahrer: Wer den da runterholt, bekommt mein Feierabendbier. Ehrenwort. Ich trinke heute sowieso nur noch Baldrian.`)},
 async ingo(){const f=F();if(f.frei)return D(`ingo: Ich habe GEWONNEN, Jens. Sie hat zuerst geblinkt.`);const a=await choose([['Ingo, komm da runter.',0],['Was hat die Bahn dir getan?',1],['Sie tut dir nichts.',2]]);await D(a==0?`ingo: Nein! Hier stehe ich! Ich kann nicht anders! Und ich habe DURST!`:a==1?`ingo: Sie hat "Steintor" gesagt und "Nordzipfel" gemeint! Viermal! VIERMAL, Jens!`:`ingo: Das hat sie letztes Mal auch gesagt. Ohne Worte. Mit den Türen.`)},
 async locken(k){const f=F();if(f.frei)return D(`ingo: Eins habe ich schon. Gib das Susi. Oder mir. Oder Susi.`);drop(k);f.frei=1;await D(`ich: Ingo. Schau mal. Was habe ich denn hier?
    ingo: Ist das ... kalt?
    ich: Eiskalt. Aber es steht da drüben. Auf dem GEHWEG.
    ingo: ... Das ist ein schmutziger Trick, Jens.`);await walk('ingo',560,374);face('ingo',-1);f.flasche=1;Spiel.neu('ingo');sfx('ring');await D(`bahn7: *BIMMEL BIMMEL BIMMEL!*
    ingo: JA, FAHR DOCH! FAHR DOCH NACH RÜBENFELD!
    fahrer: Danke! DANKE! Hier, mein Feierabendbier! Sie haben es sich verdient!`);give('bier7c');f.b3=1},
 async weg(){const f=F();const n=['bier7a','bier7b','bier7c'].filter(has).length;if(!f.frei)return D(`ich: Ich lasse Ingo nicht auf den Schienen stehen. Die Bahn hat Familie.`);if(n<2)return D(`ich: Drei Mann, drei Bier. Ingo hat eins. Da fehlt noch etwas. Hier gibt es doch überall Kioske.`);
  sfx('prost');await D(`ich: Eins für Susi, eins für mich, und Ingo hat seins schon leer. Abmarsch!
    susi: Und jetzt zurück zum Fluss. Ohne Umwege!
    ingo: Da drüben riecht es nach GRILL.
    susi: ... Ingo. Nein.
    ich: Ingo, warte!`);return ch(8)}
};
TIPPS2[7]=(f,h)=>{const ok=f.frei&&['bier7a','bier7b','bier7c'].filter(h).length>1;return [ok?'Zurück zur Ihme':'Drei Bier besorgen und Ingo von den Schienen holen',ok?'Geh ganz links zurück zum Fluss.':h('fuenfzig')?'Kauf Manni mit dem Fünfziger die Schneekugel ab.':h('schneekugel')?'Gib Olga die Schneekugel.':h('muenz7')?'Gib Ayse die Münzen.':'Lock Ingo mit einem Bier von den Schienen.']};

/* ================= 8. GESCHLOSSENE GESELLSCHAFT ================= */
RAUM2.feier={musik:S=>S.f.drin?13:0,walk:S=>S.f.drin?[150,880,354,392]:[120,170,362,390],cast:S=>{const f=S.f;return [{id:'gisela',x:f.drin?250:262,y:f.drin?342:368,dir:-1},{id:'hdieter',x:f.leer8?620:600,y:348,dir:-1},{id:'werner',x:690,y:356,dir:1},{id:'ingo',x:f.drin?430:76,y:f.drin?364:366,dir:1},{id:'jens',x:f.drin?f.leer8?540:340:40,y:f.drin?372:380,dir:1}]},
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`ingo: GRILL! Und BIER! Und eine DARTSCHEIBE! Jens, kneif mich!
   jens: Da steht "Geschlossene Gesellschaft".
   ingo: Die Tür war offen. Also ist die Gesellschaft auch offen.
   gisela: Halt! Das ist eine private Feier! Wer seid ihr drei denn?`)},
 hs:[
  {id:'schild',n:'Schild an der Tür',if:S=>!S.f.drin,r:[24,188,82,62],at:[140,372],dir:-1,d:'look',look:['"Geschlossene Gesellschaft. Heinz-Dieter wird 60."','Darunter klebt ein Zettel: "Das Grillpersonal kommt um vier. Weiße Kleidung. Bitte reinlassen!"','Weiße Kleidung. Ich schaue an mir runter. Ich schaue an Jens runter. Interessant.']},
  {id:'raus',n:'Ausgang',if:S=>!!S.f.drin,r:[20,80,104,106],at:[160,372],dir:-1,d:'use',exit:1,look:'Der Ausgang. Gut zu wissen, wo er ist. Mit Ingo immer.',use:()=>D(`ich: Jetzt gehen? Es gibt Bier, und hinten hängt ein Dartautomat. Ich bin doch kein Mönch.`)},
  {id:'buffet',n:'Buffet',if:S=>!!S.f.drin,r:[300,234,262,40],at:[400,376],d:'look',look:S=>S.f.leer8?'Fünf leere Teller. Er hat auch die Petersilie gegessen. Und ich glaube, eine Serviette.':'Ein Buffet.',use:'Da ist nichts mehr. Nicht mal Krümel. Es ist, als wäre hier nie ein Buffet gewesen.',take:'Nichts mehr da. Ich hätte auch gern etwas gehabt.'},
  {id:'girlande',n:'Banner',if:S=>!!S.f.drin,r:[330,90,290,46],at:[470,372],d:'look',look:'"60 Jahre Heinz-Dieter". Und Ingo hat in zwei Minuten sein Geburtstagsessen verschluckt.'},
  {id:'automat',n:'Dartautomat',if:S=>!!S.f.drin,r:[722,122,98,206],at:[690,380],dir:1,d:'use',look:S=>S.f.rest===0?'Mein Name steht jetzt auf Platz eins. "SUSI". Darunter: "HEINZ-D", "HEINZ-D" und "HEINZ-D".':'Ein Dartautomat. Ein älteres Modell. Er blinkt und hofft auf sanfte Hände.',use:()=>RAUM2.feier.dart(),items:{pfeile8:()=>RAUM2.feier.dart(),doener8:'Der Automat nimmt keine Zwiebeln.'}},
  {a:'gisela',at:S=>S.f.drin?[310,378]:[166,376],dir:S=>S.f.drin?-1:1,d:'talk',look:'Tante Gisela. Sie hat heute das Kommando. Und vermutlich auch sonst immer.',talk:()=>RAUM2.feier.gisela(),items:{doener8:()=>D(`gisela: Was ist DAS? Das riecht ja bis nach Hildesheim! ... Das wäre etwas für Heinz-Dieter.`)}},
  {a:'hdieter',if:S=>!!S.f.drin,at:[570,382],dir:1,d:'talk',look:'Heinz-Dieter, das Geburtstagskind. Partyhut schief, Magen leer.',talk:()=>RAUM2.feier.hd(),items:{doener8:async()=>{const f=F();drop('doener8');f.geschenk=1;sfx('treffer');await D(`ich: Alles Gute zum Sechzigsten! Wir haben auch ein Geschenk. Es ist noch warm.
     hdieter: Ist das ... ein DÖNER? Mit KNOBLAUCH?
     gisela: Heinz-Dieter, du darfst keinen Knoblauch. Da setzt sich keiner mehr neben dich.
     hdieter: GENAU, Gisela. GENAU.
     hdieter: Das ist das schönste Geschenk des Tages. Hier, Junge. Meine eigenen Dartpfeile. Spielt!`);give('pfeile8')}}},
  {a:'werner',if:S=>!!S.f.drin,at:[640,384],dir:1,d:'talk',look:'Onkel Werner. Er bewacht einen Kasten Bier und den Ruf seiner Familie.',talk:()=>RAUM2.feier.werner()},
  {a:'ingo',if:S=>!!S.f.drin,at:S=>S.f.leer8?[490,384]:[480,384],dir:-1,d:'talk',look:S=>S.f.leer8?'Ingo. Er hat alles aufgegessen. Und jetzt schaut er sich um und sucht das Essen.':'Ingo.',talk:()=>RAUM2.feier.ingo(),items:{pfeile8:()=>RAUM2.feier.wurf(),doener8:()=>D(`ich: Wenn ich ihm den gebe, ist er weg. Der Döner. Und dann steht nichts mehr zwischen uns und der wütenden Familie.`)}},
  {a:'jens',if:S=>!!S.f.drin,at:[596,386],dir:-1,d:'talk',look:'Jens schaut auf die leeren Teller. Er hatte so viel Platz geschaffen.',talk:()=>D(F().rest===0?`jens: Checkout! Das war Weltklasse! Und jetzt schnell weg, bevor Ingo auch werfen will.`:`jens: Ich hätte auch gern eine Wurst gehabt. Nur EINE. Ich habe extra Platz gemacht.
     ich: Ich weiß, Jens. Ich war dabei.
     jens: Dann spielen wir eben Dart. Man braucht ja Hobbys. Hast du noch eine für mich?
     ich: Nummer dreizehn. Aber nicht hier drinnen.
     jens: Ich halte sie nur fest. Das beruhigt.`)}
 ],
 async gisela(){const f=F();if(f.drin)return D(`gisela: Ihr seid das schlechteste Grillpersonal, das ich je gesehen habe. Der Dicke hat ALLES gegessen!
    ich: Er nennt das Qualitätskontrolle.`);
  for(;;){const a=await choose([['Wir sind Verwandte.',0],['Wir sind das Grillpersonal.',1],['Wir sind die drei Weißen.',2],['Ist das hier die Ihme?',3]]);if(a==1)break;
   if(a==3)return D(`gisela: Die Ihme ist da draußen. Und da könnt ihr auch gleich wieder hin.`);await D(a==0?`gisela: Von welcher Seite?
     ingo: Von draußen.
     gisela: RAUS.`:`gisela: Die drei WAS? Ist das eine Band?
     jens: Noch nicht.
     gisela: Vielleicht hilft euch das Schild an der Tür weiter. Da steht, wen ich reinlasse.`)}
  f.drin=1;f.i1=2;sfx('ding');await D(`gisela: Endlich! Ganz in Weiß, wie bestellt! Ihr seid zu FRÜH! So etwas habe ich ja noch nie erlebt!
    gisela: Rein mit euch! Der Grill ist schon fertig, ihr müsst nur noch verteilen!
    ingo: VERTEILEN. Ja. Das kann ich.`);walk('gisela',250,342);walk('jens',340,372);Spiel.musik(13);await walk('ingo',430,364);redraw();f.mampf=1;Spiel.neu('ingo');for(let i=0;i<5;i++){sfx('mampf');Spiel.wackel('ingo');await wait(420)}f.leer8=1;f.mampf=0;Spiel.neu('ingo');redraw();await D(`hdieter: Entschuldigung, könnte ich auch ein Würstch... oh.
    werner: Wo ist das STEAK?
    gisela: Wo ist der NUDELSALAT?!
    ich: Ingo! Hast du ALLES gegessen?
    ingo: Ich habe es verteilt. In mir.
    jens: Ich hätte auch gern etwas gehabt.
    werner: Die Stimmung ist im Eimer. Und der Eimer war der Kartoffelsalat. Der ist AUCH weg.`);await walk('jens',540,372)},
 async hd(){const f=F();if(f.geschenk)return D(`hdieter: Knoblauch! Endlich RUHE! Das ist der beste Geburtstag seit dem vierzigsten!`);await D(`hdieter: Sechzig wird man nur einmal. Und ich habe nicht mal eine Wurst bekommen.
    ich: Das tut uns sehr leid. Dürfen wir trotzdem Dart spielen?
    hdieter: Mit meinen Pfeilen? Nur wer mir etwas schenkt. Am liebsten etwas Warmes. Mit Fleisch.`)},
 async werner(){const f=F();if(f.rest===0)return D(`werner: Zweiundvierzig Jahre ungeschlagen. Und dann kommt ein Mann namens SUSI.`);await D(`werner: Dart? Gegen MICH? Ich stelle dir den Automaten ein. Einundachtzig Rest. Drei Pfeile. Der letzte muss ein DOPPELFELD sein.
    ich: Und was bekomme ich, wenn ich es schaffe?
    werner: Sechs Bier und meinen Respekt.
    ich: Und wenn nicht?
    werner: Dann wirfst du noch mal. Wir haben ja nichts zu ESSEN.`);f.wette8=1},
 async dart(){const f=F();if(f.kaputt)return;if(f.rest===0)return D(`ich: Ich höre auf dem Höhepunkt auf. Man muss wissen, wann man gewonnen hat.`);if(!has('pfeile8'))return D(`ich: Keine Pfeile. Die eigenen Pfeile hat Heinz-Dieter in der Tasche. Der trennt sich nicht so leicht.`);if(!f.wette8)return RAUM2.feier.werner();
  const X=[['Dreifach 20 (60 Punkte)',60],['Dreifach 19 (57 Punkte)',57],['Einfach 20 (20 Punkte)',20],['Einfach 1 (1 Punkt)',1],['Doppel 12 (24 Punkte)',24,1],['Doppel 10 (20 Punkte)',20,1]];
  f.rest=81;redraw();for(let i=0;i<3;i++){const a=await choose(X.map((x,n)=>[x[0],n]));sfx('klopf2');Spiel.wackel('susi');const neu=f.rest-X[a][1];await wait(350);
   if(neu<0||neu===1||(neu===0&&!X[a][2])){f.rest=81;redraw();sfx('alarm');return D(neu===0?`automat: KEIN DOPPEL. ÜBERWORFEN.
      werner: Der letzte muss ein DOPPELFELD sein! Noch mal von einundachtzig!`:`automat: ÜBERWORFEN.
      werner: Zu viel! Oder genau einer zu wenig! Noch mal von einundachtzig!`)}
   f.rest=neu;redraw();if(!neu)break;if(i<2)await D(i?`jens: Ganz ruhig. Der letzte. Ein Doppel!`:`jens: Der saß! Weiter rechnen!`)}
  if(f.rest){f.rest=81;redraw();sfx('alarm');return D(`werner: Drei Pfeile weg, und es ist noch etwas übrig. Kopfrechnen ist nicht jedermanns Sache. Noch mal!
    jens: Was wäre, wenn du mit ganz vielen Punkten anfängst? Und mit einem Doppel aufhörst?`)}
  sfx('treffer');await D(`automat: NULL! GEWONNEN!
    jens: SUSI! SUUUUSI!
    werner: Einundachtzig! Mit drei Pfeilen! Das hat hier noch KEINER ...
    werner: Hier. Sechs Bier. Ich gehe kurz raus. Ich habe etwas im Auge.
    ingo: Moment. MOMENT MAL. Hier gibt es ja gar nichts mehr zu ESSEN!
    ich: Ingo. Das warst DU.
    ingo: Das ist eine FRECHHEIT! Was ist das denn für eine FEIER?!
    jens: Gib ihm besser etwas zu tun. Sonst isst er den Tisch.`)},
 async ingo(){const f=F();if(f.rest===0)return RAUM2.feier.wurf();return D(`ingo: Nette Leute. Wann gibt es hier eigentlich Essen?
    ich: Ingo, du hast gerade ...
    ingo: Das war doch nur die VORSPEISE.`)},
 async wurf(){const f=F();if(f.rest!==0)return D(`ich: Erst werfe ich. Wenn Ingo anfängt, ist der Abend vorbei. Oder der Automat.`);drop('pfeile8');await D(`ich: Hier, Ingo. Wirf auch mal. Das beruhigt.
    ingo: Ich bin nicht aufgeregt! Ich bin HUNGRIG! Das ist SCHLIMMER!`);await walk('ingo',600,372);face('ingo',1);await D(`ingo: Kein Steak!
    ingo: Kein Nudelsalat!
    ingo: KEIN! EINZIGES! WÜRSTCHEN!`);Spiel.wackel('ingo');sfx('krach');f.kaputt=1;redraw();Spiel.wackel('werner');await wait(900);await D(`automat: BZZZT ... DOPPEL ... AUTSCH ... *pffff*
    ich: Er ist UMGEFALLEN. Nach hinten. Von einem DARTPFEIL.
    jens: Der Pfeil steckt in der Wand dahinter. Und in der Wand hinter der Wand.
    ingo: Habe ich gewonnen?
    gisela: WER hat hier das GRILLPERSONAL bestellt?!
    jens: Susi, nimm das Bier. Ingo, nimm die Beine in die Hand.
    ingo: Kann man die essen?
    ich: LAUF!`);for(const i of ['jens','ingo'])walk(i,60,372);await walk('susi',150,372);return ch(9)}
};
TIPPS2[8]=(f,h)=>!f.drin?['Auf die Feier kommen','Lies das Schild an der Tür. Ihr tragt Weiß: Ihr seid das Grillpersonal.']:f.rest===0?['Ingo beschäftigen','Rede mit Ingo. Er darf auch mal werfen.']:!f.geschenk?['Dart spielen','Heinz-Dieter hat die Pfeile. Schenk ihm den Döner Nummer fünf.']:['Dart spielen',!f.wette8?'Rede mit Onkel Werner.':'Benutze den Dartautomaten. Dreifach 20, dann Einfach 1, dann Doppel 10. Oder Dreifach 19 und Doppel 12.'];

/* ================= 9. HOPFEN IST AUCH OBST ================= */
const OBST9=[['Kirschen',4],['Pfirsiche',5],['Ananas',3],['Bananen',2]];
RAUM2.obst={musik:11,walk:[70,900,350,392],cast:S=>{const f=S.f;return [{id:'petersen',x:690,y:322,dir:-1},{id:'susi',x:f.anstehen?470:210,y:f.anstehen?372:346,dir:1},{id:'ingo',x:f.anstehen?560:400,y:f.anstehen?366:346,dir:1}]},
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`ich: Ich glaube, sie folgen uns nicht mehr.
   susi: Die sechs Bier sind auch schon wieder leer. Rennen macht durstig.
   ich: Und Trinken macht ... Susi?
   susi: Nummer fünfzehn. Du schnaufst wie eine Dampflok, und dann willst du auch noch Rauch.
   ingo: Ein OBSTLADEN. Na toll. Da gibt es nur Gesundes.
   ich: Ingo. Schau mal ins Schaufenster.
   ingo: ... Hopfen ist auch Obst?
   ich: Hier gibt es BIER! Im OBSTLADEN! Das ist der schönste Ort der Welt!`);feuer()},
 hs:[
  {id:'fenster',n:'Bier im Schaufenster',r:[176,142,130,110],at:[250,372],d:'take',look:'Bier. Zwischen Äpfeln und Birnen. "Hopfen ist auch Obst." Wer das geschrieben hat, verdient einen Preis.',...alle(()=>D(F().bierok?`ich: Die sechs stehen schon an der Kasse.`:`ich: Die Flaschen stehen hinter Glas. Da muss ich Frau Petersen fragen.`))},
  {id:'melonen',n:'Wassermelonen',r:[330,250,104,70],at:[390,374],d:'use',look:'Wassermelonen. Groß, grün, rund. Eine davon ist genau richtig reif. Die Frage ist, welche.',...alle(()=>RAUM2.obst.klopf())},
  {id:'beeren',n:'Erdbeeren',r:[448,256,104,60],at:[500,376],d:'look',look:S=>S.f.erd9?'Weg. Susi hat zugeschlagen.':'Erdbeeren. Sie riechen wie Juni.',take:'Ich bin hier für das Bier. Das Obst ist nur Kulisse.'},
  {id:'kasse',n:'Kasse',r:[640,200,70,42],at:[640,376],dir:1,d:'use',look:S=>S.f.summe?'Die Kasse hat mitgezählt. Sie hat kein Mitleid.':'Eine alte Kasse. Sie klemmt, sagt das Schild: "Bitte PASSEND zahlen!"',use:()=>RAUM2.obst.zahlen(),items:{obst9:()=>RAUM2.obst.zahlen()}},
  {a:'petersen',at:[650,378],dir:1,d:'talk',look:'Frau Petersen. Grüne Schürze, wacher Blick. Sie hört Melonen husten.',talk:()=>RAUM2.obst.petersen(),items:{obst9:()=>RAUM2.obst.zahlen()}},
  {a:'ingo',at:S=>S.f.anstehen?[620,386]:[340,378],dir:S=>S.f.anstehen?-1:1,d:'talk',look:S=>S.f.anstehen?'Ingo steht an der Kasse. Mit mehreren Wassermelonen. Er war eben noch GANZ woanders.':'Ingo schnuppert am Obst. Er ist misstrauisch. Es ist nicht gegrillt.',talk:()=>RAUM2.obst.ingo(),use:()=>RAUM2.obst.kopf(),take:'Den nehme ich nicht mit auf die Rechnung.'},
  {a:'susi',at:S=>S.f.anstehen?[420,386]:[270,378],dir:S=>S.f.anstehen?1:-1,d:'talk',look:'Susi. Er tut so, als würde er die Preise lesen. Er riecht an den Erdbeeren.',talk:()=>D(F().anstehen?`susi: Was? Die Erdbeeren sind für die ANDEREN. Zum Mitbringen. Ich probiere sie nur vor.`:`susi: Wenn wir zu spät kommen, sollten wir wenigstens etwas mitbringen.
     ich: Wir sind doch gar nicht spät.
     susi: Jens. Es ist halb sechs.`)}
 ],
 async petersen(){const f=F();if(f.anstehen)return RAUM2.obst.zahlen();await D(`ich: Guten Tag! Sechs Bier, bitte!
    petersen: Bier verkaufe ich nur an Leute, die etwas von Obst verstehen. Sonst kommen hier ja nur Männer am Vatertag.
    ich: Wir sind ... Obstfreunde.
    petersen: Aha. Dann zeigen Sie mir doch mal die REIFE Melone. Da vorn liegen drei. Man erkennt es am Klang.`);f.pruef=1;if(!f.ton)await D(`ich: Und wie klingt reif?
    petersen: Wie ein schöner, großer, leerer Hohlraum.
    ich: ... Da kenne ich jemanden.`)},
 async kopf(){const f=F();if(f.anstehen)return RAUM2.obst.ingo();f.ton=1;await D(`ich: Ingo, halt mal kurz still.`);sfx('klopf0');await wait(300);sfx('klopf0');Spiel.wackel('ingo');await D(`ich: *PLONG* *PLONG*
    ingo: Ist da jemand?
    ich: Ein wunderschöner Klang. Rund, tief, viel Platz. PLONG. Das merke ich mir.`)},
 async klopf(){const f=F();if(f.anstehen)return D(`ich: Ingo hat die besten schon im Arm. Alle drei.`);if(!f.pruef)return D(`ich: Melonen. Schön. Aber ich bin wegen des Biers hier.`);
  await D(`ich: Drei Melonen. Ich klopfe mal.`);sfx('klopf1');await D(`ich: Die linke macht *FUMP*.`);sfx('klopf0');await D(`ich: Die mittlere macht *PLONG*.`);sfx('klopf2');await D(`ich: Die rechte macht *TICK*.`);
  const a=await choose([['Die linke ist reif.',0],['Die mittlere ist reif.',1],['Die rechte ist reif.',2],['Ich brauche einen Vergleich.',3]]);if(a==3)return D(`ich: Ein großer, leerer Hohlraum. Ich müsste mal an so etwas klopfen. Nur zum Vergleich.
    ingo: Warum schaust du mich so an?`);
  if(a!=1)return D(a==0?`petersen: Die ist überreif. Da wohnen schon Leute drin.`:`petersen: Die ist aus Holz. Das ist Deko, junger Mann.`);
  f.bierok=1;sfx('treffer');await D(`petersen: Die MITTLERE! Sie haben das Ohr!
    petersen: Sechs Bier, bitte sehr. Zwölf Euro. Und passend zahlen, die Kasse klemmt. Was rein ist, ist rein. Raus kommt nichts.
    ich: Ich habe genau vierzig Euro. In Scheinen.`);f.summe=12;redraw();await wait(300);f.anstehen=1;await walk('ingo',560,366);f.traegt=1;Spiel.neu('ingo');f.obstda=1;sfx('stempel');f.summe=24;redraw();await D(`ich: Ingo?! Wo kommen die MELONEN her?
    ingo: Von da hinten.
    ich: Das sind DREI.
    ingo: Ich habe HUNGER, Jens. Und es ist doch nett, wenn wir den Jungs im Garten etwas zu essen mitbringen.
    ich: Du willst die VERSCHENKEN?
    ingo: Ich will sie MITBRINGEN. Das ist etwas anderes.
    petersen: Drei Melonen, zwölf Euro. Macht vierundzwanzig.`);await walk('susi',470,372);f.erd9=1;f.obstda=2;f.summe=30;redraw();sfx('plopp');await D(`susi: Und die Erdbeeren. Die gehören zu uns.
    petersen: Sechs Euro. Macht dreißig.
    ich: Dreißig. Und ich habe vierzig. Und die Kasse gibt nichts raus.
    petersen: Dann suchen Sie sich noch etwas für genau zehn Euro aus.`)},
 async ingo(){const f=F();if(f.anstehen)return D(`ingo: Sie sind schwer. Aber sie sind EHRLICH.
    ich: Leg sie doch auf die Theke.
    ingo: Nein. Wir haben uns gerade erst kennengelernt.`);await D(`ingo: Obst ist nur Salat, der sich verkleidet hat.
    ich: Klopfst du mal an eine Melone?
    ingo: Warum soll ich klopfen? Ich will ja nicht rein. Ich will, dass SIE rauskommt.`)},
 async zahlen(){const f=F();if(!f.bierok)return D(`petersen: Erst die Melonenprüfung. Dann das Bier. Dann das Geld. In dieser Reihenfolge ist das Leben schön.`);
  await D(`petersen: Noch genau zehn Euro. Kirschen kosten vier, Pfirsiche fünf, Ananas drei, Bananen zwei. Von jedem habe ich nur noch eine Schale.`);
  let rest=OBST9.map((o,i)=>i),s=0;for(;;){const a=await choose([...rest.map(i=>[['Die Kirschen (4 Euro)','Die Pfirsiche (5 Euro)','Die Ananas (3 Euro)','Die Bananen (2 Euro)'][i],i]),['Das war alles.',9]]);if(a==9)break;rest=rest.filter(i=>i!==a);s+=OBST9[a][1];f.summe=30+s;sfx('kasse');redraw();if(s>=10)break}
  if(s!==10){f.summe=30;redraw();return D(s>10?`petersen: Das ist zu viel. Sie haben nur vierzig.
     ich: Dann lege ich noch mal alles zurück. Mathe mit Obst. Wie in der zweiten Klasse.`:`petersen: Da fehlt noch etwas. Sie geben mir vierzig, und die Kasse gibt nichts raus.
     ich: Dann fange ich noch mal an.`)}
  drop('obst9');sfx('kasse');await D(`petersen: Vierzig Euro! Auf den Cent! Sie sind ein Naturtalent!
    ich: Pfirsiche, Ananas, Bananen, Erdbeeren, drei Melonen und sechs Bier.
    susi: Und wer trägt das alles?
    ingo: Ich trage die Melonen.
    ich: Und wer bezahlt mir das?
    susi: Karma.
    ich: Nimmt Karma auch Münzen?
    susi: Karma nimmt Zigaretten. Du hast heute siebzehn Stück bei mir geschnorrt.
    ich: ... Dann sind wir quitt?
    susi: Fast. Da vorn willst du bestimmt gleich die nächste.
    ich: Jetzt, wo du es sagst.`);return ch(10)}
};
TIPPS2[9]=(f,h)=>f.bierok?['Genau vierzig Euro bezahlen','Benutze die Kasse. Pfirsiche, Ananas und Bananen kosten zusammen zehn Euro.']:f.pruef?['Die reife Melone finden',f.ton?'Klopf auf die Melonen. Die mittlere klingt wie Ingos Kopf.':'Reif klingt wie ein leerer Hohlraum. Zum Vergleich: Verb "Benutze", dann Ingo.']:['Bier im Obstladen kaufen','Rede mit Frau Petersen.'];

/* ================= 10. DIE DREI WEISSEN WEISEN ================= */
RAUM2.ihme={musik:11,walk:[120,880,350,390],cast:S=>(S.f.leg==1&&!S.f.gansweg)?[{id:'gans',x:506,y:322,dir:-1}]:[],
 async enter(){const f=F(),n=f.leg||0;if(f['s'+n])return;f['s'+n]=1;if(!n){await card(S_().ch);await D(`susi: Noch drei Kilometer. Und es wird langsam Abend.
   ich: Meine Arme sind voller Melonen. Und ich habe DURST.
   jens: Dann trink doch.
   ich: Womit denn? Mit den FÜSSEN?
   susi: Dann stell die Melonen ab, trink einen Schluck, und heb sie wieder auf.
   ich: Das ist ein guter Plan. Den machen wir ab jetzt IMMER.
   jens: Apropos Schluck. Susi? Ich habe die Hände voll. Steckst du mir eine in den Mund?
   susi: Nummer achtzehn. Soll ich sie auch noch für dich RAUCHEN?`);feuer()}
  else if(n==1)await D(`ich: Ein ganzer Kilometer! Ich habe schon wieder Durst.
   jens: Wir sind seit acht Minuten unterwegs. Das ist genau eine Zigarette. Susi?
   susi: Neunzehn.
   ich: Das sind acht Minuten OHNE. Da ist eine Bank! ... Da ist eine GANS.`);
  else await D(`ich: Fast da! Ich höre Musik! Und ich habe DURST!
   susi: Dann stell die Melonen auf die Bank.
   ich: Welche Bank?
   jens: "Bank gestohlen." Wer klaut denn eine BANK?
   ich: Und WO soll ich die Melonen jetzt hinstellen? Die rollen doch weg!`)},
 hs:[
  {id:'bank',n:'Bank',if:S=>(S.f.leg||0)<2,r:S=>0,at:[480,362],d:'use'},
  {id:'weg',n:'Weiter zum Garten',r:[806,200,140,120],at:[850,366],dir:1,d:'use',exit:1,look:'Da geht es zum Garten. Dort sind die Jungs. Und der GRILL.',use:()=>RAUM2.ihme.weiter()},
  {id:'fluss',n:'Die Ihme',r:[130,244,250,46],at:[260,358],d:'look',look:'Die Ihme. Ein See, der noch sucht. Ich hatte recht.',talk:'Such weiter, Kleine. Wir sind auch gleich da.'},
  {id:'schildb',n:'Schild',if:S=>S.f.leg==2,r:[440,266,112,62],at:[480,364],d:'look',look:'"Bank gestohlen." Darunter: "Wer hat sie gesehen? Sie ist braun und freundlich."',items:{melonen:'Auf ein Schild passen keine Melonen. Ich habe es gerade im Kopf probiert.'}},
  {a:'gans',at:[440,366],dir:1,d:'talk',look:'Eine Gans. Sie sitzt auf MEINER Bank. Sie schaut, als hätte sie einen Mietvertrag.',talk:async()=>{sfx('schnatter');await D(`gans: GAAAAK!
     ich: Ich will da nur kurz drei Melonen abstellen.
     gans: GAAAAAAAK!
     jens: Sie will Zoll. Alle Vögel wollen heute Zoll.`)},use:async()=>{sfx('schnatter');await D(`gans: GAAAAK!
     ich: AU! In den FINGER! Die hat ja ZÄHNE!`)},items:{melonen:()=>D(`ich: Die Gans sitzt genau da, wo die Melonen hinmüssen.`),bier10:()=>D(`ich: NIEMALS. Vorher esse ich Salat.`),erdb:async()=>{const f=F();await D(`ich: Eine Erdbeere. Eine EINZIGE. Die schönste. Ich leide.
     gans: *schnapp* ... Gak.`);f.gansweg=1;await walk('gans',-80,330);remove('gans');sfx('platsch');await D(`susi: Die hast du ihr GEGEBEN? Du hast ESSEN verschenkt?
     ich: Sagt es keinem.`)}}},
  {a:'susi',at:S=>null,d:'talk',look:'Susi. Breite Schultern, zwei starke Arme. Fast wie ein Regal.',talk:()=>D(F().leg==2&&!F().regal&&!F().ab?`susi: Warum schaust du mich so an?
     ich: Du bist ein Meter sechsundachtzig. Du bist stabil. Du hast zwei Arme frei.
     susi: Ich bin KEIN REGAL, Ingo.
     ich: Das hat auch keiner gesagt. Noch nicht.`:`susi: Die Erdbeeren sind noch da. Die meisten. Viele. Einige.`),items:{melonen:async()=>{const f=F();if(f.leg!=2)return D(`susi: Da ist eine BANK, Ingo. Nimm die Bank.`);if(f.getrunken)return D(`susi: Nein. Nicht noch mal.`);f.traegt=0;f.regal=1;f.ab=1;drop('melonen');Spiel.neu('ingo');Spiel.neu('susi');sfx('stempel');await D(`ich: Eins ... zwei ... drei. Danke, Regal.
     susi: Ich sage dazu nichts. Ich KANN nichts sagen. Ich habe eine Melone im Gesicht.`)},bier10:()=>D(`susi: Gern. Aber erst du. Sonst jammerst du weiter.`)}},
  {a:'jens',at:S=>null,d:'talk',look:'Jens trägt Ananas, Pfirsiche und Bananen. Mit der Mütze sieht er aus wie ein Obststand im Winter.',talk:()=>D(`jens: Ich habe die Ananas unter der Mütze probiert. Es piekst.
     ich: Und warum hast du das gemacht?
     jens: Ich hatte keine Hand frei.`),items:{melonen:()=>D(`jens: Ich bin voll. Außen. Innen hätte ich noch Platz.`),bier10:()=>D(`jens: Gleich. Ich habe die Hände voller Vitamine.`)}}
 ],
 async ablegen(){const f=F(),n=f.leg||0;if(f.ab)return RAUM2.ihme.nehmen();if(n==1&&!f.gansweg){sfx('schnatter');return D(`gans: GAAAAK!
     ich: Besetzt. Von einer Gans. Die mag bestimmt etwas Süßes.`)}
  if(f.getrunken)return D(`ich: Nicht schon wieder abstellen. Jetzt wird gelaufen.`);f.ab=1;f.traegt=0;drop('melonen');Spiel.neu('ingo');sfx('stempel');redraw();await D(`ich: Melonen abgestellt. Ahhh. Hände! Ich habe wieder HÄNDE!`)},
 async nehmen(){const f=F();if(!f.ab)return;if(!f.getrunken)return D(`ich: Erst trinken, dann tragen. Sonst war das Abstellen umsonst.`);f.ab=0;f.regal=0;f.traegt=1;give('melonen');Spiel.neu('ingo');Spiel.neu('susi');redraw();await D(`ich: Und hopp. Alle drei wieder da. Weiter geht's!`)},
 async trinken(){const f=F();if(f.getrunken)return D(`ich: Ein Schluck pro Pause. Sonst reicht es nicht bis zum Garten. Ich bin sehr diszipliniert.`);if(!f.ab)return D(`ich: Ich habe beide Arme voller Melonen. Ich komme nicht an meinen MUND.
     ich: Ich muss sie erst irgendwo abstellen.`);f.getrunken=1;f.flasche=1;Spiel.neu('ingo');sfx('schluck');await wait(600);f.flasche=0;await D([`ich: *gluck* Ahhhhh. Das war ein guter Kilometer.`,`ich: *gluck* Ahhhhh. Auf die Gans. Sie hat verhandelt wie eine Große.`,`ich: *gluck gluck* Ahhhhh. Auf das Regal!
     susi: Ich höre dich, Ingo.`][f.leg||0]);Spiel.neu('ingo')},
 async weiter(){const f=F();if(!f.getrunken)return D(f.ab?`ich: Nicht ohne einen Schluck. Dafür haben wir doch angehalten.`:`ich: Keinen Schritt weiter. Ich habe DURST. Aber ich habe keine Hand frei.`);if(!f.traegt)return D(`ich: Die Melonen! Ich lasse doch keine Familie zurück!`);
  f.getrunken=0;f.ab=0;f.leg=(f.leg||0)+1;if(f.leg>2){f.mit=[];f.kippe=0;return go('garten',660,384,-1)};await go('ihme',170,368,1)}
};
{const h=RAUM2.ihme.hs;h[0]={id:'bank',n:'Bank',if:S=>(S.f.leg||0)<2,r:[430,256,150,74],at:[500,364],d:'use',look:S=>S.f.ab?'Drei Melonen auf einer Bank. Sie schauen auf den Fluss. Idylle.':'Eine Bank. Genau drei Melonen breit.',use:()=>RAUM2.ihme.ablegen(),take:()=>RAUM2.ihme.nehmen(),items:{melonen:()=>RAUM2.ihme.ablegen(),bier10:()=>RAUM2.ihme.trinken()}};
 for(const x of h)if(x.at&&String(x.at).includes('null'))delete x.at}
SELBST.bier10=()=>S_().scene=='garten'?D(`ich: Gleich. Erst die Geschenke.`):RAUM2.ihme.trinken();
SELBST.melonen=()=>D(`ich: Ich trage sie doch schon. Noch näher geht nicht.`);
SELBST.erdb=()=>D(`ich: Nur eine ... nein. Susi zählt mit.`);
RAUM2.garten={musik:12,walk:[80,900,358,392],cast:S=>[{id:'tobi',x:206,y:326,dir:1},{id:'jonas',x:296,y:326,dir:1},{id:'rene',x:420,y:338,dir:-1},{id:'ginger',x:570,y:342,dir:-1},{id:'susi',x:770,y:380,dir:-1},{id:'jens',x:860,y:374,dir:-1}],
 async enter(){const f=F();if(f.i3)return;f.i3=1;f.party=1;for(const i of ['tobi','jonas','rene','ginger'])Spiel.neu(i);await D(`ich: WIR SIND DA!
   rene: ...
   tobi: Ach. Auch schon.
   jonas: Drei Stunden. Ihr seid DREI STUNDEN zu spät.
   ginger: Wir wollten schon die Enten fragen, ob sie euch gesehen haben.
   susi: Das hat alles einen sehr guten Grund.
   rene: Da bin ich gespannt. Und was schleppt ihr da an?
   ich: GESCHENKE!`)},
 hs:[
  {id:'box',n:'Bollerwagen',r:[690,160,170,172],at:[680,380],dir:1,d:'look',look:'Mein Bollerwagen! Da bist du ja! Er ist fast leer. Er hat ohne mich gefeiert.',use:()=>D(`ich: Alle leer. ALLE. Gut, dass wir selbst eingekauft haben.`),talk:'Hast du mich vermisst?'},
  {id:'haus',n:'Renes Gartenhaus',r:[428,130,60,90],at:[470,372],d:'look',look:'"Renes Reich". Drei mal vier Meter. Er hat hier mehr Steckdosen als in seiner Wohnung.'},
  {a:'tobi',at:[250,374],dir:-1,d:'talk',look:'Tobi sitzt. Er hat eine Liste. Neben unseren Namen stehen drei Fragezeichen.',talk:()=>D(`tobi: Ich habe um drei einen Suchtrupp gegründet. Er bestand aus mir. Ich habe bis zum Gartentor gesucht.
     tobi: Dann bekam ich Hunger. Hätte ich nur etwas Großes, Saftiges, Rundes.`),items:{melonen:()=>RAUM2.garten.gabe('melonen',`tobi: MELONEN! Drei Stück! Und sie sind noch GANZ? Ingo, geht es dir gut?
     ich: Ich habe sie den ganzen Weg GETRAGEN, Tobi. Wir standen uns sehr nah.`),erdb:()=>D(`tobi: Ich bin gegen Erdbeeren allergisch. Ich bekomme davon Ausschlag und schlechte Laune.`),bier10:()=>D(`tobi: Ich fahre noch. Frag Rene. Bei dem ist seit einer Stunde Ebbe.`)}},
  {a:'jonas',at:[340,376],dir:-1,d:'talk',look:'Jonas sitzt auf der Bank und lächelt. Er hat gewettet, wann wir kommen. Er hat gewonnen.',talk:()=>D(`jonas: Ich habe die Wette gewonnen und trotzdem keinen Nachtisch. Dabei hätte ich so gern etwas Kleines, Rotes, Süßes.`),items:{erdb:()=>RAUM2.garten.gabe('erdb',`jonas: ERDBEEREN! Klein, rot und süß! Du hast mir ZUGEHÖRT!
     jonas: Die Schale ist allerdings nur halb voll.
     susi: Transportverlust.`),melonen:()=>D(`jonas: Viel zu groß. Ich habe doch gesagt: klein, rot, süß.`),bier10:()=>D(`jonas: Ich habe noch meinen Eistee. Und der hat mich.`)}},
  {a:'rene',at:[470,376],dir:-1,d:'talk',look:'Rene in seinem Reich. Hinter ihm der Grill. Neben ihm eine leere Flasche. Er schaut sie traurig an.',talk:()=>D(`rene: Der Garten ist schön, die Musik ist schön, der Abend ist schön. Aber der Wagen ist LEER. Seit einer Stunde trinken wir Regenwasser. Mental.`),items:{bier10:()=>RAUM2.garten.gabe('bier10',`rene: BIER! Aus einem ... OBSTLADEN?
     jens: Hopfen ist auch Obst.
     rene: Das lasse ich mir auf die Hütte malen.`),melonen:()=>D(`rene: Schön. Aber das kann man nicht öffnen und "Zisch" machen.`),erdb:()=>D(`rene: Ich habe selbst Erdbeeren. Was ich NICHT habe, ist etwas zu trinken.`)}},
  {a:'ginger',at:[620,382],dir:-1,d:'talk',look:'Ginger. Er bewacht das Gartentor. Er hält es für ein Tor. Die grüne Kappe sitzt wie am ersten Meter.',talk:()=>D(`ginger: Ihr habt hier drei Mann zum Beschenken. Ich brauche nichts. Ich bin glücklich, wenn keiner reinkommt.`)},
  {a:'susi',at:[700,386],dir:1,d:'talk',look:'Susi. Mein Regal. Mein Freund.',talk:()=>D(`susi: Gib jedem, was ihm fehlt. Dann sind sie nicht mehr sauer.
     susi: Jens fehlt übrigens auch wieder etwas. Aber das mache ich.`)},
  {a:'jens',at:[790,388],dir:1,d:'talk',look:'Jens. Er hat das Obst abgestellt und die Mütze aufbehalten.',talk:()=>D(`jens: Drei Männer in Weiß kommen von weit her und bringen Geschenke. Erinnert dich das an etwas?
     ich: An den Pizzadienst?
     jens: Hast du Susi gesehen? Meine Nummer neunzehn ist aus.`)}
 ],
 async gabe(i,t){const f=F();drop(i);if(i=='melonen'){f.traegt=0;Spiel.neu('ingo')}f.gaben=(f.gaben||0)+1;sfx('treffer');redraw();await D(t);if(f.gaben<3)return;
  await D(`rene: Na gut. Die Geschenke sind angenommen. Aber jetzt will ich es wissen. WARUM drei Stunden?
    tobi: Es sind sieben Kilometer. Immer am Fluss entlang. Ein DACKEL schafft das in zwei Stunden.`);
  for(;;){const a=await choose([['Wir haben uns verlaufen.',0],['Ihr hattet den Wagen. Wir hatten kein Bier. Also brauchten wir Umwege.',1],['Ich habe geschlafen.',2]]);if(a==1)break;await D(a==0?`jonas: An einem FLUSS? Ihr musstet nur neben dem Wasser herlaufen!`:`susi: Das stimmt zwar. Aber das sagen wir NICHT als Erstes.`)}
  await D(`tobi: Ihr seid also Umwege gelaufen. WEIL der Wagen mit dem Bier weg war.
    jens: Richtig. Am Fluss gibt es keinen Kiosk.
    susi: Auf der Limmerstraße gibt es alle zwei Häuser einen.
    ich: Wer den Fluss verlässt, findet das Bier. Das ist fast schon eine WEISHEIT.
    jonas: Das ist ... leider logisch.
    rene: Das war KLUG von euch?
    jens: Sehr klug sogar.
    susi: Weise, könnte man sagen.
    ich: Drei Männer. Ganz in Weiß. Von weit her. Mit Geschenken. Und WEISE!`);
  for(;;){const a=await choose([['"Die drei weisen Reisenden!"',0],['"Die drei weißen Weisen!"',1],['"Die drei reisenden Waisen!"',2]]);if(a==1)break;await D(a==0?`jens: Fast. Da fehlt das Weiß.`:`susi: Nein, Ingo. Das sind Kinder ohne Eltern. Im Zug.`)}
  sfx('gong');await D(`ich: DIE DREI WEISSEN WEISEN!
    alle: PROOOOOST!
    ginger: Darauf trinke ich. Und ich lasse kurz das Tor allein.
    jens: Susi, zur Feier des Tages ...
    susi: Nummer zwanzig. Die Schachtel ist LEER, Jens. Die ganze Schachtel, auf der "JENS" steht.
    jens: Gut, dass du noch deine eigene hast.`);feuer();await D(`rene: Und jetzt setzt euch. Ich werfe den Grill an.`);await card(0,'Zwei Stunden und ein leerer Grill später');
  await D(`ich: Männer. Mir ist WARM.
    tobi: Es sind immer noch sechsundzwanzig Grad.
    ich: Da hinten ist doch der Kanal. Mit der SCHLEUSE.
    jonas: Ich ahne etwas.
    ich: Wir ziehen uns jetzt alle AUS und springen REIN!
    tobi: Ganz aus?
    ich: GANZ aus! Nur so merkt man, dass man lebt!
    jens: Die Mütze bleibt an. Und die Zigarette auch.
    susi: Das ist MEINE. Das ist Nummer einundzwanzig.
    ich: Und ich habe wieder Hunger. Meint ihr, da gibt es Fische?
    rene: Hast du denn eine Angel?
    ich: Nein. Aber ich habe meine SPEZIELLE RUTE.
    susi: INGO!
    ich: Ich frage ja nur, ob einer ANBEISST!`);S_().f.mit=[];await go('schleuse',-160,372,1)}
};
RAUM2.schleuse={musik:12,walk:[-160,-160,372,372],cast:()=>[{id:'reiher',x:836,y:200,dir:-1}],hs:[{id:'nichts',n:'Schleuse',r:[770,214,150,40],d:'look',look:'Die Schleuse.'}],
 async enter(){const f=F();await D(`alle: DREI ... ZWEI ... EINS ...`);f.fliegt=1;redraw();await D(`susi: Da fliegt meine HOSE!
   ich: ARSCHBOOOOOMBE!`);sfx('platsch');await wait(350);sfx('platsch');f.fliegt=0;f.nass=1;redraw();await wait(500);sfx('platsch');await D(`reiher: ...
   reiher: Ich wohne hier seit elf Jahren. So etwas habe ich noch nie gesehen.
   tobi: Ist das KALT!
   ginger: Hier kommt keiner rein! Ich halte die Schleuse!
   ich: Pssst. Alle still. Da hat etwas GEZUPFT.
   susi: Ein Fisch?
   ich: Ich glaube ...
   ich: ... AUAAAAA!
   reiher: Ein Hecht. Der beißt alles.
   jens: Und? Können wir ihn essen?
   ich: ER VERSUCHT GERADE, MICH ZU ESSEN!`);await card(0,'Das war Vatertag.');return Spiel.abspann()}
};
TIPPS2[10]=(f,h,S)=>{if(S.scene=='garten')return ['Die Geschenke verteilen','Tobi bekommt die Melonen, Jonas die Erdbeeren, Rene das Bier.'];if(S.scene!='ihme')return ['Baden gehen','Einfach reinspringen.'];
 return f.getrunken?['Weiter zum Garten',f.traegt?'Geh nach rechts weiter.':f.leg==2?'Nimm Susi die Melonen wieder ab: Verb "Nimm", dann Susi.':'Nimm die Melonen wieder von der Bank.']:['Einen Schluck trinken',f.ab?'Benutze die Tüte mit Bier mit Ingo selbst.':f.leg==2?'Stell die Melonen auf Susi ab.':f.leg==1&&!f.gansweg?'Gib der Gans eine Erdbeere.':'Stell die Melonen auf die Bank.']};
{const s=RAUM2.ihme.hs.find(h=>h.a==='susi'),nimm=()=>F().regal?RAUM2.ihme.nehmen():D(`ich: Susi trage ich heute nicht. Ich trage schon drei Melonen.`);s.take=nimm;const t=s.talk;s.talk=()=>F().regal&&F().getrunken?RAUM2.ihme.nehmen():t();s.use=()=>F().regal?RAUM2.ihme.nehmen():t()}


WELT({t:'Vatertag',ende:['Das war Vatertag.','Die drei weißen Weisen baden noch. Der Hecht ist umgezogen. R2-Bier2 hat alles aufgenommen.'],
 kapitel:[
  LEVEL('Drei Räder und ein Traum','vkeller','ingo',[],330,366,1,{k:[]}),
  LEVEL('Die drei Weißen','maschsee','ingo',[],310,388,1,{k:['f','r','p','w']}),
  LEVEL('R2-Bier2','maschsee','ingo',[],760,386,-1,{k:['f','r','p','w'],box:1,musik:1}),
  LEVEL('Tiefgang','maschsee','ingo',[],130,384,1,{k:['f','r'],box:1,musik:1,voll:1,party:1,sflasche:1,jflasche:1}),
  LEVEL('Hier?','berg','ingo',[],250,384,1,{box:1,musik:1,voll:1}),
  LEVEL('Fünfmal mit allem','baer','susi',[],500,378,-1),
  LEVEL('Kiosk, Kiosk, Kiosk','limmer','jens',['fuenfzig'],420,378,1),
  LEVEL('Geschlossene Gesellschaft','feier','susi',['doener8'],150,374,1),
  LEVEL('Hopfen ist auch Obst','obst','jens',['obst9'],300,378,1),
  LEVEL('Die drei weißen Weisen','ihme','ingo',['melonen','erdb','bier10'],340,368,1,{mit:['susi','jens'],traegt:1,leg:0})
 ],
 tipp:(S,n)=>TIPPS2[n](S.f,i=>S.inv.includes(i),S),
 raeume:RAUM2});
