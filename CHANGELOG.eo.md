# Ŝanĝaro

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · **Esperanto** · [Latina](CHANGELOG.la.md)

Formato: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kiam la retumilo blokas aŭ mankas konservejon (`localStorage`/`sessionStorage` ĵetas eraron aŭ mankas), la paĝo nun startas per provizora konservejo en memoro anstataŭ halti; datumoj ne restas post la fermo de la paĝo.
- fff-kit 1.8.1: la gvidilo, kiu pligrandigas malgrandajn kontrolojn al 44 px, nun mezuras ankaŭ la larĝon de la paĝa korpo kaj de la gepatro, tiel ke vico de butonoj ne plu povas elflui el la ekrano (la grupo restas netuŝita, kiam pligrandigo igus ĝin tro larĝa).

## [0.2.0] - 2026-11-17

### Added
- Kvin ludeblaj ludoj kiel datumdosieroj en `data/games/`: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhago 11 × 11, simpligita), ĉiu kun fontoj kaj notoj pri la faritaj elektoj.
- Regula motoro (`src/engine.mjs`) por duopaj ludoj sur kradaj kaj grafeaj tabuloj: meti, paŝoj, glitoj, flugo, saltoj, alproksimiĝo kaj retiriĝo, muelejoj, gardista kaj reĝa kapto, limigitaj punktoj, reguloj de venko kaj remizo; komputila kontraŭulo (minimaks kun alfa–beta-tondado).
- Interfaco: etikedita butono por ĉiu punkto (muso, tuŝo, klavaro, ekranlegilo), ludanta tipo por ĉiu flanko, malfari kaj refari, helpo, movregistro, reguloj skribitaj en ok lingvoj el la ludaj datumoj, kaj via propra ludo kiel JSON (validigi, ludi, elŝuti).
- `schema.json` etendita (tabulo, pecoj, reguloj, stato, nomoj, notoj); `docs/moves.md` (la formato) kaj `docs/tutorial.md` (20 minutoj), en la angla kaj rumana, kun testita ekzempla ludo.
- Testoj: `node --test` por la motoro (movaj nombroj kalkulitaj mane), la datumoj kaj la dokumentaro; retumilaj testoj en la hub (ok lingvoj, alirebleco, malamika konservita stato, malgrandaj ekranoj).
- `src/` kaj `scripts/build.mjs`: la unuopa `index.html` nun estas konstruita el fontoj, kaj `--check` kontrolas ĝin.
- ISSUES_GOOD_FIRST kaj CODE_OF_CONDUCT tradukitaj en ĉiujn ok lingvojn.
- README en la angla, rumana, franca, itala, hispana, portugala, germana kaj hungara: sekcioj pri stato kaj planita amplekso (derivitaj el `ISSUES_GOOD_FIRST.md`).
- Instalebla (PWA): `manifest.webmanifest`, `sw.js` kaj piktogramoj generitaj de la komuna ilaro (`fff-kit/pwa`); la paĝo funkcias senrete post la unua vizito per HTTPS.

### Changed
- La laborfluo funkcias sur Ubuntu 26.04 kun Node.js 26 kaj ankaŭ ruligas la testojn kaj la konstrukontrolon.

## [0.1.0] - 2026-11-13

### Added
- Komenca skeleto: strukturo, datuma skemo aŭ unuaj ekzemploj, kontribuaj gvidiloj en ok lingvoj.
