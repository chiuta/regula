# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Verze: 0.2.1 · Poslední aktualizace: 22. listopadu 2026

🌐 https://regula.chiuta.ro

> Popište jakoukoli tradiční stolní nebo karetní hru v souboru JSON a hrajte ji — jeden pravidlový engine pro všechny hry.

Bez obchodování: bez sledování, bez reklam, bez účtů, funguje offline.

## Stav

Alfa, použitelná: pět klasických her pro dva hráče lze hrát v jediném `index.html` (otevřete ho offline, bez serveru) proti počítači nebo jinému člověku; pravidla každé hry jsou vypsána v osmi jazycích ze stejných dat, podle kterých hraje engine, a můžete vložit vlastní soubor hry. Omezení jsou uvedena níže.

## Co dělá

- Hraje pět klasických her ze souborů s daty: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (kodaňská 11 × 11, zjednodušená). Každá má původ, vyjádření, nakolik jsou pravidla jistá, poznámky o učiněných rozhodnutích a zdroje.
- Každá strana může být člověk, náhodný hráč nebo počítač na dvou úrovních; tahy myší, dotykem nebo klávesnicí; vrácení, zopakování, nápověda a záznam tahů, který můžete zkopírovat.
- Vypisuje pravidla zvolené hry v osmi jazycích, generovaná ze stejných dat, podle kterých hraje engine, takže si text a hra nemohou odporovat.
- Vaše vlastní hra: vložte hru jako JSON, ověřte ji se zprávami, které jmenují chybné pole, hrajte ji a stáhněte. Nic se nenahrává.
- Rozhraní v osmi jazycích, tmavý a světlý motiv, popsané tlačítko pro každý bod (čtečky obrazovky, klávesnice), funguje od šířky 360 px; bez sítě, bez sledování.
- Lze nainstalovat jako aplikaci a po první návštěvě je dostupná offline, když se poskytuje přes HTTPS (service worker uchovává stránku; nic dalšího se neukládá ani neodesílá). Otevřená ze staženého souboru funguje stejně, bez instalace.

## Jak to funguje

- Jeden soubor JSON na hru v `data/games/`, kontrolovaný přes `schema.json`; formát je popsán v `docs/moves.md` a návod je `docs/tutorial.md` (anglicky a rumunsky).
- `src/engine.mjs` je pravidlový engine (bez obrazovky, bez sítě): zkompiluje hru, vypíše povolené tahy, aplikuje je a vyhledává minimaxem s alfa–beta ořezáváním pro počítačového soupeře.
- `src/ui.js`, `src/i18n.mjs` a `src/app.css` jsou rozhraní; `node scripts/build.mjs` sestaví jediný `index.html` (`--check` ověří, že se shoduje).
- `npm test` spouští testy enginu (počty tahů vypočtené ručně), datových souborů a dokumentace; `python scripts/validate.py` kontroluje soubory JSON. Vývoj vyžaduje Node.js 24 nebo novější; samotná stránka vyžaduje jen prohlížeč, který zná ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytváří `node scripts/build.mjs` přes sdílenou sadu (`pwa` v `src/app.json`); `--check` ověřuje i je a `npm test` kontroluje, že manifest, verze service workeru a CSP odpovídají stránce.

## Omezení, řečená otevřeně

- Historické hry jsou rekonstrukce: zdroje jsou neúplné a moderní rozhodnutí jsou u každé hry poznamenána. Nejsou to turnajová pravidla.
- Hnefatafl je zjednodušená: chybí zajetí štítovou zdí, výhra pevností na okraji a výhra obklíčením všech obránců.
- Počítačový soupeř je krátké vyhledávání minimaxem (snadný: hloubka 2; střední: hloubka 5 s limitem uzlů); hraje rozumně, ne dokonale. Náhodná úroveň tahá náhodně.
- Remízy opakováním nebo tahy bez zajetí jsou konvence aplikace, poznamenané u každé hry. Karetní hry zatím hrát nelze.
- Engine zvládá pouze hry pro dva hráče na mřížkových nebo grafových deskách; pravidla pro kostky, skryté karty nebo více hráčů zatím neexistují.
- Tradiční rumunské hry kromě Moara (Țintar) chybějí: jejich pravidla nebyla ověřena podle zdrojů. Viz otevřené úkoly.

## Přispějte za 5 minut

1. Udělejte fork tohoto repozitáře.
2. Zkopírujte `data/games/example.json` do `data/games/` a upravte jej.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — příspěvky s daty nevyžadují programování.
5. Chcete-li změnit engine nebo rozhraní, upravte `src/`, poté spusťte `npm test` a `node scripts/build.mjs` (viz `CONTRIBUTING.md`).

## Dobré první úkoly

Hotové úkoly najdete v `ISSUES_GOOD_FIRST.md`.

## Licence

Kód: MIT. Přispívaná data: uveďte jejich zdroj; vydávají se pod stejnou licencí, pokud soubor neříká jinak.

## Podpora

Pokud je tento projekt užitečný, můžete mi [koupit kávu](https://buymeacoffee.com/echo.of.the.strings).

## Přispěvatelé

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Přidejte se pomocí `@all-contributors please add @you for data` ve svém pull requestu.
