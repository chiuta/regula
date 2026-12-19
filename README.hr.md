# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Verzija: 0.2.1 · Zadnje ažuriranje: 2026-11-22

🌐 https://regula.chiuta.ro

> Opišite bilo koju tradicionalnu društvenu igru ili igru s kartama u datoteci JSON i igrajte je — jedan mehanizam pravila za svaku igru.

Trade-free: bez praćenja, bez oglasa, bez računa, radi izvan mreže.

## Stanje

Alfa, upotrebljiva: pet klasičnih igara za dva igrača može se igrati u jedinoj datoteci `index.html` (otvorite je izvan mreže, bez poslužitelja) protiv računala ili druge osobe; pravila svake igre ispisana su na osam jezika iz istih podataka prema kojima igra mehanizam, a možete zalijepiti i vlastitu datoteku igre. Ograničenja su navedena u nastavku.

## Što radi

- Igra pet klasičnih igara iz datoteka s podacima: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhagen 11 × 11, pojednostavljen). Svaka ima podrijetlo, navod o tome koliko su pravila pouzdana, bilješke o napravljenim izborima i izvore.
- Svaku stranu može voditi osoba, nasumični igrač ili računalo na dvije razine; potezi mišem, dodirom ili tipkovnicom; poništavanje, ponavljanje, savjet i zapis poteza koji možete kopirati.
- Ispisuje pravila odabrane igre na osam jezika, stvorena iz istih podataka prema kojima igra mehanizam, pa se tekst i igra ne mogu razilaziti.
- Vlastita igra: zalijepite igru kao JSON, provjerite je porukama koje imenuju pogrešno polje, igrajte je i preuzmite. Ništa se ne šalje.
- Sučelje na osam jezika, tamna i svijetla tema, označena tipka za svaku točku (čitači zaslona, tipkovnica), radi od širine 360 px; bez mreže, bez praćenja.
- Može se instalirati kao aplikacija i dostupna je izvan mreže nakon prvog posjeta kada se poslužuje preko HTTPS-a (service worker čuva stranicu; ništa drugo se ne pohranjuje niti šalje). Otvorena iz preuzete datoteke radi jednako, bez instalacije.

## Kako radi

- Jedna JSON datoteka po igri u `data/games/`, provjerena pomoću `schema.json`; format je opisan u `docs/moves.md`, a vodič je `docs/tutorial.md` (na engleskom i rumunjskom).
- `src/engine.mjs` je mehanizam pravila (bez zaslona, bez mreže): kompilira igru, nabraja dopuštene poteze, primjenjuje ih i pretražuje minimaksom s alfa–beta podrezivanjem za protivnika računalo.
- `src/ui.js`, `src/i18n.mjs` i `src/app.css` čine sučelje; `node scripts/build.mjs` gradi jedinstveni `index.html` (`--check` provjerava podudara li se).
- `npm test` pokreće testove mehanizma (brojeve poteza izračunate ručno), datoteka s podacima i dokumentacije; `python scripts/validate.py` provjerava datoteke JSON. Za razvoj je potreban Node.js 24 ili noviji; sama stranica treba samo preglednik koji poznaje ES2017.
- `manifest.webmanifest`, `sw.js` i ikone proizvodi `node scripts/build.mjs` preko zajedničkog kompleta (`pwa` u `src/app.json`); `--check` provjerava i njih, a `npm test` provjerava podudaraju li se manifest, verzija service workera i CSP sa stranicom.

## Ograničenja, rečena otvoreno

- Povijesne igre su rekonstrukcije: izvori su nepotpuni, a suvremeni izbori zabilježeni su za svaku igru. To nisu turnirska pravila.
- Hnefatafl je pojednostavljen: nedostaju zarobljavanje zidom od štitova, pobjeda utvrdom na rubu i pobjeda opkoljavanjem svih branitelja.
- Protivnik računalo kratko je pretraživanje minimaksom (lako: dubina 2; srednje: dubina 5 s ograničenjem čvorova); igra razumno, ne savršeno. Nasumična razina igra nasumično.
- Neriješeni ishodi ponavljanjem ili potezima bez zarobljavanja konvencije su aplikacije, zabilježene za svaku igru. Igre kartama još se ne mogu igrati.
- Mehanizam obrađuje samo igre za dva igrača na pločama s mrežom ili grafom; još nema pravila za kocke, skrivene karte ili više igrača.
- Tradicionalne rumunjske igre osim Moara (Țintar) nedostaju: njihova pravila nisu provjerena prema izvorima. Pogledajte otvorene zadatke.

## Doprinos za 5 minuta

1. Napravite fork ovog repozitorija.
2. Kopirajte `data/games/example.json` u `data/games/` i uredite ga.
3. Pokrenite `python scripts/validate.py`.
4. Otvorite pull request — doprinosi podacima ne zahtijevaju programiranje.
5. Za promjenu mehanizma ili sučelja uredite `src/`, zatim pokrenite `npm test` i `node scripts/build.mjs` (vidi `CONTRIBUTING.md`).

## Dobri prvi zadaci

Gotove zadatke pogledajte u `ISSUES_GOOD_FIRST.md`.

## Licencija

Kod: Apache-2.0. Doneseni podaci: navedite njihov izvor; objavljuju se pod istom licencijom osim ako datoteka ne kaže drugačije.

## Podrška

Ako je ovaj projekt koristan, možete [mi kupiti kavu](https://buymeacoffee.com/echo.of.the.strings).

## Suradnici

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Dodajte sebe pomoću `@all-contributors please add @you for data` u svom pull requestu.
