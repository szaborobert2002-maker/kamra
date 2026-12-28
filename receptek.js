// A receptek. Új recepthez másolj le egy { … }, blokkot, és írd át.
//  foz    = főzés percben            elo   = előkészület órában (pl. áztatás), ha nincs, 0
//  eloMit = mit kell előre csinálni  adag  = hány adag
//  kell   = kötelező hozzávalók, jo = elhagyhatók. Mindegyik így: ['Név', 'mennyiség', ['más név', …]]
// A végére tehetsz még egy listát, amely szavakkal NEM számít annak, pl. a sűrített paradicsom nem paradicsom.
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
  {
    nev: 'Bolognai',
    foz: 45, elo: 0, eloMit: '', adag: 4,
    kell: [
      ['Darálthús', '500 g', ['Darált hús', 'Darált marhahús', 'Darált marha', 'Darált sertéshús', 'Darált sertés', 'Darált pulykahús', 'Darált pulyka', 'Darált csirke']],
      ['Paradicsompüré', '140 g', ['Paradicsom püré', 'Sűrített paradicsom']],
      ['Hagyma', '1 nagy fej', ['Vöröshagyma', 'Lilahagyma']],
    ],
    jo: [
      ['Paradicsom', '1 doboz (400 g) vagy 3–4 friss', [], ['püré', 'sűrített', 'szósz', 'lé']],
      ['Sajt', 'ízlés szerint', ['Parmezán']],
      ['Spagetti', '400 g', ['Spaghetti', 'Tészta', 'Penne', 'Fusilli', 'Makaróni']],
    ],
    lepes: [
      'Vágd apróra a hagymát, és kevés olajon, közepes lángon dinszteld 5 percig, amíg üveges lesz.',
      'Tedd hozzá a darálthúst, nagy lángon törd szét, és pirítsd kb. 8 percig, amíg sehol sem rózsaszín, és a leve elfőtt.',
      'Keverd bele a paradicsompürét, és pirítsd 1–2 percig.',
      'Fűszerezd sóval, borssal, oregánóval és bazsalikommal. Ha van paradicsom, most tedd bele felkockázva.',
      'Önts hozzá vizet, paradicsommal kb. 1 decit, anélkül 3 decit. Kis lángon, félig lefedve főzd 25 percig, néha keverd meg.',
      'Közben főzd ki a tésztát sós vízben.',
      'Kóstold meg, sózz utána, ha kell, és tálald a tésztával és a sajttal.',
    ],
    tipp: 'Ha túl savanyú, tegyél bele egy csipet cukrot. A maradék ragu jól fagyasztható.',
  },
];
