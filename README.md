# Kamra

Mi van itthon, és mit kell venni. Telefonon a böngésző „Hozzáadás a kezdőképernyőhöz” gombjával appként is használható.

| Fájl | Mit csinál |
|---|---|
| `index.html` | Maga az app. A tárolóhelyek a `HELYEK` sorban és a `K={kamra:…}` sorban vannak, mindkettőt együtt kell átírni |
| `EGYSEGEK` az `index.html`-ben | A mennyiségnél gombként felkínált egységek |
| `receptek.js` | A receptek a „Mit főzzek?” és a „Receptek” fülhöz. A fájl tetején le van írva, hogyan kell újat hozzáadni |
| `config.js` | A Supabase-projekt címe és nyilvános kulcsa |
| `supabase.js` | A Supabase saját programkönyvtára, ehhez nem kell nyúlni |
| `icons/`, `manifest.webmanifest` | Kezdőképernyős ikon és név |
| `.github/workflows/ebreszto.yml` | Naponta megszólítja az adatbázist, hogy ne aludjon el |

Az ételek listája nincs itt, az a Supabase-ben van, és csak belépés után látszik.
