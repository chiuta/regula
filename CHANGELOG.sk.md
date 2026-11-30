# Zoznam zmien

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · **Slovenčina** · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formát: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: keď prehliadač blokuje úložisko alebo ho nemá (`localStorage`/`sessionStorage` vyhadzujú chybu alebo chýbajú), stránka sa teraz spustí s dočasným úložiskom v pamäti namiesto zastavenia; dáta sa po zatvorení stránky neuchovajú.
- fff-kit 1.8.1: sprievodca, ktorý zväčšuje malé ovládacie prvky na 44 px, teraz meria aj šírku tela stránky a rodičovského prvku, takže rad tlačidiel už nemôže vybehnúť mimo obrazovky (skupina sa nechá nedotknutá, keď by zväčšenie spôsobilo príliš veľkú šírku).

## [0.2.0] - 2026-11-17

### Added
- Päť hrateľných hier ako dátové súbory v `data/games/`: Mlyn (Nine Men's Morris), Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kodaň 11 × 11, zjednodušený), každá so zdrojmi a poznámkami o urobených rozhodnutiach.
- Engine pravidiel (`src/engine.mjs`) pre hry dvoch hráčov na mriežkových a grafových doskách: kladenie, kroky, posuny, lietanie, skoky, priblíženie a odtiahnutie, mlyny, zajatie obkľúčením a zajatie kráľa, obmedzené body, pravidlá výhry a remízy; počítačový súper (minimax s alfa–beta orezávaním).
- Rozhranie: označené tlačidlo pre každý bod (myš, dotyk, klávesnica, čítačka obrazovky), typ hráča pre každú stranu, späť a znova, rada, záznam ťahov, pravidlá napísané v ôsmich jazykoch z dát hry a vlastná hra ako JSON (validovať, hrať, stiahnuť).
- Rozšírená `schema.json` (doska, figúrky, pravidlá, stav, názvy, poznámky); `docs/moves.md` (formát) a `docs/tutorial.md` (20 minút), v angličtine a rumunčine, s otestovanou ukážkovou hrou.
- Testy: `node --test` pre engine (počty ťahov vypočítané ručne), dáta a dokumentáciu; testy v prehliadači v hube (osem jazykov, prístupnosť, nepriateľský uložený stav, malé obrazovky).
- `src/` a `scripts/build.mjs`: jediný `index.html` sa teraz zostavuje zo zdrojov a `--check` ho overuje.
- ISSUES_GOOD_FIRST a CODE_OF_CONDUCT preložené do všetkých ôsmich jazykov.
- README v angličtine, rumunčine, francúzštine, taliančine, španielčine, portugalčine, nemčine a maďarčine: sekcie o stave a plánovanom rozsahu (odvodené z `ISSUES_GOOD_FIRST.md`).
- Inštalovateľné (PWA): `manifest.webmanifest`, `sw.js` a ikony generované zdieľanou súpravou (`fff-kit/pwa`); stránka po prvej návšteve cez HTTPS funguje offline.

### Changed
- Workflow beží na Ubuntu 26.04 s Node.js 26 a spúšťa aj testy a kontrolu zostavenia.

## [0.1.0] - 2026-11-13

### Added
- Úvodná kostra: štruktúra, dátová schéma alebo prvé príklady, príručky pre prispievateľov v ôsmich jazykoch.
