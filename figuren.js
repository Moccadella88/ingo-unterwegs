/* FIGUREN UND GEGENSTÄNDE
   ------------------------------------------------------------------
   Neue Figur: hier eine Zeile ergänzen. Alle Felder stehen in README.md.
   Eigene Bilder einsetzen: bei der Figur `bild` ergänzen, z. B.
     ingo: { name:'Ingo', bild:'figuren/ingo.png', ... }
   Das Bild sollte freigestellt sein (PNG/WebP mit Transparenz), die
   ganze Figur zeigen und nach RECHTS schauen. Optional:
     bildRede: 'figuren/ingo-redet.png'   (wechselt beim Sprechen)
     bildGeh:  'figuren/ingo-geht.png'    (wechselt beim Gehen)
   `h` ist die Größe. Maßstab: h 1.04 entspricht 1,86 m (Susi), h .995 entspricht 1,78 m (Ingo). */
const FIGUREN = {
  /* 1,78 m, 110 kg, sehr muskulös: "quadratisch, praktisch, Ingo" */
  ingo: { name:'Ingo', farbe:'#ffd84a', haut:'#dc9d74', haar:'#211815', kopf:'ingo', breit:1, kante:'#2a1c17', brauen2:4.6, wange:'#d9654a', auge:'#7a6244', lippe:'#c4705f', schmunzelt:1,
          oben:'#f6c81e', unten:'#1d1c23', schuh:'#ece8de', tshirt:1, shorts:1, turnschuh:1, offen:8, dick:1.52, muskel:1.62, bein:1.34, nacken:1, h:.995,
          /* Schrift bleibt lesbar, wenn die Figur nach links schaut (Regel ".links .fig text" in stil.css) */
          extra:'<g transform="translate(9 -104)"><g font-family="Arial,Helvetica,sans-serif" font-weight="900" text-anchor="middle" fill="#17161c"><text font-size="10.5" textLength="34" lengthAdjust="spacingAndGlyphs">JACK &amp;</text><text y="12" font-size="10.5" textLength="34" lengthAdjust="spacingAndGlyphs">JONES</text></g></g>',
          selbst:'Quadratisch, praktisch, Ingo.' },
  /* 1,86 m, 100 kg, athletisch. Susi ist ein Mann, "Susi" ist sein Spitzname: im Text immer "er". */
  susi: { name:'Susi', farbe:'#7fe3ff', haut:'#e9a983', haar:'#33221b', kopf:'susi', vollbart:'#5f3b27', lacht:1, brauen2:4, auge:'#5b86a8', lippe:'#c4705f',
          oben:'#1f1e26', unten:'#3f6390', schuh:'#d8d2c4', tshirt:1, dick:1.2, muskel:1.24, bein:1.12, nacken:1, h:1.04,
          selbst:'Susi. Steht so nicht im Ausweis, sagt aber jeder.' }
};
/* KLEID: Kleidung je nach Spielstand, z. B. KLEID.ingo = S => S.f.nass ? {oben:'#556677'} : {} */
const KLEID = {};

/* GEGENSTÄNDE: n = Name, look = Text (oder Funktion), i = Symbol (48x48)
   Beispiel: schluessel:{n:'Schlüssel',look:'Passt bestimmt irgendwo.',i:'<circle .../>'} */
const DINGE = {};
