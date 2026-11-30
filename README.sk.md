# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verzia: 0.2.1 · Posledná aktualizácia: 22. novembra 2026

🌐 https://regula.chiuta.ro

> Opíšte akúkoľvek tradičnú stolovú alebo kartovú hru v súbore JSON a hrajte ju — jeden pravidlový engine pre všetky hry.

Bez obchodovania: bez sledovania, bez reklám, bez účtov, funguje offline.

## Stav

Alfa, použiteľná: päť klasických hier pre dvoch hráčov sa dá hrať v jedinom súbore `index.html` (otvorte ho offline, bez servera) proti počítaču alebo inému človeku; pravidlá každej hry sú vypísané v ôsmich jazykoch z tých istých údajov, podľa ktorých hrá engine, a môžete vložiť vlastný súbor hry. Obmedzenia sú uvedené nižšie.

## Čo robí

- Hrá päť klasických hier zo súborov s údajmi: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (kodaňská 11 × 11, zjednodušená). Každá má pôvod, vyjadrenie, nakoľko sú pravidlá isté, poznámky o urobených rozhodnutiach a zdroje.
- Každá strana môže byť človek, náhodný hráč alebo počítač na dvoch úrovniach; ťahy myšou, dotykom alebo klávesnicou; vrátenie späť, zopakovanie, nápoveda a záznam ťahov, ktorý môžete skopírovať.
- Vypisuje pravidlá zvolenej hry v ôsmich jazykoch, generované z tých istých údajov, podľa ktorých hrá engine, takže text a hra si nemôžu protirečiť.
- Vaša vlastná hra: vložte hru ako JSON, overte ju so správami, ktoré pomenúvajú chybné pole, hrajte ju a stiahnite. Nič sa neodosiela.
- Rozhranie v ôsmich jazykoch, tmavý a svetlý motív, označené tlačidlo pre každý bod (čítačky obrazovky, klávesnica), funguje od šírky 360 px; bez siete, bez sledovania.
- Dá sa nainštalovať ako aplikácia a po prvej návšteve je dostupná offline, keď sa poskytuje cez HTTPS (service worker uchováva stránku; nič iné sa neukladá ani neodosiela). Otvorená zo stiahnutého súboru funguje rovnako, bez inštalácie.

## Ako to funguje

- Jeden súbor JSON na hru v `data/games/`, kontrolovaný cez `schema.json`; formát je opísaný v `docs/moves.md` a návod je `docs/tutorial.md` (anglicky a rumunsky).
- `src/engine.mjs` je pravidlový engine (bez obrazovky, bez siete): skompiluje hru, vypíše povolené ťahy, aplikuje ich a vyhľadáva minimaxom s alfa–beta orezávaním pre počítačového súpera.
- `src/ui.js`, `src/i18n.mjs` a `src/app.css` sú rozhranie; `node scripts/build.mjs` zostaví jediný `index.html` (`--check` overí, že sa zhoduje).
- `npm test` spúšťa testy enginu (počty ťahov vypočítané ručne), dátových súborov a dokumentácie; `python scripts/validate.py` kontroluje súbory JSON. Vývoj vyžaduje Node.js 24 alebo novší; samotná stránka vyžaduje len prehliadač, ktorý pozná ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytvára `node scripts/build.mjs` cez spoločnú súpravu (`pwa` v `src/app.json`); `--check` overuje aj tie a `npm test` kontroluje, že manifest, verzia service workera a CSP zodpovedajú stránke.

## Obmedzenia, povedané otvorene

- Historické hry sú rekonštrukcie: zdroje sú neúplné a moderné rozhodnutia sú pri každej hre poznamenané. Nie sú to turnajové pravidlá.
- Hnefatafl je zjednodušená: chýba zajatie štítovým múrom, výhra pevnosťou na okraji a výhra obkľúčením všetkých obrancov.
- Počítačový súper je krátke vyhľadávanie minimaxom (ľahký: hĺbka 2; stredný: hĺbka 5 s limitom uzlov); hrá rozumne, nie dokonale. Náhodná úroveň ťahá náhodne.
- Remízy opakovaním alebo ťahmi bez zajatia sú konvencie aplikácie, poznamenané pri každej hre. Kartové hry sa zatiaľ hrať nedajú.
- Engine zvláda iba hry pre dvoch hráčov na mriežkových alebo grafových doskách; pravidlá pre kocky, skryté karty či viac hráčov zatiaľ neexistujú.
- Tradičné rumunské hry okrem Moara (Țintar) chýbajú: ich pravidlá neboli overené podľa zdrojov. Pozrite si otvorené úlohy.

## Prispejte za 5 minút

1. Urobte fork tohto repozitára.
2. Skopírujte `data/games/example.json` do `data/games/` a upravte ho.
3. Spustite `python scripts/validate.py`.
4. Otvorte pull request — príspevky s údajmi nevyžadujú programovanie.
5. Ak chcete zmeniť engine alebo rozhranie, upravte `src/`, potom spustite `npm test` a `node scripts/build.mjs` (pozri `CONTRIBUTING.md`).

## Dobré prvé úlohy

Hotové úlohy nájdete v `ISSUES_GOOD_FIRST.md`.

## Licencia

Kód: MIT. Prispievané údaje: uveďte ich zdroj; vydávajú sa pod rovnakou licenciou, ak súbor nehovorí inak.

## Podpora

Ak je tento projekt užitočný, môžete mi [kúpiť kávu](https://buymeacoffee.com/echo.of.the.strings).

## Prispievatelia

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pridajte sa pomocou `@all-contributors please add @you for data` vo vašom pull requeste.
