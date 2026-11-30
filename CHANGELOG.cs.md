# Seznam změn

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · **Čeština** · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formát: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: když prohlížeč úložiště blokuje nebo nemá (`localStorage`/`sessionStorage` vyvolají chybu nebo chybí), stránka se nyní spustí s dočasným úložištěm v paměti místo zastavení; data se po zavření stránky neuchovají.
- fff-kit 1.8.1: pomůcka, která zvětšuje malé ovládací prvky na 44 px, nyní měří také šířku těla stránky a rodiče, takže řada tlačítek už nemůže přesáhnout obrazovku (skupina se nechá beze změny, pokud by zvětšení způsobilo, že by byla příliš široká).

## [0.2.0] - 2026-11-17

### Added
- Pět hratelných her jako datové soubory v `data/games/`: Mlýn, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kodaň 11 × 11, zjednodušeně), každá se zdroji a poznámkami k učiněným volbám.
- Engine pravidel (`src/engine.mjs`) pro hry dvou hráčů na mřížkových a grafových deskách: pokládání, kroky, posuny, létání, skoky, přiblížení a ústup, mlýny, zajetí sevřením a zajetí krále, omezené body, pravidla výhry a remízy; počítačový soupeř (minimax s ořezáváním alfa–beta).
- Rozhraní: popsané tlačítko pro každý bod (myš, dotyk, klávesnice, čtečka obrazovky), typ hráče pro každou stranu, zpět a znovu, nápověda, záznam tahů, pravidla napsaná v osmi jazycích z dat hry a vaše vlastní hra jako JSON (validace, hraní, stažení).
- Rozšířené `schema.json` (deska, figurky, pravidla, stav, názvy, poznámky); `docs/moves.md` (formát) a `docs/tutorial.md` (20 minut), v angličtině a rumunštině, s otestovanou ukázkovou hrou.
- Testy: `node --test` pro engine (počty tahů spočítané ručně), data a dokumentaci; testy v prohlížeči v hubu (osm jazyků, přístupnost, nepřátelský uložený stav, malé obrazovky).
- `src/` a `scripts/build.mjs`: jediný `index.html` se nyní sestavuje ze zdrojů a `--check` ho ověřuje.
- ISSUES_GOOD_FIRST a CODE_OF_CONDUCT přeloženy do všech osmi jazyků.
- README v angličtině, rumunštině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině: sekce o stavu a plánovaném rozsahu (odvozené z `ISSUES_GOOD_FIRST.md`).
- Instalovatelné (PWA): `manifest.webmanifest`, `sw.js` a ikony generované sdílenou sadou (`fff-kit/pwa`); stránka po první návštěvě přes HTTPS funguje offline.

### Changed
- Workflow běží na Ubuntu 26.04 s Node.js 26 a spouští také testy a kontrolu sestavení.

## [0.1.0] - 2026-11-13

### Added
- Úvodní kostra: struktura, datové schéma nebo první příklady, příručky pro přispěvatele v osmi jazycích.
