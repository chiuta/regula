# Kontribui — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · [Hrvatski](CONTRIBUTING.hr.md) · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · **Esperanto** · [Latina](CONTRIBUTING.la.md)

Versio: 0.2.1 · Laste ĝisdatigita: 2026-11-20

1. Forku ĉi tiun deponejon.
2. Kopiu `data/games/example.json` en `data/games/` kaj redaktu ĝin.
3. Ruligu `python scripts/validate.py`.
4. Malfermu tirpeton (pull request) — datumaj kontribuoj ne bezonas programadon.

## Reguloj

- Unu ero = unu dosiero.
- Ĉiam citu fonton.
- Kontribuu nur materialon, kiun vi laŭleĝe rajtas kunhavigi (neniu kopiita kopirajtigita teksto).
- Estu afabla: vidu la Konduto-Kodon.

## Aldono de ludo

1. Legu `docs/tutorial.md` (20 minutoj) kaj tenu `docs/moves.md` malfermita: ĝi priskribas ĉiun kampon.
2. Kopiu `data/games/example.json` al `data/games/<id>.json`. La priskribo sole (`name`, `region`, `setup`, `moves`, `win`, `sources`) jam estas valida kontribuo; aldonu `rules` por igi la ludon ludebla.
3. Ruligu `python scripts/validate.py`, poste algluu la dosieron en **Your own game** en la aplikaĵo: *Validate* nomas ĉiun eraron.
4. Por ludebla ludo aldonu `names` en `ro fr de es it hu pt`, honestan `status` kaj `notes` en `en` kaj `ro` pri ĉiu elekto, kiun vi faris; citu fonton por ĉiu regulo.
5. Aldonu la nombron de unuaj movoj, kalkulitan mane, al `test/engine.test.mjs`, kaj ruligu `npm test`.
6. Por aldoni novan specon de movo aŭ venko, redaktu `src/engine.mjs` (`MOVE_TYPES` aŭ `WIN_TYPES`, `compile`, `explain`), aldonu la regulajn frazojn en ĉiuj ok lingvoj al `src/i18n.mjs`, etendu `schema.json` kaj `docs/moves.md`, kaj aldonu testojn.
7. Ruligu `node scripts/build.mjs` kaj enmetu (commit) la regeneritan `index.html` kune kun `src/`.
