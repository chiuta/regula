# Doprinos — REGULA

[English](CONTRIBUTING.md) · [Română](CONTRIBUTING.ro.md) · [Français](CONTRIBUTING.fr.md) · [Italiano](CONTRIBUTING.it.md) · [Español](CONTRIBUTING.es.md) · [Português](CONTRIBUTING.pt.md) · [Deutsch](CONTRIBUTING.de.md) · [Magyar](CONTRIBUTING.hu.md) · [Українська](CONTRIBUTING.uk.md) · [Romani čhib](CONTRIBUTING.rmy.md) · [Türkçe](CONTRIBUTING.tr.md) · [Qırımtatarca](CONTRIBUTING.crh.md) · [Русский](CONTRIBUTING.ru.md) · [Српски](CONTRIBUTING.sr.md) · [Slovenčina](CONTRIBUTING.sk.md) · [Български](CONTRIBUTING.bg.md) · **Hrvatski** · [Ελληνικά](CONTRIBUTING.el.md) · [ייִדיש](CONTRIBUTING.yi.md) · [Čeština](CONTRIBUTING.cs.md) · [Polski](CONTRIBUTING.pl.md) · [Հայերեն](CONTRIBUTING.hy.md) · [Русиньскый язык](CONTRIBUTING.rue.md) · [Shqip](CONTRIBUTING.sq.md) · [Македонски](CONTRIBUTING.mk.md) · [Esperanto](CONTRIBUTING.eo.md) · [Latina](CONTRIBUTING.la.md)

Verzija: 0.2.1 · Zadnje ažuriranje: 2026-11-20

1. Forkajte ovaj repozitorij.
2. Kopirajte `data/games/example.json` u `data/games/` i uredite ga.
3. Pokrenite `python scripts/validate.py`.
4. Otvorite pull request — doprinosi podacima ne zahtijevaju programiranje.

## Pravila

- Jedan unos = jedna datoteka.
- Uvijek navedite izvor.
- Doprinosite samo građom koju smijete zakonito dijeliti (bez kopiranog teksta zaštićenog autorskim pravom).
- Budite ljubazni: vidi Kodeks ponašanja.

## Dodavanje igre

1. Pročitajte `docs/tutorial.md` (20 minuta) i držite otvoren `docs/moves.md`: opisuje svako polje.
2. Kopirajte `data/games/example.json` u `data/games/<id>.json`. Sam opis (`name`, `region`, `setup`, `moves`, `win`, `sources`) već je valjan doprinos; dodajte `rules` kako bi igra bila igriva.
3. Pokrenite `python scripts/validate.py`, zatim zalijepite datoteku u **Your own game** u aplikaciji: *Validate* imenuje svaku pogrešku.
4. Za igrivu igru dodajte `names` na `ro fr de es it hu pt`, iskren `status` i `notes` na `en` i `ro` o svakom izboru koji ste napravili; za svako pravilo navedite izvor.
5. Dodajte broj prvih poteza, izračunat ručno, u `test/engine.test.mjs` i pokrenite `npm test`.
6. Za dodavanje nove vrste poteza ili pobjede uredite `src/engine.mjs` (`MOVE_TYPES` ili `WIN_TYPES`, `compile`, `explain`), dodajte rečenice pravila na svih osam jezika u `src/i18n.mjs`, proširite `schema.json` i `docs/moves.md` te dodajte testove.
7. Pokrenite `node scripts/build.mjs` i commitajte ponovno generirani `index.html` zajedno sa `src/`.
