# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Verzia: 0.2.1 · Posledná aktualizácia: 2026-11-22

🌐 https://regula.chiuta.ro

> Opíšte akúkoľvek tradičnú stolovú alebo kartovú hru v súbore JSON a hrajte ju — jeden pravidlový engine pre každú hru.

Trade-free: bez sledovania, bez reklám, bez účtov, funguje offline.

## Stav

Alfa, použiteľná: päť klasických hier pre dvoch hráčov sa dá hrať v jedinom súbore `index.html` (otvorte ho offline, bez servera) proti počítaču alebo inej osobe; pravidlá každej hry sú vypísané v ôsmich jazykoch z rovnakých údajov, ktoré hrá engine, a môžete vložiť aj vlastný súbor hry. Obmedzenia sú uvedené nižšie.

## Čo robí

- Hrá päť klasických hier zo súborov s údajmi: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kodaň 11 × 11, zjednodušená). Každá má pôvod, vyjadrenie o tom, nakoľko sú pravidlá isté, poznámky k urobeným rozhodnutiam a zdroje.
- Každú stranu môže viesť človek, náhodný hráč alebo počítač na dvoch úrovniach; ťahy myšou, dotykom alebo klávesnicou; vrátenie späť, zopakovanie, nápoveda a záznam ťahov, ktorý možno skopírovať.
- Pravidlá zvolenej hry vypisuje v ôsmich jazykoch, vytvorené z rovnakých údajov, ktoré hrá engine, takže text a hra si nemôžu odporovať.
- Vlastná hra: vložte hru ako JSON, overte ju správami, ktoré pomenúvajú chybné pole, hrajte ju a stiahnite si ju. Nič sa neodosiela.
- Rozhranie v ôsmich jazykoch, tmavá a svetlá téma, popísané tlačidlo pre každý bod (čítačky obrazovky, klávesnica), funguje od šírky 360 px; bez siete, bez sledovania.
- Dá sa nainštalovať ako aplikácia a po prvej návšteve je dostupná offline, keď sa poskytuje cez HTTPS (service worker uchováva stránku; nič iné sa neukladá ani neodosiela). Otvorená zo stiahnutého súboru funguje rovnako, bez inštalácie.

## Ako to funguje

- Jeden súbor JSON na hru v `data/games/`, overovaný pomocou `schema.json`; formát je opísaný v `docs/moves.md` a návod je `docs/tutorial.md` (v angličtine a rumunčine).
- `src/engine.mjs` je pravidlový engine (bez obrazovky, bez siete): kompiluje hru, vypisuje povolené ťahy, uplatňuje ich a pre počítačového súpera hľadá pomocou minimaxu s alfa–beta orezávaním.
- `src/ui.js`, `src/i18n.mjs` a `src/app.css` tvoria rozhranie; `node scripts/build.mjs` zostavuje jediný `index.html` (`--check` overuje, či sa zhoduje).
- `npm test` spúšťa testy enginu (počty ťahov vypočítané ručne), dátových súborov a dokumentácie; `python scripts/validate.py` kontroluje súbory JSON. Vývoj vyžaduje Node.js 24 alebo novší; samotná stránka potrebuje len prehliadač, ktorý pozná ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytvára `node scripts/build.mjs` prostredníctvom spoločnej súpravy (`pwa` v `src/app.json`); `--check` ich tiež overuje a `npm test` kontroluje, či manifest, verzia service workera a CSP zodpovedajú stránke.

## Obmedzenia, povedané otvorene

- Historické hry sú rekonštrukcie: zdroje sú neúplné a moderné rozhodnutia sú pri každej hre uvedené. Nie sú to turnajové pravidlá.
- Hnefatafl je zjednodušený: chýba zajatie štítovým múrom, výhra pevnosťou na okraji a výhra obkľúčením všetkých obrancov.
- Počítačový súper je krátke hľadanie minimaxom (ľahká úroveň: hĺbka 2; stredná: hĺbka 5 s limitom uzlov); hrá rozumne, nie dokonale. Náhodná úroveň ťahá náhodne.
- Remízy opakovaním alebo ťahmi bez zajatia sú konvencie aplikácie, uvedené pri každej hre. Kartové hry sa zatiaľ hrať nedajú.
- Engine zvláda len hry pre dvoch hráčov na doskách s mriežkou alebo grafom; pravidlá pre kocky, skryté karty alebo viac hráčov zatiaľ chýbajú.
- Tradičné rumunské hry okrem Moara (Țintar) chýbajú: ich pravidlá neboli overené podľa zdrojov. Pozrite si otvorené úlohy.

## Príspevok za 5 minút

1. Vytvorte fork tohto repozitára.
2. Skopírujte `data/games/example.json` do `data/games/` a upravte ho.
3. Spustite `python scripts/validate.py`.
4. Otvorte pull request — príspevky údajov nevyžadujú programovanie.
5. Ak chcete zmeniť engine alebo rozhranie, upravte `src/`, potom spustite `npm test` a `node scripts/build.mjs` (pozri `CONTRIBUTING.md`).

## Dobré prvé úlohy

Hotové úlohy nájdete v `ISSUES_GOOD_FIRST.md`.

## Licencia

Kód: Apache-2.0. Prispievané údaje: uveďte ich zdroj; vydávajú sa pod rovnakou licenciou, pokiaľ súbor neuvádza inak.

## Podpora

Ak je tento projekt užitočný, môžete mi [kúpiť kávu](https://buymeacoffee.com/echo.of.the.strings).

## Prispievatelia

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Pridajte sa pomocou `@all-contributors please add @you for data` vo svojom pull requeste.
