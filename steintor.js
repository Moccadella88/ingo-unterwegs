/* WELT 1: Steintor
   Kapitel 1 ist die begehbare Startszene. Die eigentlichen Level kommen von Christopher und werden hier als weitere LEVEL(...) und Räume ergänzt. */
WELT({t:'Steintor',
 kapitel:[
  /* Titel, Raum, Figur, Inventar, x, y, Blickrichtung, Merker (duo:1 = der andere läuft mit) */
  LEVEL('Ankunft am Steintor','steintor','ingo',[],384,352,1,{duo:1})
 ],
 tipp(S,n){return S.f.susi?['Sich am Steintor umsehen','Hier warten noch keine Rätsel. Die ersten Level sind unterwegs.']:['Sich am Steintor umsehen','Rede mal mit Susi. Er steht direkt neben dir.']},
 raeume:{
 steintor:{musik:5,walk:[50,910,340,388],
  async enter(){const f=F();if(f.i1)return;f.i1=1;
   await card(S_().ch);
   await D(`ingo: Steintor. Hier riecht es nach Abenteuer.
    susi: Das ist der Imbiss.
    ingo: Sag ich doch.
    susi: Und? Was ist der Plan?
    ingo: Wir gehen los. Quadratisch, praktisch, geradeaus.`)},
  hs:[
   {a:'susi',d:'talk',look:'Susi. Eins sechsundachtzig, athletisch, frisch gekämmt. Er behauptet, das liegt so von allein.',take:'Den habe ich schon mal getragen. Nach Hause.',
    async talk(){F().susi=1;const a=await choose(['Warum heißt du eigentlich Susi?','Wo müssen wir hin?','Schon gut.']);
     await D(a==0?`susi: Lange Geschichte.
      ingo: Wir haben Zeit.
      susi: Kurze Antwort: nein.`:a==1?`susi: Das erfahren wir im nächsten Level.
      ingo: Dann dehne ich mich schon mal.`:`susi: Ich habe doch gar nichts gesagt.`)}},
   {id:'kneipe',n:'Kneipe "Zur Ecke"',r:[140,176,84,124],at:[186,346],d:'use',exit:1,look:'Rosa Licht, volle Gläser. Hier war ich noch nie. Seit gestern.',use:'Noch geschlossene Gesellschaft. Und die Gesellschaft sind nicht wir.'},
   {id:'neon',n:'Leuchtschrift',r:[12,130,222,44],at:[110,350],d:'look',look:'"Zur Ecke". Eine Kneipe für Leute mit Kanten. Ich fühle mich angesprochen.'},
   {id:'fenster',n:'Kneipenfenster',r:[22,178,104,86],at:[90,350],d:'look',look:'Drei Bier. Und keiner kümmert sich um sie.',take:'Durch die Scheibe? Das hatten wir schon. Das war teuer.'},
   {id:'laterne',n:'Laterne',r:[250,48,36,252],at:[268,346],d:'look',look:'Eine Laterne. Schulterbreite: null.',take:'Ich bekomme sie raus. Aber dann ist es hier dunkel.'},
   {id:'kiosk',n:'Kiosk',r:[298,118,182,180],at:[388,348],d:'look',look:'Der Kiosk. Kaugummi, Kaltgetränke, Lebensberatung.',talk:'Hallo? ... Der macht wohl gerade Pause.',use:'Keiner da. Ich klaue nicht. Ich schaue nur sehr hungrig.'},
   {id:'fahrplan',n:'Fahrplan',r:[524,180,36,46],at:[520,352],dir:1,d:'look',look:'"Nächste Bahn: gleich." Seit wann hängt der hier?'},
   {id:'schild',n:'Haltestelle Steintor',r:[498,76,88,82],at:[500,352],dir:1,d:'look',look:'Haltestelle Steintor. Hier steigt man aus, wenn man noch etwas vorhat.'},
   {id:'bank',n:'Wartebank',r:[586,166,112,150],at:[640,350],d:'look',look:'Eine Bank für zwei. Oder für einen Ingo.',use:'Die hält hundert Kilo. Ich bringe hundertzehn mit. Ich mag die Bank zu sehr.'},
   {id:'imbiss',n:'Imbiss',r:[738,146,200,124],at:[830,348],d:'look',look:'Ein Spieß, so breit wie ich. Respekt.',use:'Erst die Arbeit, dann der Spieß. Sagt Susi. Leider.',talk:'Einmal mit alles! ... Keiner hört mich. Tragisch.'}
  ]}
 }
});
