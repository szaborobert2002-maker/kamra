// A receptek. Új recepthez másolj le egy { … }, blokkot, és írd át.
//  foz    = főzés percben            elo   = előkészület órában (pl. áztatás), ha nincs, 0
//  eloMit = mit kell előre csinálni  adag  = hány adag
//  kell   = kötelező hozzávalók, jo = elhagyhatók. Mindegyik így: ['Név', 'mennyiség', ['más név', …]]
// A névnek egyeznie kell azzal, ahogy a kamrában hívod (kis- és nagybetű mindegy).
// Fűszert nem kell a hozzávalók közé írni, az mindig van.
window.RECEPTEK = [
  {
    nev: 'Aglio e olio',
    foz: 20, elo: 0, eloMit: '', adag: 1,
    kell: [
      ['Spagetti', '120 g', ['Spaghetti']],
      ['Fokhagyma', '3 gerezd'],
      ['Olívaolaj', '3 evőkanál', ['Oliva olaj', 'Olíva olaj', 'Olivaolaj']],
    ],
    jo: [['Sajt', '2 evőkanál', ['Parmezán']]],
    lepes: [
      'Forralj kb. 1,5 liter vizet, sózd meg, és kezdd főzni a tésztát.',
      'Szeleteld vékonyra a fokhagymát, tedd a hideg olajba, és alacsony lángon melegítsd 3–5 percig, amíg halvány arany lesz.',
      'Húzd le a tűzről, és szórd bele a csilit.',
      'Tegyél félre egy bögre főzővizet, és a csomagoláson írt idő előtt 1–2 perccel szűrd le a tésztát.',
      'Tedd a tésztát az olajhoz, önts rá kb. fél deci főzővizet, és közepes lángon rázogasd 1–2 percig, amíg krémes lesz.',
      'Vedd le a tűzről, és tedd rá a petrezselymet és a sajtot.',
    ],
    tipp: 'A fokhagyma csak halvány arany legyen, ha megbarnul, keserű.',
  },
];
