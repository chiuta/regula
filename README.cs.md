# REGULA

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Verze: 0.2.1 · Poslední aktualizace: 2026-11-22

🌐 https://regula.chiuta.ro

> Popište jakoukoli tradiční deskovou nebo karetní hru v souboru JSON a hrajte ji — jeden pravidlový engine pro každou hru.

Trade-free: bez sledování, bez reklam, bez účtů, funguje offline.

## Stav

Alfa, použitelná: pět klasických her pro dva hráče lze hrát v jediném souboru `index.html` (otevřete jej offline, bez serveru) proti počítači nebo jiné osobě; pravidla každé hry jsou vypsána v osmi jazycích ze stejných dat, která hraje engine, a můžete vložit i vlastní soubor hry. Omezení jsou uvedena níže.

## Co dělá

- Hraje pět klasických her ze souborů s daty: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kodaň 11 × 11, zjednodušená). Každá má původ, vyjádření o tom, nakolik jsou pravidla jistá, poznámky k provedeným rozhodnutím a zdroje.
- Každou stranu může vést člověk, náhodný hráč nebo počítač na dvou úrovních; tahy myší, dotykem nebo klávesnicí; vrácení zpět, zopakování, nápověda a záznam tahů, který lze zkopírovat.
- Pravidla zvolené hry vypisuje v osmi jazycích, vytvořená ze stejných dat, která hraje engine, takže text a hra si nemohou odporovat.
- Vlastní hra: vložte hru jako JSON, ověřte ji zprávami, které pojmenují chybné pole, hrajte ji a stáhněte ji. Nic se neodesílá.
- Rozhraní v osmi jazycích, tmavý a světlý motiv, popsané tlačítko pro každý bod (čtečky obrazovky, klávesnice), funguje od šířky 360 px; bez sítě, bez sledování.
- Lze ji nainstalovat jako aplikaci a po první návštěvě je dostupná offline, pokud je poskytována přes HTTPS (service worker uchovává stránku; nic jiného se neukládá ani neodesílá). Otevřená ze staženého souboru funguje stejně, bez instalace.

## Jak to funguje

- Jeden soubor JSON na hru v `data/games/`, ověřovaný pomocí `schema.json`; formát je popsán v `docs/moves.md` a návod je `docs/tutorial.md` (anglicky a rumunsky).
- `src/engine.mjs` je pravidlový engine (bez obrazovky, bez sítě): kompiluje hru, vypisuje povolené tahy, provádí je a pro počítačového soupeře hledá pomocí minimaxu s alfa–beta ořezáváním.
- `src/ui.js`, `src/i18n.mjs` a `src/app.css` tvoří rozhraní; `node scripts/build.mjs` sestavuje jediný `index.html` (`--check` ověřuje, zda se shoduje).
- `npm test` spouští testy enginu (počty tahů vypočtené ručně), datových souborů a dokumentace; `python scripts/validate.py` kontroluje soubory JSON. Vývoj vyžaduje Node.js 24 nebo novější; samotná stránka potřebuje jen prohlížeč, který zná ES2017.
- `manifest.webmanifest`, `sw.js` a ikony vytváří `node scripts/build.mjs` prostřednictvím společné sady (`pwa` v `src/app.json`); `--check` je také ověřuje a `npm test` kontroluje, zda manifest, verze service workeru a CSP odpovídají stránce.

## Omezení, řečená otevřeně

- Historické hry jsou rekonstrukce: zdroje jsou neúplné a moderní rozhodnutí jsou u každé hry uvedena. Nejsou to turnajová pravidla.
- Hnefatafl je zjednodušený: chybí zajetí štítovou zdí, výhra pevností na okraji a výhra obklíčením všech obránců.
- Počítačový soupeř je krátké hledání minimaxem (snadná úroveň: hloubka 2; střední: hloubka 5 s limitem uzlů); hraje rozumně, ne dokonale. Náhodná úroveň táhne náhodně.
- Remízy opakováním nebo tahy bez zajetí jsou konvence aplikace, uvedené u každé hry. Karetní hry zatím hrát nelze.
- Engine zvládá jen hry pro dva hráče na deskách s mřížkou nebo grafem; pravidla pro kostky, skryté karty nebo více hráčů zatím chybí.
- Tradiční rumunské hry kromě Moara (Țintar) chybí: jejich pravidla nebyla ověřena podle zdrojů. Viz otevřené úkoly.

## Příspěvek za 5 minut

1. Vytvořte fork tohoto repozitáře.
2. Zkopírujte `data/games/example.json` do `data/games/` a upravte jej.
3. Spusťte `python scripts/validate.py`.
4. Otevřete pull request — příspěvky dat nevyžadují programování.
5. Chcete-li změnit engine nebo rozhraní, upravte `src/`, poté spusťte `npm test` a `node scripts/build.mjs` (viz `CONTRIBUTING.md`).

## Dobré první úkoly

Hotové úkoly najdete v `ISSUES_GOOD_FIRST.md`.

## Licence

Kód: Apache-2.0. Přispívaná data: uveďte jejich zdroj; vydávají se pod stejnou licencí, pokud soubor neuvádí jinak.

## Podpora

Pokud je tento projekt užitečný, můžete mi [koupit kávu](https://buymeacoffee.com/echo.of.the.strings).

## Přispěvatelé

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

Přidejte se pomocí `@all-contributors please add @you for data` ve svém pull requestu.
