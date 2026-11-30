# Acta mutationum

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · [Hrvatski](CHANGELOG.hr.md) · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · **Latina**

Forma: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: cum navigatrum repositorium impedit vel non habet (`localStorage`/`sessionStorage` errorem iaciunt vel desunt), pagina nunc cum repositorio temporario in memoria incipit pro eo quod sisteretur; data post paginam clausam non servantur.
- fff-kit 1.8.1: ductus qui parva instrumenta regendi ad 44 px amplificat nunc etiam latitudinem corporis paginae et parentis metitur, ita ut series pulsatorum e screen excurrere iam non possit (grex intactus relinquitur cum amplificatio eum nimis latum faceret).

## [0.2.0] - 2026-11-17

### Added
- Quinque ludi lusibiles ut fasciculi datorum in `data/games/`: Nine Men's Morris, Alquerque, Fanorona, Mū tōrere, Hnefatafl (Copenhagen 11 × 11, simplificatum), quisque cum fontibus et notis de electionibus factis.
- Motor regularum (`src/engine.mjs`) pro ludis duorum lusorum in tabulis cratis et graphorum: ponere, gradus, labi, volare, saltus, appropinquatio et recessus, molae, captura custodialis et regis, puncta restricta, regulae victoriae et paris; adversarius computatralis (minimax cum pruning alpha–beta).
- Interfacies: pulsator titulatus pro quoque puncto (mus, tactus, tabulatum, lector screen), genus lusoris pro utraque parte, resolvere et iterare, indicium, tabula motuum, regulae in octo linguis ex datis ludi scriptae, et ludus tuus ut JSON (valida, lude, depone).
- `schema.json` extensum (tabula, calculi, regulae, status, nomina, notae); `docs/moves.md` (forma) et `docs/tutorial.md` (20 minuta), Anglice et Romanice, cum exemplo ludi probato.
- Probationes: `node --test` pro motore (numeri motuum manu computati), data et documentatio; probationes navigatri in hub (octo linguae, accessibilitas, status servatus hostilis, parvi screen).
- `src/` et `scripts/build.mjs`: unicum `index.html` nunc ex fontibus aedificatur, et `--check` id verificat.
- ISSUES_GOOD_FIRST et CODE_OF_CONDUCT in omnes octo linguas translata.
- README Anglice, Romanice, Gallice, Italice, Hispanice, Lusitane, Theodisce et Hungarice: sectiones de statu et ambitu disposito (ex `ISSUES_GOOD_FIRST.md` derivatae).
- Installabile (PWA): `manifest.webmanifest`, `sw.js` et icones a kit communi generatae (`fff-kit/pwa`); pagina post primam visitationem per HTTPS offline operatur.

### Changed
- Fluxus operis in Ubuntu 26.04 cum Node.js 26 currit et etiam probationes et inspectionem aedificationis currit.

## [0.1.0] - 2026-11-13

### Added
- Schema initiale: structura, schema datorum vel primae exempla, ductus contributionis in octo linguis.
