# Changelog

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · **Romani čhib** · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Paruvdo
- fff-kit 1.8.1: kana o browseri phandel vaj na si les than te thovel (`localStorage`/`sessionStorage` den greša vaj na si), e phurd akana startinel le jekh temporaro storage ande memorie ando than te ačhel; e data na ačhen pale sar phandes e phurd.
- fff-kit 1.8.1: o ghido save bariarel e tikne kontroluri dži ke 44 px akana ćhinel ni e phariba le phurdako body thaj le dadeskoro, aleske jekh rindo butonura maj na šaj te nikjalel avri katar o ekrano (e grupa na si parudi te o bariaripe ka kerel la but phari).

## [0.2.0] - 2026-11-17

### Thodo
- Panč igri save šaj te ćelenpe sar data fișierura ande `data/games/`: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, sado), sakone le sursenca thaj noticenca pala e alosarde.
- Jekh rukhengiri motorka (`src/engine.mjs`) pala igri le duje ćelitorenge pe grid thaj graph tabli: thovipe, stepi, slide-uri, fly, bute, approach thaj withdrawal, mills, custodial thaj king capture, limitime punkturi, rukha pala te ćhines thaj remi; jekh kompjuterosko protivnik (minimax le alpha–beta pruning).
- Interfaso: jekh label-ime buton pala sako punkto (muša, touch, tastatura, screen reader), jekh tipo ćelitoro pala sako rig, undo thaj redo, hint, ramipe le miškibengoro, rukha ramome ande oxto čhiba katar e data le igrakiri, thaj tiri korkori igra sar JSON (validin, ćel, telejar).
- `schema.json` bariardo (board, pieces, rules, status, names, notes); `docs/moves.md` (o formato) thaj `docs/tutorial.md` (20 minutura), ande Angleziko thaj Romanes, le jekh probime misal igra.
- Testi: `node --test` pala e motorka (e numera le miškibengere kalkulime le vastenca), e data thaj e dokumentacia; browser testi ando hub (oxto čhiba, accessibility, dušmano thovdo state, tikne ekrana).
- `src/` thaj `scripts/build.mjs`: o korkoro `index.html` akana kerelpe katar e sursi, thaj `--check` dikhel les.
- ISSUES_GOOD_FIRST thaj CODE_OF_CONDUCT prevodime ande sa e oxto čhiba.
- README ande Angleziko, Romanes, Fransuzeste, Italianeste, Spanioleste, Portugaleste, Nemcike thaj Ungrike: e sekcie pala status thaj pala o planuimo scop (kerde katar `ISSUES_GOOD_FIRST.md`).
- Šaj te instalinelpe (PWA): `manifest.webmanifest`, `sw.js` thaj ikoni kerde katar o shared kit (`fff-kit/pwa`); e phurd kerel buti offline palo angluno dikhiben prin HTTPS.

### Paruvdo
- O workflow ćelel pe Ubuntu 26.04 le Node.js 26 thaj ćelel ni e testi thaj o build check.

## [0.1.0] - 2026-11-13

### Thodo
- Angluno skeleto: struktura, schema le datenge vaj e angluna misali, ghidura pala kontribucie ande oxto čhiba.
