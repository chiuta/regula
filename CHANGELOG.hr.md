# Dnevnik promjena

[English](CHANGELOG.md) · [Română](CHANGELOG.ro.md) · [Français](CHANGELOG.fr.md) · [Italiano](CHANGELOG.it.md) · [Español](CHANGELOG.es.md) · [Português](CHANGELOG.pt.md) · [Deutsch](CHANGELOG.de.md) · [Magyar](CHANGELOG.hu.md) · [Українська](CHANGELOG.uk.md) · [Romani čhib](CHANGELOG.rmy.md) · [Türkçe](CHANGELOG.tr.md) · [Qırımtatarca](CHANGELOG.crh.md) · [Русский](CHANGELOG.ru.md) · [Српски](CHANGELOG.sr.md) · [Slovenčina](CHANGELOG.sk.md) · [Български](CHANGELOG.bg.md) · **Hrvatski** · [Ελληνικά](CHANGELOG.el.md) · [ייִדיש](CHANGELOG.yi.md) · [Čeština](CHANGELOG.cs.md) · [Polski](CHANGELOG.pl.md) · [Հայերեն](CHANGELOG.hy.md) · [Русиньскый язык](CHANGELOG.rue.md) · [Shqip](CHANGELOG.sq.md) · [Македонски](CHANGELOG.mk.md) · [Esperanto](CHANGELOG.eo.md) · [Latina](CHANGELOG.la.md)

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · [SemVer](https://semver.org/).

## [Unreleased]

## [0.2.1] - 2026-11-20

### Changed
- fff-kit 1.8.1: kada preglednik blokira pohranu ili je nema (`localStorage`/`sessionStorage` bacaju iznimku ili nedostaju), stranica sada počinje s privremenom pohranom u memoriji umjesto da stane; podaci se ne čuvaju nakon zatvaranja stranice.
- fff-kit 1.8.1: vodič koji povećava male kontrole na 44 px sada mjeri i širinu tijela stranice i roditelja, pa red gumba više ne može iskliznuti sa zaslona (skupina se ne dira kada bi povećanje bilo preširoko).

## [0.2.0] - 2026-11-17

### Added
- Pet igrivih igara kao podatkovne datoteke u `data/games/`: Mlin (Nine Men's Morris), Alquerque, Fanorona, Mū tōrere, Hnefatafl (Kopenhagen 11 × 11, pojednostavljeno), svaka s izvorima i bilješkama o učinjenim izborima.
- Pogon pravila (`src/engine.mjs`) za igre za dva igrača na pločama s rešetkom i grafom: postavljanje, koraci, klizanja, letenje, skokovi, približavanje i povlačenje, mlinovi, zarobljavanje opkoljavanjem i kralja, ograničene točke, pravila pobjede i neriješenog; računalni protivnik (minimax s alfa–beta podrezivanjem).
- Sučelje: označeni gumb za svaku točku (miš, dodir, tipkovnica, čitač zaslona), vrsta igrača za svaku stranu, poništi i ponovi, savjet, zapis poteza, pravila napisana na osam jezika iz podataka igre i vlastita igra kao JSON (provjera, igranje, preuzimanje).
- Prošireni `schema.json` (ploča, figure, pravila, status, nazivi, bilješke); `docs/moves.md` (format) i `docs/tutorial.md` (20 minuta), na engleskom i rumunjskom, s testiranim primjerom igre.
- Testovi: `node --test` za pogon (brojevi poteza izračunati ručno), podatke i dokumentaciju; testovi preglednika u hubu (osam jezika, pristupačnost, zlonamjerno pohranjeno stanje, mali zasloni).
- `src/` i `scripts/build.mjs`: jedinstveni `index.html` sada se gradi iz izvora, a `--check` ga provjerava.
- ISSUES_GOOD_FIRST i CODE_OF_CONDUCT prevedeni na svih osam jezika.
- README na engleskom, rumunjskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom: odjeljci o statusu i planiranom opsegu (izvedeni iz `ISSUES_GOOD_FIRST.md`).
- Instalabilno (PWA): `manifest.webmanifest`, `sw.js` i ikone koje generira zajednički komplet (`fff-kit/pwa`); stranica radi izvan mreže nakon prvog posjeta preko HTTPS-a.

### Changed
- Tijek rada radi na Ubuntu 26.04 s Node.js 26 i također pokreće testove i provjeru izgradnje.

## [0.1.0] - 2026-11-13

### Added
- Početni kostur: struktura, shema podataka ili prvi primjeri, vodiči za doprinos na osam jezika.
