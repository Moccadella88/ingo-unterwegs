/* WELT 2: Vatertag. Ein Sommertag mit Ingo, Susi, Jens, Tobi, Jonas und Rene in zehn Kapiteln.
   Hier: Kleidung, Kapitel 1 bis 5. Kapitel 6 bis 10 und die Anmeldung der Welt stehen in vatertag2.js.
   TIPPS2[n](f,h,S) liefert [Ziel, Lösung] für Kapitel n. */
const TIPPS2={}, RAUM2={};
/* In dieser Welt tragen Ingo, Susi und Jens Weiß */
{const weiss={oben:WEISS_,unten:WEISS_,schuh:WEISS_},w2=S=>S.ch>10,ingo=KLEID.ingo,susi=KLEID.susi,tobi=KLEID.tobi,uwe=KLEID.fahrer;
KLEID.ingo=S=>{if(!w2(S))return ingo(S);const f=S.f,o={...weiss,extra:''};
 if(f.pennt5)Object.assign(o,{schlaeft:1,liegt:1,hoch:2});
 if(f.mampf)o.vorn='<g transform="translate(-30 -66) rotate(-20)"><path d="M-22 0q0-8 8-8h32q8 0 8 8t-8 8h-32q-8 0-8-8z" fill="#a8502a" stroke="#2a1210" stroke-width="1.500"/><path d="M-12 -5l4 9M0 -5l4 9M12 -5l4 9" stroke="#5a2414" stroke-width="2"/></g>';
 if(f.flasche)o.vorn=flascheD(-31,-60);
 if(f.traegt)o.vorn=`<g transform="translate(6 -84)">${meloneD(-22,0)}${meloneD(20,2)}${meloneD(0,-26)}</g>`;return o};
KLEID.susi=S=>{if(!w2(S))return susi(S);const f=S.f,o={...weiss};if(f.sflasche)o.vorn=flascheD(-25,-60);if(f.regal)o.vorn=`<g transform="translate(6 -84)">${meloneD(-20,0,.9)}${meloneD(18,2,.9)}${meloneD(0,-24,.9)}</g>`;return o};
/* Jens raucht nur, wenn er trinkt. Und nur die von Susi. */
KLEID.jens=S=>({vorn:S.f.jflasche?flascheD(-27,-60):'',extra:S.f.kippe?kippeD:''});
KLEID.tobi=S=>!w2(S)?tobi(S):{jacke:0,tshirt:1,oben:'#7a3a86',unten:'#4a5a7a',shorts:1,turnschuh:1,schuh:'#e8e4d8',sitzt:S.scene=='garten'?1:0,vorn:S.f.party?flascheD(-24,-60+(S.scene=='garten'?32:0)):''};
KLEID.jonas=S=>({sitzt:S.scene=='garten'?1:0,vorn:S.f.party?flascheD(-24,-60+(S.scene=='garten'?32:0)):''});
KLEID.ginger=S=>({vorn:S.f.party?flascheD(-25,-60):''});
KLEID.rene=S=>({vorn:S.f.party?flascheD(-29,-60):'',...(S.scene=='berg'&&!S.f.reneab?{sitzt:1,hoch:62}:{})});
/* Wer hinter einem Tresen steht, braucht keine Beine */
for(const i of ['ayse','manni','olga','cem'])KLEID[i]=()=>({ohneBeine:1,hoch:.01});
KLEID.fahrer=S=>w2(S)?{}:uwe(S);
KLEID.r2=S=>({offen:S.f.grill,leer:S.f.gegrillt});
KLEID.zottel=S=>S.f.zottelweg?{extra:FIGUREN.zottel.extra+'<path d="M-26 -176C-32 -214 -10 -222 6 -221C26 -221 38 -206 34 -182Q6 -194 -26 -176Z" fill="#e8402e" stroke="#4a1210" stroke-width="1.400"/>'}:{}}
/* Jens bekommt eine von Susi und raucht sie bis zum Ende des Kapitels */
const feuer=()=>{F().kippe=1;sfx('feuer');Spiel.neu('jens')};
/* Musik aus Renes Box */
const boxMusik=S=>S.f.musik?12:11;

/* ================= 1. DREI RÄDER UND EIN TRAUM ================= */
RAUM2.vkeller={musik:3,walk:[190,800,346,390],
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`ich: Vatertag. Siebenundzwanzig Grad. Sonne. Und ich stehe im Keller.
   ich: Mit Absicht. Hier unten steht nämlich der BOLLERWAGEN.
   ich: Jedes Jahr treffen sich die Wasserballer am Maschsee. Nordufer, elf Uhr. Und wer den Wagen bringt, ist König.
   ich: Heute trage ich ganz in Weiß. Das macht sonst KEINER. Da falle ich auf wie ein Eisbär im Kohlenkeller.`)},
 hs:[
  {id:'plane',n:S=>S.f.plane?'Bollerwagen':'Etwas unter einer Plane',if:S=>!S.f.weg,r:[372,244,230,92],at:[480,362],d:'use',
   look:S=>!S.f.plane?'Eine blaue Plane. Darunter ist etwas Großes mit Vergangenheit.':S.f.rad?'Vier Räder! So viele hatte er seit Jahren nicht.':'Mein Bollerwagen! Er hat drei Räder. Das sind drei mehr als ein Schlitten, aber eins weniger als genug.',
   ...alle(()=>RAUM2.vkeller.wagen()),talk:'Du siehst gut aus. Für dein Alter und deine Räder.',
   items:{rad14:()=>D(F().plane?`ich: Aufstecken ... hält! Loslassen ... *KLONK* ... hält nicht.
     ich: Da fehlt der Splint. Irgendein Draht, der vorne durchs Loch geht. Ein Haken wäre schön.`:`ich: Erst mal die Plane runter.`),
    haken:()=>D(`ich: Ein Haken ohne Rad sichert nur Luft. Die läuft aber nicht weg.`),
    rad14f:async()=>{const f=F();drop('rad14f');f.rad=1;sfx('stempel');redraw();await D(`ich: Rad drauf ... Haken durch ... umbiegen mit Daumen und Zeigefinger ...
     ich: SITZT! Vier Räder! Ein Allrad-Bier-Transporter!`)},creme14:'Der Wagen bekommt keinen Sonnenbrand. Der ist aus Holz. Der wird einfach nur schöner.'}},
  {id:'tanne',n:'Weihnachtsbaum',r:[176,112,114,210],at:[300,360],dir:-1,d:'look',look:S=>S.f.kugel?'Eine Kugel weniger. Er sieht erleichtert aus.':'Der Weihnachtsbaum. Noch geschmückt. Ich räume ihn nicht weg, ich bin nur sehr früh dran.',
   talk:'Frohe Weihnachten. Nachträglich und im Voraus.',use:()=>RAUM2.vkeller.kugel(),take:()=>RAUM2.vkeller.kugel(),items:{creme14:'Der Baum war seit Jahren nicht in der Sonne.'}},
  {id:'hantel',n:'Hantel',r:[606,290,150,56],at:[640,368],d:'use',look:S=>S.f.hantel?'Meine Hantel. Jetzt nur noch einseitig. Ich bekomme also bald einen sehr dicken linken Arm.':'Meine Hantel. Links zwanzig Kilo Eisen. Rechts ... Moment. Das ist ein RAD.',
   ...alle(()=>RAUM2.vkeller.hantel()),items:{creme14:async()=>{const f=F();if(f.hantel)return D(`ich: Da flutscht schon alles.`);f.hantel=1;sfx('quietsch');give('rad14');redraw();await D(`ich: Faktor 50 auf die Mutter ... warten, bis es eingezogen ist ... drehen ...
     ich: *flutsch* Da ist es! Das vierte Rad!
     ich: Jetzt weiß ich auch, warum ich rechts immer schwächer wurde.`)}}},
  {id:'urlaub',n:'Urlaubskiste',r:[548,234,98,80],at:[590,358],d:'open',look:'"URLAUB". Rimini 2011. Da ist noch Sand drin. Und ein bisschen Sehnsucht.',...alle(hol('creme14','kiste14',`ich: Eine Luftmatratze. Eine Taucherbrille mit Muschel. Und SONNENCREME!
    ich: Faktor 50. Sie ist inzwischen etwas dickflüssig. Man könnte damit Scharniere schmieren.`,`ich: Der Rest bleibt hier. Die Muschel wohnt da jetzt.`))},
  {id:'regal',n:'Regal',r:[640,64,150,88],at:[700,352],d:'look',look:'Farbeimer, Blumentöpfe und ein gelber Ball. Alles Dinge, die ich "bestimmt noch mal brauche". Seit 2009.',take:'Nein. Wenn ich da etwas rausziehe, kommt der Rest nach.',use:'Ein Regal benutzt man, indem man daran vorbeigeht.'},
  {id:'fenster',n:'Kellerfenster',r:[428,66,94,48],at:[480,352],d:'look',look:'Sonne! Da draußen ist Sommer! Und er fängt ohne mich an!'},
  {id:'raus',n:'Treppe zum Hof',r:[820,80,106,236],at:[790,358],dir:1,d:'use',exit:1,look:'Da geht es nach oben. Zwölf Stufen. Mit Bollerwagen sind das zwölf Gründe, stolz zu sein.',use:()=>RAUM2.vkeller.raus()}
 ],
 async wagen(){const f=F();if(!f.plane){f.plane=1;sfx('quietsch');redraw();return D(`ich: Und ... TADAAA!
    ich: ... Da fehlt ein Rad.
    ich: WER klaut ein einzelnes Rad? Und vor allem: Wo ist es hingerollt?`)}
  if(!f.rad)return D(`ich: Mit drei Rädern fährt er nur im Kreis. Und der Maschsee ist zwar rund, aber ich muss erst mal hinkommen.`);return RAUM2.vkeller.raus()},
 async kugel(){const f=F();if(f.kugel)return D(`ich: Die anderen Kugeln bleiben dran. In sieben Monaten ist es wieder so weit.`);f.kugel=1;sfx('plopp');give('kugel');redraw();await D(`ich: Ich nehme die rote. Die hat oben so einen schönen, festen Haken.`)},
 async hantel(){const f=F();if(f.hantel)return D(`ich: Zwanzig Kilo links, null rechts. Das ist kein Training, das ist ein Karussell.`);await D(`ich: Ach JA! Mir fehlte letztes Jahr ein Gewicht. Da habe ich das Wagenrad genommen!
    ich: Hhhhng! ... Die Mutter sitzt fest. Die habe ICH angezogen. Das kriegt kein Mensch wieder auf.
    ich: Nicht mal ich. Und ich bin ich. Da muss etwas Schmieriges dran.`)},
 async raus(){const f=F();if(!f.rad)return D(f.plane?`ich: Ohne viertes Rad gehe ich nirgendwohin. Ich habe einen Ruf zu verlieren.`:`ich: Ohne Bollerwagen zum Vatertag? Da kann ich ja gleich Wasser trinken.`);
  f.weg=1;redraw();sfx('stempel');await D(`ich: Wagen auf die Schulter. Zwölf Stufen. Hopp!`);await go('vhof',690,384,-1)}
};
KOMBI['haken+rad14']=async()=>{drop('haken');drop('rad14');sfx('plopp');give('rad14f');await D(`ich: Haken ans Rad gehängt. Jetzt geht keins mehr ohne das andere verloren.`)};
KOMBI['kugel+rad14']=()=>D(`ich: Ein Rad mit Christbaumkugel. Hübsch. Hält aber nicht. Ich brauche nur den HAKEN von der Kugel.`);
KOMBI['creme14+kugel']=()=>D(`ich: Jetzt ist sie eingecremt. Falls Weihnachten im Freibad stattfindet.`);
SELBST.kugel=async()=>{drop('kugel');sfx('klopf2');give('haken');await D(`ich: Ganz vorsichtig den Haken rausziehen ... *KRRRKS*
   ich: ... Kugel kaputt. Haken heil. Ich nenne das einen Erfolg.`)};
SELBST.creme14=()=>D(S_().ctrl=='ingo'?`ich: Einmal quer über die Schultern. Das war die halbe Tube. Es ist viel Ingo da.`:`ich: Danke, ich bin schon braun. Innen.`);
SELBST.rad14=()=>D(`ich: Ich bin schon rund genug. Nein. QUADRATISCH genug.`);

/* ---------- Der Hof ---------- */
const KNAME={p:'Pils',w:'Weizen',r:'Radler',f:'Brause'};
RAUM2.vhof={musik:11,walk:[120,890,350,390],cast:()=>[{id:'nachbar',x:556,y:312,dir:-1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`ich: SONNE! Da bist du ja! Und da ist auch das Bier. Vier Kisten. Gestern gekauft. Heute nur noch aufladen.
   nachbar: Morgen, Ingo. Du bist ja ganz in Weiß. Hast du heute Dienst im Krankenhaus?
   ich: Vatertag, Herr Kowalke.
   nachbar: Ah. Also später. Als Patient.`)},
 hs:[
  ...Object.entries({p:[356,338],w:[470,334],r:[584,338],f:[250,346]}).map(([k,[x,y]])=>({id:'k_'+k,n:{p:'Kiste Pils',w:'Kiste Weizen',r:'Kiste Radler',f:'Kiste Fassbrause'}[k],if:S=>!S.f.k.includes(k),r:[x,y-42,94,42],at:[x+40,372],d:'take',
   look:{p:'Eine Kiste Pils. Schwer. Ehrlich. Ein guter Kumpel in Kistenform.',w:'Eine Kiste Weizen. Es schäumt schon, wenn man es nur anschaut.',r:'Eine Kiste Radler. Für Leute, die Bier mögen, aber auch Limo, und sich nicht streiten wollen.',f:'Eine Kiste Fassbrause. Ohne Alkohol. Die ist für Tobi. Davon darf NIEMAND wissen.'}[k],talk:'Gleich, meine Lieben. Gleich geht es auf große Fahrt.',...alle(()=>RAUM2.vhof.laden(k))})),
  {id:'zettel',n:'Zettel an der Tür',r:[184,194,52,38],at:[220,364],dir:-1,d:'look',look:()=>D(`ich: Ein Zettel von Tobi! "Ingo! Letztes Jahr ist alles umgekippt. Diesmal nach PLAN stapeln!"
    ich: "Die Fassbrause kommt ganz nach unten. Da sieht sie keiner, und keiner lacht."
    ich: "Das Weizen steht direkt auf dem Pils. Die zwei verstehen sich."
    ich: "Und das Radler darf NICHT ganz oben stehen. Es wird höhenkrank. Gruß, Tobi."`),take:'Den lasse ich hängen. Falls ich ihn vergesse, steht er hier noch.'},
  {id:'wagen',n:'Bollerwagen',r:[700,150,210,194],at:[680,372],dir:1,d:'use',look:S=>S.f.k.length?'Da stehen schon welche drauf. Ich spüre Vorfreude in beiden Unterarmen.':'Leer. Ein leerer Bollerwagen ist das traurigste Fahrzeug der Welt.',use:()=>RAUM2.vhof.abladen(),take:()=>RAUM2.vhof.abladen(),talk:'Heute wird unser Tag.'},
  {id:'schlauch',n:'Gartenschlauch',r:[610,262,84,56],at:[600,366],d:'look',look:'Ein Gartenschlauch. Herr Kowalke gießt damit seit sechs Uhr denselben Busch.',use:'Ich spiele nachher noch genug mit Wasser. Ich spiele Wasserball.',take:'Der gehört Herrn Kowalke. Und inzwischen auch dem Busch.'},
  {id:'haustuer',n:'Haustür',r:[108,184,72,116],at:[160,360],d:'look',look:'Meine Haustür. Abgeschlossen. Der Schlüssel steckt. Innen. Darum kümmert sich der Ingo von heute Abend.'},
  {id:'raus',n:'Zum Maschsee',r:[896,196,60,148],at:[880,374],dir:1,d:'use',exit:1,look:'Da geht es zum Maschsee. Immer der Sonne nach. Und dem Durst.',use:()=>RAUM2.vhof.raus()},
  {a:'nachbar',at:[500,380],dir:1,d:'talk',look:'Herr Kowalke. Er gießt. Er hat schon immer gegossen.',talk:async()=>{const a=await choose([['Wie stapelt man Bierkisten?',0],['Kommen Sie mit zum Maschsee?',1],['Schöner Busch.',2]]);
    await D(a==0?`nachbar: Schau doch auf den Zettel an deiner Tür. Den hat heute Morgen ein Mann mit Brille hingehängt.
     nachbar: Er hat ihn dreimal geradegerückt und dann geseufzt.`:a==1?`nachbar: Ich? Ich habe Vatertag 1987 gefeiert. Ich bin immer noch müde.`:`nachbar: Das ist kein Busch. Das war mal ein Stecken. Ich gieße nur sehr gern.`)},items:{creme14:()=>D(`nachbar: Nein danke. Ich bin aus Leder.`)}}
 ],
 async laden(k){const f=F();f.k=[...f.k,k];sfx('stempel');redraw();if(f.k.length<4)return D({p:`ich: Pils drauf. Hhhng. Das war der Aufwärmsatz.`,w:`ich: Weizen drauf. Ganz sanft. Wie ein Baby. Ein Baby mit zwanzig Flaschen.`,r:`ich: Radler drauf. Wiegt nur halb so viel. Gefühlt.`,f:`ich: Fassbrause drauf. Schnell. Bevor es jemand sieht.`}[k]);
  const o=f.k.join('');if(o=='frpw'){f.voll1=1;sfx('ding');return D(`ich: Brause, Radler, Pils, Weizen. Das STEHT! Das ist kein Stapel, das ist ein Denkmal!
    nachbar: Sieht schief aus.
    ich: Sie stehen schief, Herr Kowalke.`)}
  Spiel.wackel('ingo');await D(`ich: Vier Kisten! Fertig! Und jetzt ganz langsam loslassen ...`);sfx('krach');f.k=[];redraw();await D(o[0]!='f'?`ich: NEIN! Alles runter! Die Fassbrause muss nach GANZ UNTEN, sonst lachen sogar die Kisten.`:o.at(-1)=='r'?`ich: NEIN! Das Radler ganz oben ist höhenkrank geworden und gesprungen!`:`ich: NEIN! Das Weizen wollte direkt auf dem Pils stehen. Die zwei verstehen sich. Steht doch auf dem Zettel!`)},
 async abladen(){const f=F();if(f.voll1)return RAUM2.vhof.raus();if(!f.k.length)return D(`ich: Erst die Kisten drauf. In der richtigen Reihenfolge, von unten nach oben.`);f.k=[];sfx('stempel');redraw();await D(`ich: Alles noch mal runter. Ich nenne das Krafttraining.`)},
 async raus(){const f=F();if(!f.voll1)return D(`ich: Mit einem leeren Wagen zu den Jungs? Die schicken mich wieder nach Hause. Zu Recht.`);
  await D(`ich: Auf zum Maschsee! Nordufer, ich KOMME!
   nachbar: Und der Haustürschlüssel?
   ich: Steckt!
   nachbar: Von innen?
   ich: ... SCHÖNEN TAG NOCH, HERR KOWALKE!`);return ch(2)}
};
TIPPS2[1]=(f,h,S)=>{if(S.scene=='vhof')return ['Vier Kisten Bier stapeln',f.voll1?'Geh rechts zum Maschsee.':'Der Zettel an der Tür kennt den Plan. Von unten nach oben: Fassbrause, Radler, Pils, Weizen.'];
 if(!f.plane)return ['Den Bollerwagen finden','Zieh die Plane weg.'];if(f.rad)return ['Den Bollerwagen hochtragen','Geh durch die Tür zum Hof.'];
 return ['Das vierte Rad montieren',h('rad14f')?'Benutze das Rad mit dem Bollerwagen.':!f.hantel?(h('creme14')?'Benutze die Sonnencreme mit der Hantel.':'Das Rad steckt an der Hantel. Die Mutter sitzt fest. In der Urlaubskiste liegt etwas Schmieriges.'):h('haken')?'Benutze den Drahthaken mit dem Rad.':h('kugel')?'Zieh den Haken aus der Kugel: Kugel antippen, dann Ingo antippen.':'Ein Splint fehlt. Christbaumkugeln haben einen Haken.']};

/* ================= 2. bis 4. AM MASCHSEE ================= */
const jungs=S=>{const n=nr(S),f=S.f;if(n==2)return [{id:'hilde',x:130,y:336,dir:1},{id:'tobi',x:262,y:346,dir:1},{id:'jonas',x:356,y:342,dir:1},{id:'ginger',x:452,y:346,dir:1},{id:'schwan',x:540,y:304,dir:-1},{id:'rene',x:664,y:346,dir:-1},...(f.jensda?[{id:'jens',x:250,y:376,dir:1}]:[]),...(f.susida?[{id:'susi',x:360,y:378,dir:1}]:[])];
 const l=[{id:'tobi',x:186,y:346,dir:1},{id:'jonas',x:280,y:342,dir:1},{id:'ginger',x:376,y:346,dir:-1},{id:'susi',x:468,y:342,dir:1},{id:'jens',x:560,y:346,dir:-1},{id:'rene',x:662,y:346,dir:-1}];
 if(n==4&&f.frauen==1)l.push({id:'eis1',x:800,y:378,dir:1},{id:'eis2',x:880,y:372,dir:1});return l};
RAUM2.maschsee={musik:boxMusik,schwips:1,walk:[60,900,352,392],cast:jungs,
 async enter(){const f=F(),n=nr();if(f.i1)return;f.i1=1;await card(S_().ch);
  if(n==2)await D(`tobi: Da ist er! Und der Wagen STEHT noch! Mein Zettel hat funktioniert!
    jonas: Ingo! Pünktlich! Ist etwas passiert?
    ich: Ich bin immer pünktlich. Nur nicht immer rechtzeitig.
    ginger: Warum bist du ganz in Weiß?
    ich: Damit man mich erkennt. Das trägt heute sonst keiner.
    rene: Platz da, Männer! Ich habe die MUSIKBOX dabei! Die kommt auf den Wagen!`);
  if(n==2){await walk('rene',690,350);f.box=1;sfx('stempel');redraw();await D(`rene: Und jetzt ... Musik ab!
    box: Kapitel einundvierzig. Die Försterin blickte über den Silbersee. Sie seufzte.
    ich: Rene. Was ist DAS?
    rene: Das ist ... nicht meine Playlist.`)}
  if(n==3)await D(`rene: So. Musik läuft, Sonne scheint, alle da. Was fehlt?
    jonas: Bier. Kaltes Bier. Und danach vielleicht noch ein Bier.
    ich: Männer! Der Wagen ist OFFEN! Jeder sagt mir, was er trinkt, und ich bringe es ihm persönlich!
    tobi: Jeder sagt es auf seine Art. Du kennst uns ja.`);
  if(n==4)await D(`ich: Da bin ich wieder. Die Nachbarn sind nett. Aber denen ist leider das Essen ausgegangen.
    tobi: Einfach so?
    ich: Ganz plötzlich. Ich war sogar dabei.
    jens: Und jetzt?
    ich: Jetzt habe ich Hunger. Was habt ihr zu essen?
    jonas: Nichts. Wir dachten, du bringst was mit.
    ich: Dann nehme ich ein Bier. Und dann müssen wir REDEN. Über das Leben. Ich spüre, dass ich heute tief bin.`)},
 hs:[
  /* ---------- 2 ---------- */
  ...wenn(2,[
   {id:'box',n:'Musikbox',r:[768,118,90,66],at:[640,378],dir:1,d:'use',look:S=>S.f.musik?'Renes Musikbox. Sie spielt so laut, dass die Enten im Takt paddeln.':'Renes Musikbox. Sie liest gerade ein Hörbuch vor. Es geht um eine Försterin. Es ist ehrlich gesagt ganz spannend.',use:()=>RAUM2.maschsee.boxan(),talk:()=>D(F().musik?`box: *UFFTZ UFFTZ UFFTZ*`:`box: "Ach, Alois", flüsterte die Försterin. "Der Borkenkäfer trennt uns."`)},
   {id:'wagen',n:'Bollerwagen',r:[700,186,210,150],at:[680,380],dir:1,d:'look',look:'Vier Kisten und eine Box. Das ist kein Bollerwagen mehr, das ist Infrastruktur.',use:'Bier gibt es, wenn ALLE da sind. Das ist das Gesetz. Ich habe es selbst gemacht. Ich bereue es gerade.',take:'Erst wenn alle da sind. Ich bin stark. Ich bin stark. Ich bin stark.'},
   {id:'hutsee',n:'Sonnenhut im Wasser',if:S=>!S.f.hutda,r:[512,190,56,36],at:[520,358],d:'take',look:'Ein Sonnenhut. Er schwimmt genau hinter dem Schwan. Der Schwan weiß das.',...alle(()=>RAUM2.maschsee.schwan())},
   {id:'boote',n:'Segelboote',r:[300,176,64,60],at:[340,360],d:'look',look:'Segelboote. Menschen, die sich freiwillig ohne Bier aufs Wasser setzen.'},
   {a:'hilde',at:[206,366],dir:-1,d:'talk',look:'Eine alte Dame auf der Bank. Sie hält ein Handy ans Ohr und runzelt die Stirn.',talk:()=>RAUM2.maschsee.hilde(),items:{hut:async()=>{const f=F();drop('hut');f.hutok=1;await D(`hilde: Mein HUT! Oh, Sie sind ein Engel! Und auch genau so angezogen!
      hilde: Warten Sie, junger Mann. Ich glaube, mein Handy hängt an Ihrer Kiste da. Ich trenne das. Wo ist denn ... hier.`);sfx('ding');f.musik=1;redraw();Spiel.musik(12);await D(`rene: VERBUNDEN! Jawoll! Das ist meine Playlist! "Sommer, Sonne, Sechserpack"!
      hilde: Schade. Jetzt erfahre ich nie, ob Alois die Försterin bekommt.`);return RAUM2.maschsee.jens()},brezel:()=>D(`hilde: Lieb von Ihnen. Aber die ist für die Zähne zu jung. Oder die Zähne sind zu alt.`)}},
   {a:'schwan',at:[500,360],dir:1,d:'talk',look:'Ein Schwan. Hundert Prozent Hals und Meinung.',talk:()=>RAUM2.maschsee.schwan(),take:'Nein. Ich habe Respekt. Und zwei Hände, die ich noch brauche.',use:()=>RAUM2.maschsee.schwan(),items:{brezel:async()=>{const f=F();drop('brezel');sfx('schnatter');await D(`ich: Hier, Majestät. Eine Brezel. Ich habe nur einmal dran gerochen. Zweimal.
      schwan: *schnapp* ... *mampf* ...
      ich: Und jetzt gaaanz langsam der Hut ...`);f.hutda=1;give('hut');redraw();await D(`ich: HAB IHN! Mit zehn Fingern rein und mit zehn Fingern raus!`)}}},
   {a:'tobi',at:[312,378],dir:-1,d:'talk',look:'Tobi. Er hat Sonnencreme auf der Nase und einen Plan in der Tasche. Der Plan hat Unterpunkte.',talk:()=>D(F().musik?`tobi: Musik läuft, Wetter passt. Auf meiner Liste fehlen nur noch Jens und Susi.`:`tobi: Die Box hat sich mit einem fremden Handy verbunden. Irgendwer hier am Ufer hört gerade nichts von seinem Hörbuch.
      ich: Wer hört denn am Vatertag ein Hörbuch?
      tobi: Jemand mit Geschmack und ohne Bollerwagen.`),items:{brezel:()=>D(`tobi: Ich habe gefrühstückt. Im Gegensatz zu diesem Schwan da.`)}},
   {a:'jonas',at:[408,380],dir:-1,d:'talk',look:'Jonas. Er lächelt. Er lächelt immer. Man weiß nie, ob etwas lustig ist oder ob er einfach Jonas ist.',talk:()=>RAUM2.maschsee.brezel(),items:{brezel:()=>D(`jonas: Nein, nein. Die ist für den Schwan. Du hast es versprochen.`)}},
   {a:'ginger',at:[500,380],dir:-1,d:'talk',look:'Ginger, unser Torwart. Rote Haare, grüne Kappe, zwei Meter Reichweite. Er hält alles. Bälle, Reden und Versprechen.',talk:()=>D(`ginger: Ich halte hier die Stellung.
      ich: Welche Stellung?
      ginger: Die zwischen dir und dem Wagen. Ich soll aufpassen, dass du nicht ohne uns anfängst.`)},
   {a:'rene',at:[610,380],dir:1,d:'talk',look:'Rene. Glatze, Bart, Sonnenbrille am Kragen. Er hat einen Garten an der Ihme. Und die lauteste Box Hannovers.',talk:()=>D(F().musik?`rene: Hörst du das? Das ist BASS. Den spürt man bis in die Bratwurst.
      ich: Du hast Bratwurst?
      rene: Nein. Das sagt man so.`:`rene: Ich verstehe es nicht. Die Box sagt, sie ist mit "Hildes Handy" verbunden.
      ich: Wer ist Hilde?
      rene: Ich kenne keine Hilde. Aber Hilde hat jetzt meine Box.`)},
   {a:'jens',at:[200,384],dir:1,d:'talk',look:'Jens! In Weiß! Mit Wollmütze! Bei siebenundzwanzig Grad!',talk:()=>D(`ich: Jens, ist dir nicht warm am Kopf?
      jens: Die Mütze hält die Kälte drin.
      ich: ... Das funktioniert?
      jens: Frag mich heute Abend.`)}
  ]),
  /* ---------- 3 ---------- */
  ...wenn(3,[
   {id:'wagen',n:'Bollerwagen',r:[700,118,210,216],at:[690,382],dir:1,d:'take',look:S=>S.f.voll?'Jetzt stehen fremde Getränke auf dem Wagen. Eistee, Bowle und etwas Blaues. Der Wagen ist erwachsen geworden.':'Brause, Radler, Pils, Weizen. Für jeden das Richtige. Ich muss nur wissen, WAS.',...alle(()=>RAUM2.maschsee.zapfen())},
   {id:'links',n:'Zur Grillwiese',r:[4,190,112,110],at:[78,372],dir:-1,d:'use',exit:1,look:'Da drüben feiert eine andere Männergruppe. Und da ist RAUCH. Guter Rauch. Wurstrauch.',use:()=>RAUM2.maschsee.links()},
   ...[['tobi','v_f',[236,380],'Tobi fährt nachher noch. Mit seiner Vernunft.',`tobi: Ich muss heute noch Auto fahren. Und ich will NICHT, dass die anderen lachen.
      tobi: Du weißt, was ich meine. Ganz unten im Wagen. Pssst.`,`tobi: Leise! ... Prost. Mmh. Null Prozent. Schmeckt wie Verantwortung.`,`tobi: Das darf ich nicht. Ich fahre noch.`],
    ['jonas','v_r',[330,382],'Jonas kann sich nicht entscheiden. Er lächelt trotzdem.',`jonas: Bier oder Limo? Ich kann mich da nie entscheiden.
      ich: Dann nimm doch ein Bier.
      jonas: Nein. Das ist mein Problem. Am liebsten hätte ich immer beides. In EINER Flasche.`,`jonas: Halb Bier, halb Limo! Ich musste mich gar nicht entscheiden! Danke, Ingo.`,`jonas: Das ist ja nur EINE Sache. Da fehlt mir jetzt schon die andere.`],
    ['ginger','v_p',[428,382],'Ginger. Ein Mann, ein Tor, ein Durst.',`ginger: Was Gerades. Ohne Obst, ohne Limo, ohne Hefe. Ein Torwart braucht klare Sicht.`,`ginger: *fängt die Flasche mit einer Hand* Gehalten. Prost.`,`ginger: Da sehe ich ja nicht durch. Oder es ist Limo drin. Nein.`],
    ['susi','v_p',[520,382],'Susi. In Weiß. Ich gewöhne mich nicht daran.',`susi: Ich nehme dasselbe wie der Torwart. Rugby und Tor, das sind beides Berufe, in denen es wehtut.`,`susi: Herb und ehrlich. Wie ein Gedränge in der achtzigsten Minute.`,`susi: Ich sagte: dasselbe wie der TORWART.`],
    ['jens','v_w',[610,384],'Jens. Weißes Unterhemd, warme Mütze. Ein Mann zwischen den Jahreszeiten.',`jens: Etwas, das satt macht. Dann spare ich mir das Essen, und es ist mehr Platz für Bier.
      ich: Das ist GENIAL.
      jens: Das ist Mathematik.`,`jens: Flüssiges Brot! Mahlzeit!`,`jens: Davon wird doch keiner satt.`],
    ['rene','v_w',[610,386],'Rene wippt. Seine Box wippt mit.',`rene: Etwas Trübes. Mit viel Schaum. Wie mein Gartenteich, nur lecker.`,`rene: Trüb wie der Teich und kalt wie der Teich im Februar. Prost, Ingo!`,`rene: Viel zu klar. Da sieht man ja den Boden.`]
   ].map(([id,v,at,look,rede,ja,nein])=>({a:id,at,d:'talk',look,talk:()=>D(F()['b_'+id]?{tobi:`tobi: Sag bitte niemandem, was in meiner Flasche ist.`,jonas:`jonas: Ich bin versorgt. Halb und halb. Ich war noch nie so ausgeglichen.`,ginger:`ginger: Ich halte. Die Flasche. Mit Hingabe.`,susi:`susi: Was riecht hier eigentlich so gut? Das kommt von links.
      ich: Ich rieche es auch. Ich rieche es schon seit VIERZIG Metern.`,jens:`jens: Ich bin im zweiten Gang. Der dritte ist auch ein Weizen.`,rene:`rene: Wenn du noch Platz im Wagen hast, ich hätte da eine Bowle.`}[id]:rede),
     items:Object.fromEntries(['v_p','v_w','v_r','v_f'].map(k=>[k,async()=>{const f=F();if(f['b_'+id])return D(`ich: Der hat schon eins. Gerechtigkeit ist, wenn jeder EINS hat. Außer mir.`);if(k!==v)return D(nein);f['b_'+id]=1;drop(k);sfx('prost');await D(ja);return RAUM2.maschsee.alleda()}]))}))
  ]),
  /* ---------- 4 ---------- */
  ...wenn(4,[
   {id:'wagen',n:'Bollerwagen',r:[700,118,210,216],at:[690,382],dir:1,d:'use',look:S=>S.f.gesucht?'Kein Essen. Nur Trinken. Der Wagen hat eine klare Haltung.':'Irgendwo in diesem Wagen muss etwas Essbares sein. Ich glaube an ihn.',...alle(()=>RAUM2.maschsee.trinken())},
   {id:'see',n:'Der Maschsee',r:[130,238,300,48],at:[300,364],d:'look',look:'Der Maschsee. Er liegt da und denkt nach. Genau wie ich. Nur nasser.',talk:'Ich verstehe dich.'},
   {a:'eis1',at:[700,384],dir:1,d:'talk',look:'Sie hat ein Eis! Sie hat zwei Kugeln! Also, EIS. Zwei Kugeln EIS!',talk:()=>RAUM2.maschsee.frauen()},
   {a:'eis2',at:[700,384],dir:1,d:'talk',look:'Ihre Freundin. Sie hat auch ein Eis. Schoko, wenn ich das richtig rieche.',talk:()=>RAUM2.maschsee.frauen()},
   ...['tobi','jonas','ginger','susi','jens','rene'].map((id,i)=>({a:id,at:[[236,380],[330,382],[428,382],[520,382],[610,384],[610,386]][i],d:'talk',look:{tobi:'Tobi. Er hört mir zu. Er hat keinen Fluchtweg, hinter ihm ist der See.',jonas:'Jonas. Mit ihm kann man reden. Er nickt an den richtigen Stellen.',ginger:'Ginger. Er schaut auf das Wasser. Torwarte sind einsame Menschen.',susi:'Susi filmt. Ich weiß nicht, was. Er filmt in meine Richtung.',jens:'Jens. Unter der Mütze arbeitet es.',rene:'Rene. Er hat einen Garten. Wer einen Garten hat, hat auch Antworten.'}[id],talk:()=>RAUM2.maschsee.tief(id)}))
  ])
 ],
 async hilde(){const f=F();if(f.hutok)return D(`hilde: Mein Hut ist trocken, und ihr habt Musik. So gehört das. Und jetzt HOPP, tanzen!`);
  await D(`hilde: Hallo? Försterin? ... Seit zehn Minuten höre ich nichts mehr. Dabei war es gerade so spannend!
    ich: Sind Sie vielleicht ... Hilde?
    hilde: Woher wissen Sie das?
    ich: Ihr Hörbuch läuft auf unserer Box. Können Sie die Verbindung trennen?
    hilde: Dazu müsste ich auf das Handy schauen. Und dazu brauche ich meinen Sonnenhut. Es blendet so.
    hilde: Den hat der Wind geholt. Und jetzt hat ihn der SCHWAN.`);f.hutw=1},
 async schwan(){const f=F();if(f.hutda)return D(`schwan: *rülps*
    ich: Gesundheit.`);sfx('schnatter');await D(`schwan: CHHHHHHHHHH!
    ich: Ist ja gut! Ist ja GUT!
    ich: Der gibt nichts her. Der will etwas im Tausch. Etwas mit Teig.`)},
 async brezel(){const f=F();if(f.brezel)return D(`jonas: Du hast es versprochen, Ingo. Ich sehe dich. Ich sehe auch die Krümel.
    ich: Das sind alte Krümel.`);
  if(!f.hutw)return D(`jonas: Ich habe eine Brezel dabei. Und nein, Ingo. Ich kenne dich.`);
  await D(`ich: Jonas, ich brauche deine Brezel.
    jonas: Das glaube ich sofort. Es ist meine einzige. Wofür denn?`);
  const a=await choose([['Ich habe Hunger.',0],['Für einen Freund.',1],['Für die Wissenschaft.',2],['Für einen Schwan.',3]]);
  if(a!=3)return D(a==0?`jonas: Ingo. Du hast vor zehn Minuten meine Banane gegessen. Mit Schale.`:a==1?`jonas: Dieser Freund heißt Ingo und wiegt hundertzehn Kilo.`:`jonas: Welche Wissenschaft?
    ich: ... Brezelkunde.`);
  await D(`jonas: Für einen SCHWAN? Das ist so blöd, das kann nur wahr sein.
    jonas: Aber du musst mir etwas versprechen. Schau mir in die Augen.`);
  const b=await choose([['Ich rühre sie nicht an.',0],['Ich rieche nur ganz kurz daran.',1],['Ich esse nur den Rand.',2],['Welche Brezel?',3]]);
  if(b!=1)return D(b==0?`jonas: Dein linkes Auge hat gezuckt.
    ich: Das andere auch. Aber aus Hunger.`:b==2?`jonas: Eine Brezel besteht NUR aus Rand, Ingo.`:`jonas: Ingo, du kaust schon. Du hast sie noch gar nicht, und du KAUST schon.`);
  f.brezel=1;sfx('treffer');give('brezel');await D(`jonas: DAS war ehrlich. Hier. Nur riechen.
    ich: Und jetzt darf ich sie nicht mal essen, oder?
    jonas: Denk einfach an etwas anderes.
    ich: Ich denke an eine zweite Brezel.`)},
 async boxan(){const f=F();if(!f.musik)return D(`box: "Alois", hauchte sie, "halt mir die Motorsäge."
    rene: Sie ist mit einem fremden Handy gekoppelt. Da kann ich nichts machen. Das muss Hilde machen.`);
  if(f.jensda&&!f.susida){f.susida=1;sfx('treffer');await D(`rene: Lauter? Ingo, das hier ist Stufe zehn.
     ich: Gibt es Stufe ELF?
     rene: Es gibt Stufe elf. Aber da war ich noch nie.`);Spiel.klasse('rene','lacht',1);sfx('hupe');await wait(700);Spiel.klasse('rene','lacht',0);put('susi',880,386,-1);await walk('susi',360,378);face('susi',1);return RAUM2.maschsee.weisse()}
  return D(`box: *UFFTZ UFFTZ UFFTZ*
    ich: Das geht direkt in die Waden.`)},
 async jens(){const f=F();await wait(400);put('jens',880,386,-1);f.jensda=1;await walk('jens',250,376);face('jens',1);await D(`jens: Moin! Ich habe euch schon von der Haltestelle gehört. Wer ist die Försterin?
    ich: Jens. Du trägst WEISS.
    jens: Unterhemd, Hose, Schuhe. Meine bunten Sachen sind in der Wäsche.
    ich: ICH trage Weiß! Das war MEINE Idee!
    jens: Und die Mütze ist grün. Also petrol. Also warm.`);sfx('ring');await D(`susitel: Ingo? Hier ist Susi. Ich stehe am Nordufer, und hier ist keiner.
    ich: WIR sind am Nordufer!
    susitel: Ich sehe nur Enten und einen Minigolfplatz.
    tobi: Er ist am Südufer. Da ist er letztes Jahr auch gewesen. Bis halb vier.
    ich: Susi, folge der Musik!
    susitel: Ich höre keine.
    ich: Dann machen wir sie LAUTER!`)},
 async weisse(){const f=F();await D(`susi: Da seid ihr ja! Ich bin einfach auf das Ohrensausen zugelaufen.
    ich: ...
    susi: Was ist?
    ich: Du trägst Weiß.
    susi: Ja. Ist luftig.
    ich: JENS trägt Weiß. ICH trage Weiß. DU trägst Weiß.
    jens: Haben wir uns abgesprochen?
    susi: Nein.
    ich: Bin ich schon betrunken? Ich hatte noch GAR NICHTS!
    jonas: Drei Männer, alle in Weiß, ohne Absprache. Die Wahrscheinlichkeit liegt bei eins zu viertausend.
    ich: Das ist ein ZEICHEN! Dafür brauchen wir einen NAMEN!`);
  for(;;){const a=await choose([['"Die drei Tenöre!"',0],['"Die drei Maler ohne Farbe!"',1],['"Die drei Weißen!"',2],['"Das Ärzteteam!"',3]]);if(a==2)break;
   await D(a==0?`jens: Ich kann nicht singen.
     susi: Und du SOLLST nicht singen.`:a==1?`susi: Dann fragt uns jeder, ob wir mal eben das Wohnzimmer machen.`:`tobi: Dann kommt garantiert jemand und zeigt euch einen Ausschlag.`)}
  await D(`ich: DIE DREI WEISSEN!
    jens: Klingt gut. Klingt wie ein Western.
    susi: Klingt wie eine Waschmittelwerbung.
    ich: Die drei Weißen! Und heute schreiben wir GESCHICHTE!
    tobi: Schreibt erst mal eine Einkaufsliste. Hat eigentlich jemand etwas zu essen dabei?
    alle: ...
    jens: Susi? Hast du vielleicht mal eine Zigarette für mich? Gleich gibt es ja Bier.
    susi: Ich habe extra eine zweite Schachtel gekauft. Hier. Da steht "JENS" drauf.
    ich: Warum kaufst du dir denn keine eigenen?
    jens: Dann wäre ich ja RAUCHER.`);return ch(3)},
 async zapfen(){const f=F();if(f.voll)return D(`ich: Alle versorgt. Der Wagen ist jetzt Gemeinschaftseigentum. Und mein Magen knurrt lauter als die Box.`);
  const frei=['v_f','v_r','v_p','v_w'];const a=await choose([['Ich nehme eine Fassbrause.',0],['Ich nehme ein Radler.',1],['Ich nehme ein Pils.',2],['Ich nehme ein Weizen.',3]]);if(has(frei[a]))return D(`ich: Davon habe ich schon eins in der Hand. Eins nach dem anderen. Ich bin ein Kellner, kein Tablett.`);
  sfx('plopp');give(frei[a]);return D(`ich: Einmal, kalt, für einen Freund. Nicht für mich. Ich bin stark.`)},
 async alleda(){const f=F();if(!['tobi','jonas','ginger','susi','jens','rene'].every(i=>f['b_'+i]))return;f.voll=1;f.party=1;S_().inv=[];f.k=['f'];for(const i of ['tobi','jonas','ginger','rene'])Spiel.neu(i);f.sflasche=f.jflasche=f.flasche=1;for(const i of ['susi','jens','ingo'])Spiel.neu(i);sfx('prost');redraw();
  await D(`ich: Alle haben eins! Und ich auch! PROST, MÄNNER!
    alle: PROOOOST!
    jens: So. Ich trinke. Susi, du weißt, was das heißt.
    susi: Nummer eins. Die Schachtel hat zwanzig. Teil sie dir ein.`);feuer();await D(`jens: Ahhh. Ich rauche ja eigentlich gar nicht.
    rene: Der Wagen hat ja jetzt Platz. Darf ich meine Bowle dazustellen?
    jonas: Und meinen Eistee. Er hat vierzehn Prozent.
    ginger: Und das hier. Ich weiß nicht, was es ist. Es ist blau.
    ich: Stellt alles rauf! Mein Wagen ist euer Wagen!
    ich: ... Moment. Riecht ihr das?
    susi: Was denn?
    ich: Bratwurst. Nackensteak. Mais. Links. Hundert Meter. Der Wind kommt von Westen.
    jens: Der ist ja wie ein Hund.
    ich: Ich bin gleich wieder da.`)},
 async links(){const f=F();if(!f.voll)return D(`ich: Da drüben riecht es himmlisch. Aber erst die Jungs. Keiner soll sagen, Ingo hätte einen Kumpel verdursten lassen.`);await go('grillwiese',860,374,-1)},
 async trinken(){const f=F();if(f.frauen==1)return D(`ich: Jetzt nicht! Da laufen EISWAFFELN weg!`);
  if(!f.gesucht){f.gesucht=1;await D(`ich: Mal sehen. Flasche. Flasche. Bowle ... da schwimmt eine Erdbeere drin! *schlürf* ... Das war eine Wespe.
     ich: Kein Essen. Gar keins. Aber Bier ist auch ok.`)}
  if((f.runden||0)>(f.tief||0))return D(`ich: Ich habe noch. Erst muss ich das Gespräch zu Ende führen. Das Bier und der Gedanke müssen gleichzeitig leer sein.`);
  f.runden=(f.runden||0)+1;f.flasche=1;Spiel.neu('ingo');sfx('schluck');Spiel.schwips(f.runden);const n=f.runden;await D([`ich: *gluck* Ahhh. Und da kommt schon der erste Gedanke. Er ist groß. Ich muss ihn JONAS erzählen.`,`ich: *gluck* Bier Nummer zwei. Der Gedanke wächst. Ich brauche einen Fachmann für Wasser. RENE! Der wohnt an einem Fluss!`,`ich: *gluck* Nummer drei. Jetzt isssses so weit. Ich verstehe ALLES. Ich muss es TOBI sagen, bevor es wieder weg ist.`,`ich: *gluck* Vier. Ich binnn jetzt ... unten. Ganz unten im Denken. Da, wo nur noch JENS ist.`][n-1])},
 async tief(id){const f=F(),n=f.tief||0,w=['jonas','rene','tobi','jens'][n];if(f.frauen==1)return D(`ich: Keine Zeit! EIS!`);
  if((f.runden||0)<=n)return D(n==0?`ich: Ich will etwas Tiefes sagen, aber meine Kehle ist trocken. Erst ein Bier.`:`ich: Ich brauche Nachschub. Gedanken verdunsten so schnell bei dem Wetter.`);
  if(id!==w)return D({tobi:`tobi: Ich bin gerade beim Eincremen. Erzähl das bitte erst jemand anderem.`,jonas:`jonas: Ich denke noch über deinen ersten Satz nach. Ich bin bei der Hälfte.`,ginger:`ginger: Ich bin nur für Bälle zuständig, Ingo. Nicht für Gedanken.`,susi:`susi: Red ruhig weiter. Ich nehme alles auf. Für deine Hochzeit.`,jens:`jens: Später. Ich spare mir meinen Kopf für das Finale auf.`,rene:`rene: Sekunde, ich muss das Lied hier noch mitfühlen.`}[id]);
  const Q=[
   [`ich: Jonas. Was IST eigentlich ein See?
     jonas: Ein stehendes Gewässer.
     ich: Nein. Denk TIEFER.`,[['Ein See ist ein Loch mit Wasser drin.',0],['Ein See ist ein Fluss, der angekommen ist.',1],['Ein See ist ein Schwimmbad ohne Pommes.',2]],`jonas: ... Ein Fluss, der angekommen ist.
     jonas: Das ist ... verdammt. Das ist gut.
     ich: Ich weiß. Ich habe es auch gerade erst gehört.`,`jonas: Das ist nur richtig. Aber nicht tief.
     ich: Stimmt. Da war noch Boden.`],
   [`ich: Rene. Wenn ein See ein Fluss ist, der angekommen ist ... was ist dann die IHME?
     rene: Ein Fluss. Hinter meinem Garten.
     ich: Ja, aber was ist sie INNERLICH?`,[['Ein sehr langer, sehr dünner Teich.',0],['Nass.',1],['Ein See, der noch sucht.',2]],`rene: Ein See, der noch SUCHT ...
     rene: Mensch, Ingo. Und ich werfe da immer meinen Rasenschnitt rein.
     ich: Dann findet sie wenigstens etwas.`,`rene: Das wusste ich schon. Denk an das, was du Jonas erzählt hast. Angekommen und so.`],
   [`ich: Tobi. Pass auf. Ein See issst angekommen. Ein Flusss sucht noch. Und was issst dann ... BIER?
     tobi: Ein Getränk.
     ich: TOBI.`,[['Bier ist ein Fluss, der in MIR ankommt.',0],['Bier ist Wasser mit Abitur.',1],['Bier ist alle.',2]],`tobi: Das heißt ja ...
     ich: Ja, Tobi. ICH BIN EIN SEE.
     tobi: Ich brauche kurz einen Moment. Und vielleicht doch eine von den ANDEREN Flaschen.`,`tobi: Das ist lustig. Aber du wolltest doch auf etwas hinaus. Flüsse. Ankommen. Du.`],
   [`ich: Jennns. Ich binnn ein See.
     jens: Glückwunsch.
     ich: Und wasss ... bist dann DU?`,[['Ein Tretboot.',0],['Du bist das Ufer, Jens.',1],['Auch nass, irgendwann.',2]],`jens: Ich ... bin das Ufer?
     ich: Du hältst mich zusammen, Jens.
     jens: Ingo. Das hat noch nie jemand zu mir gesagt.
     susi: Und es wird auch nie wieder jemand sagen. Ich habe es auf Video.`,`jens: Nee. Das fühle ich nicht. Was hält denn so einen See zusammen? Drumherum?`]][n];
  await D(Q[0]);const a=await choose(Q[1]);if(a!=[1,2,0,1][n])return D(Q[3]);
  f.tief=n+1;sfx('gong');await D(Q[2]);if(f.tief<4)return;
  await D(`jens: Darauf brauche ich eine. Susi?
    susi: Nummer vier. Hier, du Ufer.`);feuer();
  await wait(400);f.frauen=1;put('eis1',60,384,1);put('eis2',110,390,1);walk('eis2',880,372);await walk('eis1',800,378);face('eis1',1);await D(`ich: Jens. JENS. Hast du das gesehen?
    jens: Zwei Spaziergängerinnen.
    ich: Mit EISWAFFELN. Und sie gehen WEG!
    susi: Ingo, nein.
    ich: Ingo, DOCH!`)},
 async frauen(){const f=F();f.lauf=1;walk('eis1',840,378);await D(`ich: HALLO! WARTET! Ich bin ein SEE!
    eis1: Bitte was?
    ich: Ich meine ...`);
  for(;;){const a=await choose([['"Hi, na wie geht\'s?"',0],['"Ich spiele übrigens Wasserball!"',1],['"Wo gibt es dieses Eis?"',2]]);
   if(a==0){await D(`eis2: Gut, danke. Und dir? Du schwankst.
      ich: Das ist der Boden.`);continue}
   if(a==1){await D(`eis1: Mit Pferden?
      ich: WARUM FRAGEN DAS IMMER ALLE?!`);continue}break}
  await D(`eis1: Ach so, EIS! Da vorn am Kiosk, hinter der Brücke. Zitrone ist schon aus.
    eis2: Du bist der Erste heute, der uns etwas Vernünftiges fragt.
    ich: Danke. Ich bin auch sehr tief.
    eis1: Schönen Vatertag noch! Und trink mal ein Wasser!`);walk('eis2',1060,372);await walk('eis1',1040,378);remove('eis1');remove('eis2');f.frauen=2;await D(`susi: Und? Nummer bekommen?
    ich: Besser. Eine WEGBESCHREIBUNG.
    tobi: Männer! Aufbruch! Wir laufen jetzt die Ihme entlang zu Renes Garten!
    ich: Wie weit ist das?
    tobi: Sieben Kilometer.
    ich: Gibt es da Essen?
    rene: Da gibt es einen GRILL.
    ich: WARUM STEHEN WIR HIER NOCH RUM?!`);return ch(5)}
};
TIPPS2[2]=(f,h)=>!f.musik?['Renes Musikbox zum Laufen bringen',h('hut')?'Gib Hilde ihren Sonnenhut.':h('brezel')?'Gib dem Schwan die Brezel.':f.hutw?'Der Schwan tauscht gegen Teig. Jonas hat eine Brezel. Sag ihm die Wahrheit: Sie ist für den Schwan, und du riechst nur kurz daran.':'Die Box hängt an einem fremden Handy. Rede mit der alten Dame auf der Bank.']:['Susi zum Nordufer locken','Benutze die Musikbox. Sie muss lauter werden.'];
TIPPS2[3]=(f,h,S)=>{if(S.scene=='grillwiese'){if(f.gegrillt)return ['Zurück zu den Wasserballern','Geh nach rechts.'];if(!f.grill)return ['R2-Bier2 öffnen','Meister Jupp kennt die Reihenfolge: erst Kälte, dann Bier, dann Feuer. Also Blau, Gelb, Rot.'];
  return ['Den Grill für dich allein haben',!f.haukeweg?(h('v_w')?'Gib Hauke das Weizen.':'Hauke will etwas Blondes, Trübes, Kaltes. Hol ein Weizen aus dem Bollerwagen.'):!f.zottelweg?(h('kappe3')?'Gib Zottel-Uwe die Badekappe.':'Zottel-Uwe will baden, aber seine Haare dürfen nicht nass werden. Frag Ginger nach einer Badekappe.'):!f.juppweg?'Rede mit Meister Jupp und löse sein Rätsel. Die Antwort ist der Teller.':'Benutze R2-Bier2.']}
 if(f.voll)return ['Dem Bratwurstduft folgen',f.zottelw&&!h('kappe3')&&!f.zottelweg?'Rede mit Ginger.':'Geh links zur Grillwiese.'];return ['Jedem das richtige Getränk bringen','Nimm Flaschen aus dem Bollerwagen. Tobi: Fassbrause. Jonas: Radler. Ginger und Susi: Pils. Jens und Rene: Weizen.']};
TIPPS2[4]=(f,h)=>f.frauen==1?['Den Eiswaffeln hinterher','Rede mit den Spaziergängerinnen. Frag nach dem Eis.']:(f.runden||0)<=(f.tief||0)?['Etwas zu essen finden. Oder ein Bier','Benutze den Bollerwagen.']:['Ein tiefgründiges Gespräch führen',['Rede mit Jonas. Ein See ist ein Fluss, der angekommen ist.','Rede mit Rene. Die Ihme ist ein See, der noch sucht.','Rede mit Tobi. Bier ist ein Fluss, der in mir ankommt.','Rede mit Jens. Er ist das Ufer.'][f.tief||0]];

/* ---------- 3. Die Nachbarn mit R2-Bier2 ---------- */
RAUM2.grillwiese={musik:13,walk:[70,900,350,392],cast:S=>{const f=S.f;return [{id:'hauke',x:f.haukeweg?416:300,y:f.haukeweg?312:346,dir:1},...(f.zottelweg&&!f.zurueck?[]:[{id:'zottel',x:200,y:344,dir:1}]),...(f.juppweg&&!f.zurueck?[]:[{id:'jupp',x:500,y:356,dir:1}]),{id:'r2',x:640,y:340,dir:1}]},
 async enter(){const f=F();if(f.i3)return;f.i3=1;await D(`ich: Was ... ist ... DAS?!
   r2: Piep. Piep-pup. *zisch*
   hauke: Das ist R2-Bier2. Unser Bollerwagen. Selbst gebaut. Er kühlt, er zapft, und er grillt.
   ich: Er GRILLT?
   zottel: Hrrrrrrrr.
   hauke: Das ist Zottel-Uwe. Er sagt, du sollst nicht so nah rangehen.
   jupp: Hungrig du bist. Riechen ich es kann.`)},
 hs:[
  {a:'r2',at:[560,372],dir:1,d:'use',look:S=>S.f.gegrillt?'Leer. Blitzblank. Ich habe sogar den Rost abgeleckt. Er war noch warm.':S.f.grill?'Die Klappe ist offen. Vierundzwanzig Würste. Sechs Steaks. Acht Maiskolben. Ich glaube, ich weine.':'R2-Bier2. Halb Roboter, halb Kühlschrank, halb Grill. Das sind drei Hälften. So gut ist er. Vorn hat er drei Knöpfe: blau mit Schneeflocke, gelb mit Bierglas, rot mit Flamme.',talk:()=>D(`ich: Hallo, kleiner Freund.
     r2: Piep-pup. Wuuuuh.
     hauke: Er sagt, du hast da Sabber am Kinn.`),use:()=>RAUM2.grillwiese.r2(),open:()=>RAUM2.grillwiese.r2(),take:()=>RAUM2.grillwiese.r2(),items:{v_w:()=>D(`r2: Piep.
     hauke: Er trinkt nicht. Er ist im Dienst.`)}},
  {id:'tisch',n:'Campingtisch',r:[370,272,142,40],at:[440,366],d:'look',look:'Teller, Besteck, Servietten. Alles bereit. Die haben sich so auf dieses Essen gefreut. Ich mich auch.'},
  {id:'schild',n:'Transparent',r:[700,188,122,38],at:[740,362],d:'look',look:'"Krieg der Biere". Seit 1999. Es gab schon neun Teile, und die ersten drei waren die besten.'},
  {id:'raus',n:'Zurück zum Wagen',r:[896,180,60,180],at:[880,374],dir:1,d:'use',exit:1,look:'Da geht es zurück zu den Jungs.',use:async()=>{const f=F();if(f.gegrillt){await D(`ich: So. Ein kleiner Snack. Jetzt habe ich richtig Hunger.`);return ch(4)}await go('maschsee',100,374,1)}},
  {a:'hauke',at:[360,374],dir:-1,d:'talk',look:'Hauke. Er trägt einen Gürtel mit einem Leuchtstab. Es ist eine Fahrradlampe. Ich sage nichts.',talk:()=>RAUM2.grillwiese.hauke(),items:{v_w:async()=>{const f=F();if(!f.grill)return D(`hauke: Später gern. Erst muss der Grill aufgehen. Sonst trinke ich auf leeren Magen, und dann erkläre ich wieder die Filme.`);drop('v_w');f.haukeweg=1;sfx('prost');await D(`hauke: Ein blondes, trübes, kaltes ... Du bist ein guter Mensch. Ich setze mich kurz. Mit Blick auf den See.
     hauke: Du passt auf den Grill auf, ja?
     ich: Ich lasse ihn nicht aus den Augen.`);await walk('hauke',416,312);face('hauke',-1)},v_p:()=>D(`hauke: Zu herb. Ich suche etwas Blondes. Trüb darf es sein.`),v_r:()=>D(`hauke: Limo? Auf welcher Seite stehst du eigentlich?`),v_f:()=>D(`hauke: Ohne Alkohol? Das ist die dunkle Seite.`)}},
  {a:'zottel',at:[256,376],dir:-1,d:'talk',look:'Zottel-Uwe. Zwei Meter zehn, davon die Hälfte Haar. Er schwitzt. Man sieht es nicht, man ahnt es.',talk:()=>RAUM2.grillwiese.zottel(),items:{kappe3:async()=>{const f=F();if(!f.grill)return D(`zottel: Hrr.
     hauke: Er badet erst, wenn der Grill an ist. Er ist sehr ordentlich.`);drop('kappe3');f.zottelweg=1;Spiel.neu('zottel');await D(`zottel: HRRRRRRAAAH!
     hauke: Er sagt, du hast sein Leben gerettet. Und er geht jetzt baden.`);await walk('zottel',-120,350);remove('zottel');sfx('platsch');await wait(500);await D(`hauke: Da war er schon drin. Der Maschsee ist gerade zehn Zentimeter gestiegen.`)}}},
  {a:'jupp',at:[548,376],dir:-1,d:'talk',look:'Meister Jupp. Einen Meter fünfundzwanzig, geschätzt neunhundert Jahre alt. Er redet rückwärts. Vielleicht denkt er auch so.',talk:()=>RAUM2.grillwiese.jupp()}
 ],
 async hauke(){const f=F();if(f.gegrillt)return D(`hauke: Vierundzwanzig Würste. VIERUNDZWANZIG.`);if(f.haukeweg)return D(`hauke: Herrlich. Trüb wie der Himmel über Tatooi... über Laatzen.`);
  if(!f.grill)return D(`hauke: Wir haben ein Problem. R2 hat die Klappe zugemacht und ist beleidigt. Unser ganzes Essen ist da drin!
     ich: EUER GANZES ESSEN IST DA DRIN?!
     hauke: Man muss drei Knöpfe in der richtigen Reihenfolge drücken. Die weiß nur Meister Jupp. Aber der sagt es so komisch.`);
  return D(`hauke: Finger weg vom Grill! Das ist genau abgezählt. Ich bleibe hier stehen, bis alles fertig ist.
     ich: Und wenn du Durst bekommst?
     hauke: Dann hätte ich gern etwas Blondes. Trüb. Kalt. Aber so etwas haben wir nicht.`)},
 async zottel(){const f=F();if(f.zottelweg)return D(`zottel: Hrrrrr. *tropf*
    hauke: Er fragt, wo sein Steak ist.`);f.zottelw=1;await D(`zottel: Hrrrrr. Hrrr-hrr. Rrraaaah.
    hauke: Er sagt, ihm ist heiß. Er würde gern baden. Aber wenn sein Fell ... wenn seine HAARE nass werden, dauert das Föhnen bis Donnerstag.
    ich: Und eine Badekappe?
    zottel: Hrr?
    hauke: So große gibt es nicht. Die müsste ja einem Torwart passen.`)},
 async jupp(){const f=F();if(f.gegrillt)return D(`jupp: Gegessen du hast. Alles du hast.`);if(!f.grill)return D(`jupp: Die Knöpfe du suchst. Hmm.
    jupp: Vor dem Feuer das Bier kommt. Vor dem Bier die Kälte kommt.
    ich: Also ... Moment ... Kälte zuerst?
    jupp: Nicht ganz so dumm wie breit du bist.`);
  await D(`jupp: Vorbei an mir du nicht kommst. Ein Rätsel zuerst du lösen musst.
    jupp: Voll ich komme. Leer ich gehe. Rund ich bin. Geliebt von dir ich werde. Was ich bin?`);
  const a=await choose([['Ein Bierfass?',0],['Der Mond?',1],['Ein Teller!',2],['Mein Trainer?',3]]);
  if(a!=2)return D(a==0?`jupp: Nah du bist. Aber vom Fass man nicht ISST.`:a==1?`jupp: Zu tief du denkst. Mit dem Magen denken du musst.`:`jupp: Hihihi. Nein. Aber ausrichten ich es ihm werde.`);
  f.juppweg=1;sfx('treffer');await D(`jupp: Ein TELLER! Richtig das ist! Auf diese Antwort neunhundert Jahre ich gewartet habe!
    jupp: Ein Nickerchen ich jetzt mache. Hinter dem Baum. Weit weg vom Grill.`);await walk('jupp',-80,372);remove('jupp')},
 async r2(){const f=F();if(f.gegrillt)return D(`r2: Piep.
    ich: Pssst. Du hast nichts gesehen.`);
  if(!f.grill){const n={b:'Blau',g:'Gelb',r:'Rot'};let o='';for(let i=0;i<3;i++){const a=await choose(Object.entries(n).map(([k,t])=>[t,k]));o+=a;sfx('klopf2')}
   if(o!='bgr'){sfx('piep');return D(`r2: PIEP-PUP-PRRRRT!
      hauke: Oh. Das war ein sehr unanständiges Wort.
      ich: Falsche Reihenfolge. Jeder Knopf hat ein Bild. Vielleicht weiß der kleine Alte mehr.`)}
   f.grill=1;sfx('piep');Spiel.neu('r2');redraw();await D(`r2: Piep-pup-TADAAAA!
      hauke: Die Klappe ist AUF! Der Grill ist AN! Du hast uns gerettet!
      ich: Gern geschehen. Dann würde ich jetzt ...
      hauke: Finger weg. Das ist genau abgezählt. Vierundzwanzig Würste, sechs Steaks, acht Maiskolben. Für uns drei.
      ich: Für DREI?
      zottel: Hrrrr.
      ich: Denk nach, Ingo. Drei Wächter. Ein Grill. Die müssen alle mal kurz weg.`);return}
  if(!f.haukeweg||!f.zottelweg||!f.juppweg)return D(!f.haukeweg?`hauke: Hey! Ich sehe dich!`:!f.zottelweg?`zottel: HRRRRR!
    ich: Ich wollte nur gucken, ob er warm ist.`:`jupp: Schnell deine Hand ist. Schneller mein Stock ist. *TOCK*
    ich: AUA!`);
  f.mampf=1;Spiel.neu('ingo');await D(`ich: Hauke schaut auf den See. Uwe ist IM See. Jupp schläft. Und ich bin ganz allein mit vierundzwanzig Würsten.
    ich: Nur EINE. Zum Probieren.`);for(let i=0;i<3;i++){sfx('mampf');Spiel.wackel('ingo');await wait(650)}await D(`ich: Die war ja winzig. Noch eine.`);for(let i=0;i<4;i++){sfx('mampf');Spiel.wackel('ingo');await wait(500)}
  await card(0,'Vier Minuten später');f.gegrillt=1;f.mampf=0;f.zurueck=1;Spiel.neu('ingo');Spiel.neu('r2');redraw();put('zottel',-60,350,1);put('jupp',-90,372,1);walk('jupp',470,362);walk('hauke',330,346);await walk('zottel',220,346);face('hauke',1);await D(`hauke: So, Männer, jetzt wird gegess... WO IST DAS ESSEN?!
    ich: Welches Essen?
    hauke: VIERUNDZWANZIG WÜRSTE!
    ich: Komisch. Eben waren sie noch da. Vielleicht hat R2 ...
    r2: Piep. Piep-pup. *surrr*
    box: "Die war ja winzig. Noch eine."
    ich: Er hat das AUFGENOMMEN?!
    hauke: Er nimmt alles auf. Er ist sehr gewissenhaft.
    zottel: HRRRRRRRRRAAAAAAH!
    jupp: Laufen du solltest.`)}
};
/* Die Badekappe: Ginger rückt sie erst heraus, wenn Zottel-Uwe sie braucht */
{const m=RAUM2.maschsee.hs.find(h=>h.a==='ginger'&&h.items?.v_p),alt=m.talk;m.talk=async()=>{const f=F();if(f.zottelw&&!f.kappe3){f.kappe3=1;sfx('plopp');give('kappe3');return D(`ich: Ginger, du hast doch diese riesige Badekappe.
   ginger: Die Torwartkappe. Sonderanfertigung. Darin habe ich schon mal Kartoffelsalat transportiert.
   ich: Kann ich die leihen? Für einen Mann mit sehr viel Haar.
   ginger: Nimm. Aber sag ihm das mit dem Kartoffelsalat nicht.`)}return alt()}
 const w=RAUM2.maschsee.hs.find(h=>h.id==='wagen'&&h.d==='take'&&String(h.use).includes('zapfen'));w.use=w.take=w.open=()=>{const f=F();if(f.voll&&f.grill&&!f.haukeweg&&!has('v_w')){sfx('plopp');give('v_w');return D(`ich: Blond, trüb, kalt. Ein Weizen. Hier hinten war noch eins versteckt. Für Hauke. Es ist eine INVESTITION.`)}return RAUM2.maschsee.zapfen()}}

/* ================= 5. HIER? ================= */
RAUM2.berg={musik:boxMusik,walk:[70,620,366,392],cast:S=>{const o=S.f.oben||0;return [{id:'susi',x:110,y:352,dir:1},{id:'jens',x:200,y:350,dir:-1},{id:'ginger',x:[300,440,620][o],y:[344,340,318][o],dir:1},{id:'tobi',x:[610,720,880][o],y:[338,316,262][o],dir:-1},{id:'jonas',x:[690,800,940][o],y:[322,288,246][o],dir:-1},{id:'rene',x:S.f.reneab?[790,880,820][o]:440,y:S.f.reneab?[290,262,276][o]:373,dir:-1}]},
 async enter(){const f=F();if(f.i1)return;f.i1=1;await card(S_().ch);await D(`tobi: Der Lindener Berg. Danach geht es nur noch bergab.
   jonas: Das sagt man über vieles.
   rene: Ich bleibe oben auf dem Wagen sitzen. Einer muss die Musik festhalten.
   ich: Alle zusammen! Einer zieht, einer schiebt, einer motiviert!
   susi: Jens, habe ich dir eigentlich schon von dem Spiel gegen Hinterhausen erzählt?
   jens: Nein. Aber ich habe Zeit.
   ich: Und ihr zwei?
   susi: Gleich! Ich bin erst in der dritten Minute!`)},
 hs:[
  {id:'wagen0',n:'Bollerwagen',if:S=>!S.f.oben,r:[330,250,230,122],at:[300,384],dir:1,d:'use',look:'Der Wagen. Er steht am Berg und hat keine Lust. Ich verstehe ihn.',...alle(()=>RAUM2.berg.schieben()),items:{stein14:()=>RAUM2.berg.keil()}},
  {id:'wagen1',n:'Bollerwagen',if:S=>S.f.oben==1,r:[480,216,230,140],at:[440,378],dir:1,d:'use',look:'Halbe Strecke. Der Stein hält den Wagen. Der Stein ist heute der beste Mann.',...alle(()=>RAUM2.berg.schieben())},
  {id:'stein',n:'Dicker Stein',if:S=>!S.f.stein,r:[280,320,62,34],at:[270,374],dir:1,d:'take',look:'Ein dicker Stein. Liegt einfach nur da. Könnte so viel mehr sein.',...alle(hol('stein14','stein',`ich: Komm mit, Stein. Heute wirst du jemand.`,''))},
  {id:'schild',n:'Wegweiser',r:[768,116,144,42],at:[600,372],d:'look',look:'"Ihme, sieben Kilometer." Da hat jemand mit Filzstift druntergeschrieben: "Mit Pausen zwölf."'},
  {a:'rene',at:[300,386],dir:1,d:'talk',look:S=>S.f.reneab?'Rene läuft. Zu Fuß. Er schaut, als hätte er das im Urlaub zuletzt gemacht.':'Rene thront auf dem Wagen. Wie ein König. Ein schwerer König.',talk:()=>RAUM2.berg.rene()},
  {a:'ginger',at:[260,380],dir:1,d:'talk',look:'Ginger steht hinten und hält den Wagen. Er ist Torwart. Er kann nicht anders.',talk:()=>RAUM2.berg.takt()},
  {a:'tobi',at:[560,380],dir:1,d:'talk',look:'Tobi zieht vorn. Man sieht die Ader an seiner Stirn. Sie hat einen eigenen Puls.',talk:()=>D(`tobi: Ich ziehe! Jonas zieht! Aber wir ziehen nie gleichzeitig!
     jonas: Ich ziehe bei "zwei".
     tobi: Ich ziehe bei "drei"!
     ich: Und bei was schiebt Ginger?
     tobi: Frag ihn. Er hat Taktgefühl. Er war mal im Spielmannszug.`)},
  {a:'jonas',at:[600,384],dir:1,d:'talk',look:'Jonas zieht mit. Er rechnet dabei den Steigungswinkel aus. Das macht es nicht leichter.',talk:()=>D(`jonas: Zwölf Prozent Steigung. Und hinten fehlt ein Keil. Sobald wir Pause machen, rollt er zurück.
     ich: Ein Keil?
     jonas: Irgendetwas Schweres, Dickes, das sich nicht bewegt.
     ich: Warum schauen mich jetzt alle an?`)},
  {a:'susi',at:[166,384],dir:-1,d:'talk',look:'Susi erzählt. Mit beiden Händen. Es geht um ein Gedränge.',talk:()=>D(`susi: ... und dann lag da ein OHR, Jens!
     jens: Nein!
     susi: DOCH! Und es war nicht mal unseres!
     ich: Könnt ihr kurz mit anpacken?
     susi: Sofort. Es ist gerade erst Halbzeit.`)},
  {a:'jens',at:[256,388],dir:-1,d:'talk',look:'Jens hört zu. Er trinkt dabei. Er kann das gleichzeitig.',talk:()=>D(`jens: Ich helfe gleich. Aber ich bin so VOLL. Da passt kein Tropfen mehr rein.
     ich: Dann mach eine Pause.
     jens: Ich denke eher an ... Platz schaffen.`)}
 ],
 async rene(){const f=F();if(f.reneab)return D(`rene: Ich laufe. Ich LAUFE, Ingo. Das wird ein Nachspiel haben. In den Waden.`);
  await D(`ich: Rene, du musst da runter. Du bist zu schwer.
    rene: Ich bin nicht schwer. Ich bin DICHT.`);const a=await choose([['Runter da, oder ich trage dich.',0],['Oben wartet jemand mit Kuchen.',1],['Die Box klingt besser, wenn du davorstehst.',2]]);
  if(a!=2)return D(a==0?`rene: Versprochen? Dann bleibe ich erst recht sitzen.`:`rene: Kuchen? Dann bringt ihn mir doch runter.`);
  f.reneab=1;sfx('plopp');Spiel.neu('rene');await walk('rene',790,290);face('rene',-1);await D(`rene: Moment mal. Du meinst wegen der Akustik? ... STIMMT! Von hier kommt der Bass viel runder!
    ich: Siehst du. Und jetzt bleib da stehen. Und immer schön vor dem Wagen herlaufen.`)},
 async takt(){const f=F();if(f.takt)return D(`ginger: Hau ... RUCK. Hau ... RUCK. Ich träume davon schon.`);await D(`ginger: Jeder schiebt, wann er will. So wird das nichts. Wir brauchen einen Ruf.
    ich: Was ruft man denn da?`);const a=await choose([['"Eins, zwei, drei und dann irgendwann!"',0],['"Hau ... RUCK!"',1],['"Haha ... HIHI!"',2]]);
  if(a!=1)return D(a==0?`ginger: Bei "irgendwann" schieben dann alle. Aber jeder an einem anderen Tag.`:`ginger: Ingo. Da schiebt keiner. Da gehen alle nach Hause.`);f.takt=1;sfx('treffer');await D(`ginger: Hau RUCK! Das ist es! Kurz, klar, männlich!
    ginger: HÖRT IHR DAS? BEI "RUCK" WIRD GESCHOBEN!`)},
 async keil(){const f=F();if(f.keil)return;f.keil=1;drop('stein14');sfx('stempel');redraw();await D(`ich: Den Stein lege ich hinters Rad. Und wenn der Wagen hält, rücke ich ihn nach. Wie ein Türstopper, nur mit Ehrgeiz.`)},
 async schieben(){const f=F();if(!f.reneab){Spiel.wackel('ingo');return D(`ich: Hhhhhhng! ... Keinen Millimeter!
    rene: Ihr macht das super! Von hier oben sieht das sehr sportlich aus!
    ich: Da oben sitzen hundertfünfzehn Kilo Rene.`)}
  if(!f.takt){sfx('quietsch');return D(`ich: Und ... LOS!
    tobi: Jetzt?
    jonas: Jetzt!
    ginger: War das schon?
    ich: Der Wagen hat kurz gezuckt. Aus Mitleid. Wir brauchen einen TAKT.`)}
  if(!f.keil){await D(`ginger: Hau ... RUCK!`);sfx('quietsch');Spiel.wackel('ingo');Spiel.wackel('ginger');await wait(500);return D(`ich: Er rollt! Kurz verschnaufen ...
    jonas: NICHT verschnaufen!
    ich: ... Er rollt wieder runter. Genau dahin, wo er war. Wir brauchen etwas hinter dem Rad.`)}
  f.oben=(f.oben||0)+1;const o=f.oben;sfx('stempel');await D(`ginger: Hau ... RUCK! Hau ... RUCK!`);redraw();walk('ginger',[300,440,620][o],[344,340,318][o]);walk('tobi',[610,720,880][o],[338,316,262][o]);walk('jonas',[690,800,940][o],[322,288,246][o]);await walk('rene',[790,880,820][o],[290,262,276][o]);for(const i of ['tobi','jonas','rene'])face(i,-1);
  if(o==1)return D(`ich: Halbe Strecke! Der Stein hält! Guter Stein!
    tobi: Noch einmal! Und diesmal atmen wir dabei!`);
  await D(`tobi: OBEN! Wir sind OBEN!
    jonas: Und ab hier rollt er von allein!
    rene: HINTERHER! Die Bowle!
    ich: Lauft vor! Ich hole die zwei Quasselstrippen!`);for(const i of ['ginger','tobi','jonas'])walk(i,1080,210);await walk('rene',1080,210);for(const i of ['ginger','tobi','jonas','rene'])remove(i);f.oben=3;
  await D(`susi: ... und SO haben wir in Hinterhausen verloren. Achtzig Minuten, und ich weiß noch jede einzelne.
    jens: Wahnsinn. Und wo sind die anderen?
    ich: Weg. Über den Berg. Mit dem Wagen. Mit dem BIER.
    susi: Die holen wir locker ein. Nur kurz hinsetzen.`);S_().ctrl='jens';f.pennt5=1;f.musik=0;await go('wiese5',500,372,1)}
};
DEKO.berg=(alt=>S=>S.f.oben>2?alt({...S,f:{...S.f,oben:2}}).slice(-1):alt(S))(DEKO.berg);
RAUM2.wiese5={musik:11,walk:[70,900,356,392],cast:S=>[{id:'ingo',x:270,y:350,dir:-1},{id:'susi',x:400,y:344,dir:1}],
 async enter(){const f=F();if(f.i2)return;f.i2=1;await D(`ingo: Nur ... ganz kurz ... die Augen ... chrrrrrrr.
   susi: Und weg ist er.
   ich: Susi, mir ist schlecht.
   susi: Zu viel Sonne?
   ich: Zu viel BIER. Ich bin randvoll. Da passt nichts mehr rein. Und der Tag ist noch so lang!
   susi: Dann hör halt auf zu trinken.
   ich: Das ist keine Lösung. Das ist Aufgeben. Ich muss nur kurz ... Platz schaffen. Da hinten ist ein Gebüsch.`)},
 hs:[
  {id:'busch',n:'Gebüsch',r:[618,244,222,84],at:[620,366],dir:1,d:'use',look:S=>S.f.platz?'Das arme Gebüsch. Ich schicke ihm eine Karte.':'Ein Gebüsch. Diskret, blickdicht, ahnungslos.',use:()=>RAUM2.wiese5.busch(),open:()=>RAUM2.wiese5.busch(),talk:'Es tut mir jetzt schon leid.'},
  {id:'schuh',n:'Ingos Schuh',if:S=>!S.f.schuhweg,r:[446,324,54,34],at:[520,376],dir:-1,d:'use',look:'Ingos Schuh. Er hat ihn im Schlaf ausgezogen. Die Blumen drumherum haben sich weggedreht.',...alle(()=>RAUM2.wiese5.schuh())},
  {id:'radler',n:'Warmes Radler',r:[536,340,52,34],at:[520,384],dir:1,d:'use',look:'Ein Radler. Es liegt seit drei Stunden in der Sonne. Man könnte darin baden.',...alle(()=>RAUM2.wiese5.radler())},
  {id:'blumen',n:'Blumen',r:[830,330,100,56],at:[800,376],d:'look',look:'Blümchen. Ganz friedlich. Die haben keine Ahnung, was für ein Tag heute ist.',take:'Die lasse ich stehen. Man braucht auch schöne Erinnerungen.'},
  {a:'ingo',at:[400,384],dir:-1,d:'talk',look:'Ingo schläft auf der Wiese. Zwei Käfer haben angefangen, ihn zu vermessen.',talk:()=>RAUM2.wiese5.wecken(),use:()=>RAUM2.wiese5.wecken(),take:'Hundertzehn Kilo Schlaf. Nein.'},
  {a:'susi',at:[456,378],dir:-1,d:'talk',look:'Susi. Er spielt Rugby. Er kennt Stellen am Körper, von denen Ärzte nur gelesen haben.',talk:()=>RAUM2.wiese5.susi()}
 ],
 zaehl(k){const f=F();if(!f[k]){f[k]=1;f.vers=(f.vers||0)+1}},
 async busch(){const f=F();if(f.platz)return D(`ich: Nein. Da gehe ich nicht mehr hin. Da gehe ich NIE mehr hin.`);RAUM2.wiese5.zaehl('v1');await D(`ich: Also gut. Altes Hausmittel. Finger in den Hals und ...
    ich: Hrrrk ... hrrrrk ... nein. Nichts. Kitzelt nur.
    susi: Alles klar da drüben?
    ich: MEIN HALS IST ZU HÖFLICH!`)},
 async schuh(){const f=F();if(f.platz)return D(`ich: Das brauche ich jetzt nicht mehr. Keiner braucht das.`);RAUM2.wiese5.zaehl('v2');Spiel.wackel('jens');await D(`ich: Einmal tief einatmen ...
    ich: ... Ich habe meine Großmutter gesehen. Sie hat gewinkt.
    ich: Aber schlecht ist mir immer noch genau gleich. Mein Magen hat sich nur tot gestellt.`)},
 async radler(){const f=F();if(f.platz)return D(`ich: Warmes Radler. Nein. Platz ist kostbar.`);RAUM2.wiese5.zaehl('v3');sfx('schluck');await D(`ich: Ein Schluck warmes Radler. Das MUSS wirken.
    ich: *gluck* ... Hm. Schmeckt wie ein Freibad, in dem ein Zitronenkuchen ertrunken ist.
    ich: ... Und ich mag es. Was stimmt nicht mit mir?`)},
 async susi(){const f=F();if(f.platz)return D(`susi: Geht es dir besser?
    ich: Ich bin ein neuer Mensch. Mit viel Platz.
    susi: Dann weck Ingo. Ich gehe da nicht ran. Er schlägt im Schlaf Flanken.`);
  if((f.vers||0)<2)return D(`ich: Susi, ich kriege es nicht hin.
    susi: Probier halt noch etwas anderes. Ich bin Rugbyspieler, kein Apotheker.`);
  await D(`ich: Susi. Ich habe alles versucht. Es geht nicht. Du kennst dich doch aus mit ... Körpern.
    susi: Na gut. Einen Trick gibt es. Hat mir mal ein Pfeiler aus Nordzipfel gezeigt.
    susi: Da oben, knapp über dem Brustbein, da ist so eine Stelle.
    ich: Wo? Hier?
    susi: Höher.
    ich: Hier?
    susi: Nein, mehr in der Mitte. Und dann nur GANZ leicht ...
    ich: Ach so! Du meinst HIE`);sfx('wuerg');Spiel.wackel('jens');await wait(200);await walk('jens',690,352);Spiel.klasse('jens','redet',1);sfx('wuerg');await wait(1300);Spiel.klasse('jens','redet',0);f.platz=1;redraw();await D(`ich: ... r?
    susi: Ja. Genau da.
    susi: So schnell habe ich das noch nie gesehen. Du warst noch nicht mal mit dem WORT fertig.
    ich: ... Susi?
    susi: Ja?
    ich: Ich habe wieder PLATZ!
    susi: Ich bin so stolz auf dich. Komm mir bitte nicht zu nah.`);await walk('jens',520,374);await D(`ich: Jetzt hätte ich gern eine Zigarette.
    susi: Nummer sieben. Ich werfe sie dir rüber.`);feuer();await D(`ich: Du bist ein guter Freund, Susi. Ein Freund mit Feuerzeug.`)},
 async wecken(){const f=F();if(!f.platz)return D(`ingo: Chrrrrr ... ich bin ein See ... chrrrrr ...
    ich: Den lasse ich noch liegen. Erst muss ich mein eigenes Problem lösen.`);
  await D(`ich: Ingo! Aufstehen! Die anderen sind schon über alle Berge. Also über den einen.
    ingo: Chrrrrr.
    ich: Man muss ihm das richtige Wort ins Ohr flüstern.`);
  for(;;){const a=await choose([['"Training!"',0],['"Kniebeugen!"',1],['"Döner!"',2],['"Salat!"',3]]);if(a==2)break;await D(a==0?`ingo: Chrrr ... bin krank ... chrrr ...`:a==1?`ingo: Chrrr ... mache ich gerade ... innerlich ... chrrr ...`:`ingo: Chrrr ... nein ... NEIN ... chrrr ...
     ich: Jetzt hat er einen Albtraum.`)}
  f.pennt5=0;f.schuhweg=1;Spiel.neu('ingo');redraw();sfx('treffer');await D(`ingo: WO?!
    susi: Er steht! Er hat sich gar nicht bewegt, er war einfach plötzlich SENKRECHT!
    ich: Am Schwarzen Bär. Da gibt es den besten.
    ingo: Warum riecht es hier so komisch?
    ich: Das ist das Gebüsch.
    ingo: Dann los! Wo sind die anderen?
    susi: Weg. Schon lange.
    ingo: Egal! Die drei Weißen brauchen keinen Wagen! Die drei Weißen brauchen DÖNER!`);return ch(6)}
};
TIPPS2[5]=(f,h,S)=>{if(S.scene=='berg')return ['Den Wagen den Berg hochschaffen',!f.reneab?'Rene muss vom Wagen. Erzähl ihm etwas über den Klang seiner Box.':!f.takt?'Alle müssen gleichzeitig schieben. Rede mit Ginger: Hau ruck!':!f.keil?(h('stein14')?'Benutze den Stein mit dem Bollerwagen.':'Der Wagen rollt zurück. Nimm den dicken Stein.'):'Benutze den Bollerwagen.'];
 if(f.platz)return ['Ingo wecken','Rede mit Ingo. Das Zauberwort ist "Döner".'];return ['Platz für mehr Bier schaffen',(f.vers||0)<2?'Probier mehrere Hausmittel: das Gebüsch, Ingos Schuh, das warme Radler.':'Frag Susi um Rat.']};
