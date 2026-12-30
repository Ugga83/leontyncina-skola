/* Úkoly ze školy (jeden objekt = jeden papír). Nové přidávej nahoru a ZVYŠ "ver".
   Za "=" musí být čistý JSON: aplikace si tento soubor umí stáhnout z větve main na GitHubu a přečíst bez nové verze. */
window.LESSONS = {"ver":1,
"pics":{"máma":"👩","táta":"👨","maso":"🥩","pila":"🪚","pusa":"💋","lupa":"🔍","léto":"🏖️","mísa":"🥣","lípa":"🌳","mapa":"🗺️","tele":"🐄","pata":"🦶","pípá":"🐤","topí":"🔥","mete":"🧹","lama":"🦙","pes":"🐕","osel":"🫏","sele":"🐷","jáma":"🕳️","jelo":"🍲","sova":"🦉","auto":"🚗","ucho":"👂","pomelo":"🍊","meloun":"🍉"},
"lessons":[
 {"id":"j1","title":"Slabiky s J","sub":"úkol č. 12","emo":"🍎","c":"teal","pics":[["JA","ja","🍎","jablko"]],
  "days":[
   {"title":"Slabiky","date":"","dates":[],"pic":"🍎","cols":[
     ["ja","je","ji","jo","ju","já","jé","jů"],
     ["Jí","Jo","Je","Já","Jů","Ji","Ja","Ju"]]},
   {"title":"Slova","date":"","dates":[],"pic":"📝","cols":[
     ["jíme","mají","moje","jáma"],
     ["pije","lije","jela","Jula"],
     ["jelo","jeli","jásá","jí"]]},
   {"title":"Věty","date":"","dates":[],"pic":"💬","noGame":true,"cols":[
     ["Jula je malá.","Máma pije Limo.","Jíme maso.","Jula jí málo."],
     ["Pije se maso?","Pálí se jáma?","Pase se lípa?","Lepí se pusa?"]]}]},
 {"id":"t1","title":"Slabiky s T","sub":"úkol 23.–26. 11.","emo":"🌷","c":"coral","pics":[["TA","ta","🛍️","taška"],["TE","te","🌡️","teploměr"],["TO","to","🏭","továrna"],["TU","tu","🌷","tulipán"]],
  "days":[
   {"title":"Pondělí – slabiky","date":"23. 11.","dates":["2026-11-23"],"cols":[
     ["ME","LO","SU","PA","MI","LU","SA","PO"],
     ["MA","LI","SO","PU","MO","LA","SI","PE"],
     ["mo","li","sa","pu","me","la","so","pi","ma","lu"],
     ["se","po","mu","le","si","pa","mi","lo","su","pe"]]},
   {"title":"Pondělí – slova","date":"23. 11.","dates":["2026-11-23"],"pic":"📝","cols":[
     ["MÁMA","MALÁ","MASO","MÍLA","MÁLO","PILA"],
     ["PUSA","SAMA","PASE","SOLÍ","MUSÍ","LUPA"]]},
   {"title":"Úterý","date":"24. 11.","dates":["2026-11-24"],"pic":"🌡️","cols":[
     ["TA","TE","TO","TU","Ta","Te","To","Tu"],
     ["ta","te","to","tu","tá","té","tó","tů"],
     ["TULÍ","TOPÍ","TETA","METE","PATA","LÉTO","LÉTÁ","TUPÁ"]]},
   {"title":"Středa – slabiky","date":"25. 11.","dates":["2026-11-25"],"pic":"🔤","cols":[
     ["MA","LA","SA","PA","TA"],
     ["me","le","se","pe","te"],
     ["Mi","Li","Si","Pi"],
     ["mo","lo","so","po","to"],
     ["Mu","Lu","Su","Pu","Tu"],
     ["má","lí","sé","pó","tů"],
     ["mí","lů","só","pá","té"],
     ["ma","le","si","pe","to"]]},
   {"title":"Středa – slova","date":"25. 11.","dates":["2026-11-25"],"pic":"📝","cols":[
     ["TETA","TÁTA","TOPÍ","MOTÁ","LÉTO","TULÍ","TELE"],
     ["PASE","SOLÍ","MELA","LÁME","MÍSA","MASO","TUPÁ"],
     ["PÍPÁ","LUPA","LÍPA","LEPÍ","MAPA","PÁLÍ","PILA"]]},
   {"title":"Čtvrtek – dvojice slabik","date":"26. 11.","dates":["2026-11-26"],"pic":"🪜","cols":[
     ["ma so","ma lá","ma pa","ma lé","má lo","má ma"],
     ["me le","Mí la","mí sa","mi lé","mi lá","mu sí"],
     ["lá me","la so","lá mu","le pí","lí pa","lí sá"],
     ["pa se","pá lí","Pe pa","Pe pu","Pe po","pi la"],
     ["lo mí","pi la","lu pe","po le","pu sa","sa mo"],
     ["sa ma","se le","so lí","sí la","sí lí"]]}]},
 {"id":"p1","title":"Slabiky s P","sub":"úkol 18.–22. 11.","emo":"🦜","c":"violet","pics":[["PA","pa","🦜","papoušek"],["PE","pe","👛","peněženka"],["PI","pi","🪚","pila"],["PO","po","👮","policista"],["PU","pu","🧩","puzzle"]],
  "days":[
   {"title":"Středa","date":"18. 11.","dates":["2026-11-18"],"cols":[
     ["Ma","Mi","Mo","Mu","Me","La","Li","Lu","Le","Lo"],
     ["Sa","Se","So","Su","Si","Pi","Po","Pi","Pu","Pa"],
     ["me","lo","su","pa","mi","lu","se","po","ma","pe"]]},
   {"title":"Čtvrtek","date":"19. 11.","dates":["2026-11-19"],"pic":"🧦","cols":[
     ["me","le","se","pe","mi","li","si","pi"],
     ["ma","la","sa","pa","mu","lu","su","pu"],
     ["mo","lo","so","po"],
     ["ME","LA","SO","PI"],
     ["LI","PU","MO","PE"]]},
   {"title":"Pátek – Neděle","date":"20.–22. 11.","dates":["2026-11-20","2026-11-21","2026-11-22"],"cols":[
     ["Po","Li","Ma","So","Pe","Lu","Mi","Sa","Pu","Lo"],
     ["me","si","po","la","mu","se","pi","le","mo","su"],
     ["PA","SE","MI","LA","PO","SI","LE","MU","PE","LO"],
     ["mí","sů","lé","má","pů","lí","pá","mů","sí","pé"],
     ["Pu","Sá","Mé","Lo","Pa","Si","Pí","Mo","Pe","Lu"]]}]}
]};
