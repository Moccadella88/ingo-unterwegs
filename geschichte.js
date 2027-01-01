/* GESCHICHTE: das Gerüst für alle Welten. Die Level selbst stehen je Welt in einer eigenen Datei (steintor.js ...).
   D(`figur: Text`) spricht Zeile für Zeile. "ich:" ist die gerade gespielte Figur.
   Hotspot: n Name, r [x,y,b,h] oder a Figur, at Standort, d Standardaktion, exit Ausgang,
   look/talk/take/use/open = Text oder Funktion, items = Gegenstand benutzen, if = nur wenn. */
const S_=()=>Spiel.S, F=()=>Spiel.S.f;
const {D,say,walk,face,put,remove,wait,choose,give,drop,go,card,redraw,sfx,has}=Spiel;

const KAPITEL=[], STORYS=[], RAEUME={}, KOMBI={}, SELBST={};
/* Meldet eine Welt an. Kapitel zählen in jeder Welt ab 1.
   t Name, kapitel [LEVEL(...)], raeume, tipp(S,nr) => [Ziel, Lösung], optional kombi und selbst.
   Reihenfolge der Welten = Reihenfolge der Dateien in index.html. Neue Welten hinten anhängen, sonst passen alte Spielstände nicht. */
function WELT(w){const von=KAPITEL.length+1;KAPITEL.push(...w.kapitel);STORYS.push({t:w.t,von,bis:KAPITEL.length,tipp:w.tipp,ende:w.ende});
 Object.assign(RAEUME,w.raeume);Object.assign(KOMBI,w.kombi);Object.assign(SELBST,w.selbst)}
const LEVEL=(t,scene,ctrl,inv,x,y,dir,f={})=>({t,s:{scene,ctrl,inv,pos:{x,y,dir},f}});
const welt=()=>STORYS.find(s=>S_().ch>=s.von&&S_().ch<=s.bis);
/* Nummer des Kapitels in seiner Welt */
const nr=(S=S_())=>S.ch-STORYS.find(s=>S.ch>=s.von&&S.ch<=s.bis).von+1;
const tipp=S=>STORYS.find(s=>S.ch>=s.von&&S.ch<=s.bis).tipp(S,nr(S));
/* Kapitel n der laufenden Welt starten */
const ch=n=>Spiel.kapitel(welt().von+n-1);

/* ---------- Helfer für Level ---------- */
/* Hotspots, die es nur in Kapitel n dieser Welt gibt: ...wenn(2,[{...},{...}]) */
const wenn=(n,l)=>l.map(h=>({...h,if:h.if?S=>nr(S)===n&&!!h.if(S):S=>nr(S)===n}));
/* Gegenstand einmal aufheben: ...alle(hol('ding','merker','ich: Text beim Nehmen','ich: Text danach')) */
const hol=(i,k,t,z)=>async()=>{const f=F();if(f[k])return D(z);f[k]=1;sfx('plopp');give(i);redraw();return D(t)};
const alle=fn=>({use:fn,take:fn,open:fn});

/* ---------- Standardantworten ---------- */
const FLOSKELN={
 look:['Ja. Das ist eindeutig da.','Bemerkenswert unbemerkenswert.','Habe ich gesehen. War okay.'],
 talk:['Es schweigt mich an. Kenn ich von Familienfeiern.','Hallo? ... Unhöflich.','Ich warte lieber, bis es anfängt.'],
 take:['Tragen könnte ich es. Aber wohin damit?','Das ist festgeschraubt. Ich könnte trotzdem. Aber dann fehlt der Wand etwas.','Lieber nicht. Das vermisst bestimmt jemand.'],
 use:['Ich wüsste nicht, wie. Und ich will es nicht googeln.','Das funktioniert so nicht. Wie das meiste.','Nein. Das endet nur wieder mit einer Rechnung.'],
 open:['Geht nicht auf. Geht nicht zu. Ist einfach.','Mit Gewalt ginge es. Mit Gewalt geht fast alles.'],
 item:['Diese beiden Dinge wollen nicht zusammen sein. Ich respektiere das.','Kreativ. Falsch, aber kreativ.','Wenn das die Lösung wäre, würde ich das Spiel zurückgeben.']
};
